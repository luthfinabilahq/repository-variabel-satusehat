# Padanan Indonesia dari kolom lampiran (Nama Pemeriksaan, Display INDO, Keterangan).
# Hanya menulis id-padanan.js di folder ini.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$root = "C:\Users\LUTHFI\Documents\Klaim\Klaim\Validasi Variabel Klaim RME\Teminology Code xlsx"
$outFile = Join-Path $PSScriptRoot "id-padanan.js"
$tsv = Join-Path $root "terminology.tsv"

function Norm([string]$s) {
  if (-not $s) { return "" }
  $s = [System.Net.WebUtility]::HtmlDecode($s)
  return ([regex]::Replace($s, "\s+", " ")).Trim()
}
function Key([string]$s) { return (Norm $s).ToLowerInvariant() }

$nameKeys = @(
  "nama pemeriksaan (indonesia)",
  "display indo",
  "nama pemeriksaan",
  "nama bakteri",
  "nama parasit",
  "nama jamur",
  "nama patogen"
)
$codeKeys = @("kode loinc", "loinc code", "code snomed ct", "code indo", "kode", "code")
$keteranganFiles = @{
  "lampiran terminologi condition.code untuk keluhan utama.xlsx" = $true
  "lampiran terminologi diagnosticreport.conclusioncode snomed ct.xlsx" = $true
}

$padanan = New-Object "System.Collections.Generic.Dictionary[string,string]"
$byDisplay = New-Object "System.Collections.Generic.Dictionary[string,string]"

function Add-Pair([string]$code, [string]$name) {
  $code = Norm $code
  $name = Norm $name
  if (-not $code -or -not $name) { return }
  if ($code -match "E\d+$") { return }
  if ($code -match "^\d+\.\d+$") { return }
  if ($code -match "^\d+\.0+$") { $code = $code -replace "\.0+$", "" }
  if ($code.Length -lt 2 -or $code.Length -gt 48) { return }
  if ($name.Length -lt 2 -or $name.Length -gt 180) { return }
  if ($name -match "^https?://") { return }
  if (-not $padanan.ContainsKey($code)) { $padanan[$code] = $name }
}

function Read-Strings($zip) {
  $entry = $zip.GetEntry("xl/sharedStrings.xml")
  $list = New-Object System.Collections.Generic.List[string]
  if (-not $entry) { return $list }
  $reader = New-Object System.IO.StreamReader($entry.Open())
  $xml = $reader.ReadToEnd()
  $reader.Close()
  foreach ($m in [regex]::Matches($xml, "<si>(.*?)</si>", "Singleline")) {
    $list.Add([System.Net.WebUtility]::HtmlDecode([regex]::Replace($m.Groups[1].Value, "<[^>]+>", "")))
  }
  return $list
}

function Read-Rows($zip, $sheet, $strings) {
  $entry = $zip.GetEntry($sheet)
  $rows = New-Object System.Collections.Generic.List[object]
  if (-not $entry) { return $rows }
  $reader = New-Object System.IO.StreamReader($entry.Open())
  $xml = $reader.ReadToEnd()
  $reader.Close()
  foreach ($m in [regex]::Matches($xml, '<row[^>]*r="(\d+)"[^>]*>(.*?)</row>', "Singleline")) {
    $cells = @{}
    foreach ($c in [regex]::Matches($m.Groups[2].Value, '<c r="([A-Z]+)\d+"([^>]*)><v>([^<]*)</v>')) {
      $val = $c.Groups[3].Value
      if ($c.Groups[2].Value -match 't="s"') {
        $ix = 0
        if ([int]::TryParse($val, [ref]$ix) -and $ix -ge 0 -and $ix -lt $strings.Count) { $val = $strings[$ix] }
      }
      $cells[$c.Groups[1].Value] = $val
    }
    if ($cells.Count -gt 0) { $rows.Add($cells) }
  }
  return $rows
}

function Pick-Col($header, $candidates) {
  $cols = @($header.Keys | Sort-Object { $_.Length }, { $_ })
  foreach ($cand in $candidates) {
    foreach ($col in $cols) {
      if ((Key $header[$col]) -eq $cand) { return $col }
    }
  }
  return $null
}

function All-Cols($header, $candidates) {
  $found = New-Object System.Collections.Generic.List[string]
  $cols = @($header.Keys | Sort-Object { $_.Length }, { $_ })
  foreach ($cand in $candidates) {
    foreach ($col in $cols) {
      if ((Key $header[$col]) -eq $cand -and -not $found.Contains($col)) { $found.Add($col) }
    }
  }
  return $found
}

$files = Get-ChildItem $root -Recurse -Filter *.xlsx
foreach ($file in $files) {
  $zip = [System.IO.Compression.ZipFile]::OpenRead($file.FullName)
  $strings = Read-Strings $zip
  $blob = ($strings -join "`n").ToLowerInvariant()
  $useKeterangan = $keteranganFiles.ContainsKey($file.Name.ToLowerInvariant())
  if ($blob -notmatch "nama pemeriksaan|display indo|nama bakteri|nama parasit|nama jamur|nama patogen" -and -not $useKeterangan) {
    $zip.Dispose()
    continue
  }
  $before = $padanan.Count
  $sheets = @($zip.Entries | Where-Object { $_.FullName -match "^xl/worksheets/sheet\d+\.xml$" })
  foreach ($sheet in $sheets) {
    $rows = Read-Rows $zip $sheet.FullName $strings
    if ($rows.Count -lt 2) { continue }
    $header = $null
    $start = 0
    for ($i = 0; $i -lt [Math]::Min(6, $rows.Count); $i++) {
      $keys = @($rows[$i].Keys | ForEach-Object { Key $rows[$i][$_] })
      $hit = $false
      foreach ($k in $keys) {
        if ($nameKeys -contains $k -or $codeKeys -contains $k -or ($useKeterangan -and $k -eq "keterangan")) { $hit = $true; break }
      }
      if ($hit) { $header = $rows[$i]; $start = $i + 1; break }
    }
    if (-not $header) { continue }
    $nameCols = All-Cols $header $nameKeys
    if ($useKeterangan) {
      $ket = Pick-Col $header @("keterangan")
      if ($ket) { $nameCols = @($ket) }
    }
    $codeCols = All-Cols $header $codeKeys
    $displayCol = Pick-Col $header @("display", "display snomed ct", "loinc long common name")
    if (-not $nameCols.Count -or -not $codeCols.Count) { continue }
    for ($r = $start; $r -lt $rows.Count; $r++) {
      $row = $rows[$r]
      $name = ""
      foreach ($col in $nameCols) {
        $name = Norm $row[$col]
        if ($name) { break }
      }
      if (-not $name) { continue }
      foreach ($col in $codeCols) {
        $raw = Norm $row[$col]
        if (-not $raw) { continue }
        if ($raw -match "E\d+$" -or $raw -match "^\d+\.\d+$") {
          if ($displayCol) {
            $disp = Norm $row[$displayCol]
            if ($disp -and -not $byDisplay.ContainsKey($disp)) { $byDisplay[$disp] = $name }
          }
          continue
        }
        Add-Pair $raw $name
      }
    }
  }
  $zip.Dispose()
  $added = $padanan.Count - $before
  if ($added -gt 0) { Write-Output ("{0} +{1}" -f $file.Name, $added) }
}

$resolved = 0
$reader = New-Object System.IO.StreamReader($tsv)
$null = $reader.ReadLine()
while ($null -ne ($line = $reader.ReadLine())) {
  if (-not $byDisplay.Count) { break }
  $parts = $line.Split("`t")
  if ($parts.Length -lt 3) { continue }
  $disp = Norm $parts[2]
  if ($byDisplay.ContainsKey($disp)) {
    $before = $padanan.Count
    Add-Pair $parts[0] $byDisplay[$disp]
    if ($padanan.Count -gt $before) { $resolved++ }
  }
}
$reader.Close()
Write-Output ("DISPLAY-LOOKUP {0} dari {1} nama" -f $resolved, $byDisplay.Count)
Write-Output ("TOTAL {0}" -f $padanan.Count)

function Json-String([string]$s) {
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.Append('"')
  foreach ($ch in $s.ToCharArray()) {
    $c = [int]$ch
    if ($ch -eq '"') { [void]$sb.Append('\"') }
    elseif ($ch -eq '\') { [void]$sb.Append('\\') }
    elseif ($c -lt 32) { [void]$sb.Append(("\u{0:x4}" -f $c)) }
    else { [void]$sb.Append($ch) }
  }
  [void]$sb.Append('"')
  return $sb.ToString()
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.Append("window.PADANAN=")
[void]$sb.Append("{")
$first = $true
foreach ($key in ($padanan.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $key))
  [void]$sb.Append(":")
  [void]$sb.Append((Json-String $padanan[$key]))
}
[void]$sb.Append("};")
[System.IO.File]::WriteAllText($outFile, $sb.ToString(), (New-Object System.Text.UTF8Encoding $false))
Write-Output ("WROTE " + $outFile)

# Katalog patologi anatomi dari lampiran klinik.
# Hanya menulis pa-data.js di folder ini.
# Kolom berbeda dari patologi klinik: spesimen di C, nama di D, peran di E, tipe di F, kode di G, display di H, system di I.
# Tidak ada satuan, UCUM, metode, atau lembar jawaban. Setiap baris bertanda Permintaan & Hasil dan naratif.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = "C:\Users\LUTHFI\Documents\Klaim\Klaim\Validasi Variabel Klaim RME\Teminology Code xlsx\LOINC\Terminologi Laboratorium Patologi Anatomi .xlsx"
$copy = Join-Path $env:TEMP "pa-lampiran-build.xlsx"
Copy-Item -LiteralPath $src -Destination $copy -Force
$outFile = Join-Path $PSScriptRoot "pa-data.js"

$zip = [System.IO.Compression.ZipFile]::OpenRead($copy)
$entry = $zip.GetEntry("xl/sharedStrings.xml")
$reader = New-Object System.IO.StreamReader($entry.Open())
$sharedXml = $reader.ReadToEnd()
$reader.Close()
$strings = New-Object System.Collections.Generic.List[string]
foreach ($match in [regex]::Matches($sharedXml, '<si>(.*?)</si>', 'Singleline')) {
  $text = ""
  foreach ($part in [regex]::Matches($match.Groups[1].Value, '<t[^>]*>(.*?)</t>')) {
    $text += [System.Net.WebUtility]::HtmlDecode($part.Groups[1].Value)
  }
  $strings.Add($text)
}
function Read-Sheet([int]$index) {
  $sheet = $zip.GetEntry("xl/worksheets/sheet$index.xml")
  $stream = New-Object System.IO.StreamReader($sheet.Open())
  $xml = $stream.ReadToEnd()
  $stream.Close()
  $rows = New-Object System.Collections.Generic.List[object]
  foreach ($row in [regex]::Matches($xml, '<row [^>]*r="(\d+)"[^>]*>(.*?)</row>', 'Singleline')) {
    $map = @{}
    foreach ($cell in [regex]::Matches($row.Groups[2].Value, '<c r="([A-Z]+)(\d+)"([^>]*?)(?:/>|>(.*?)</c>)', 'Singleline')) {
      $inner = $cell.Groups[4].Value
      $value = ""
      if ($inner -match '<v>(.*?)</v>') { $value = $Matches[1] }
      $attr = $cell.Groups[3].Value
      if ($attr -match 't="s"' -and $value -ne "") {
        $ix = 0
        if ([int]::TryParse($value, [ref]$ix) -and $ix -ge 0 -and $ix -lt $strings.Count) { $value = $strings[$ix] }
      }
      $map[$cell.Groups[1].Value] = [string]$value
    }
    $rows.Add($map)
  }
  return ,$rows
}
function Norm([string]$text) {
  if (-not $text) { return "" }
  return ([regex]::Replace($text.ToLower().Trim(), '\s+', ' '))
}
function Role-Of([string]$text) {
  $value = Norm $text
  if ($value -eq "permintaan") { return "sr" }
  if ($value -eq "hasil") { return "obs" }
  if ($value -match "hasil") { return "both" }
  return ""
}
function Json-Str([string]$text) {
  if ($null -eq $text) { $text = "" }
  $text = $text.Replace('\', '\\').Replace('"', '\"').Replace("`r", '').Replace("`n", '\n').Replace("`t", '\t')
  return '"' + $text + '"'
}

$sheet = Read-Sheet 1
$zip.Dispose()
$orders = New-Object System.Collections.Generic.List[object]
$orphans = New-Object System.Collections.Generic.List[object]
$open = $null
foreach ($map in $sheet) {
  $nama = ([string]$map["D"]).Trim()
  $code = ([string]$map["G"]).Trim()
  if (-not $nama -and -not $code) { continue }
  if ($nama -eq "Nama Pemeriksaan" -or $code -eq "Kode" -or $code -eq "Code") { continue }
  $role = Role-Of $map["E"]
  if (-not $role -or -not $code) { continue }
  $display = ([string]$map["H"]).Trim()
  if (-not $display) { $display = $nama }
  $row = @{
    nama = $nama
    kelompok = ([string]$map["B"]).Trim()
    spesimen = ([string]$map["C"]).Trim()
    peran = $role
    tipe = ([string]$map["F"]).Trim()
    satuan = ""
    metode = ""
    code = $code
    display = $display
    ucum = ""
    system = $(if (([string]$map["I"]).Trim()) { ([string]$map["I"]).Trim() } else { "http://terminology.kemkes.go.id/CodeSystem/examination" })
  }
  if ($role -eq "sr") {
    $members = New-Object System.Collections.Generic.List[object]
    $open = @{ row = $row; members = $members }
    $orders.Add($open)
  } else {
    $orphans.Add($row)
  }
}

$exams = @{}
$alias = @{}
function Remember-Exam($row, [string]$bentuk) {
  $code = [string]$row.code
  if (-not $exams.ContainsKey($code)) {
    $exams[$code] = @{
      nama = [string]$row.nama; kelompok = [string]$row.kelompok; spesimen = [string]$row.spesimen; peran = [string]$row.peran
      tipe = [string]$row.tipe; satuan = [string]$row.satuan; ucum = [string]$row.ucum; display = [string]$row.display
      system = [string]$row.system; metode = [string]$row.metode; bentuk = $bentuk
    }
    return
  }
  $current = $exams[$code]
  if ($current.nama -ne [string]$row.nama -and [string]$row.nama) {
    if (-not $alias.ContainsKey($code)) { $alias[$code] = New-Object System.Collections.Generic.List[string] }
    if (-not $alias[$code].Contains([string]$row.nama)) { $alias[$code].Add([string]$row.nama) }
  }
}

$parent = @{}
$mem = @{}
$named = @{}
$both = @{}
foreach ($row in $orphans) {
  if ($row.peran -eq "both") { $both[$row.code] = $true }
}
foreach ($node in $orders) {
  $count = $node.members.Count
  $bentuk = "permintaan"
  if ($count -gt 1) { $bentuk = "panel" } elseif ($count -eq 1) { $bentuk = "tunggal" }
  Remember-Exam $node.row $bentuk
  $code = [string]$node.row.code
  $nama = [string]$node.row.nama
  if (-not $named.ContainsKey($code)) { $named[$code] = @{} }
  $named[$code][$nama] = $node.members
  if (-not $mem.ContainsKey($code)) { $mem[$code] = $node.members }
}
foreach ($row in $orphans) {
  if ($row.peran -eq "both") { Remember-Exam $row "tunggal" }
}
foreach ($row in $orphans) {
  if ($row.peran -ne "obs") { continue }
  if ($both.ContainsKey([string]$row.code)) { continue }
  Remember-Exam $row "tunggal"
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.Append("window.PA={")
$first = $true
foreach ($code in ($exams.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  $exam = $exams[$code]
  [void]$sb.Append((Json-Str $code) + ":[")
  [void]$sb.Append((Json-Str $exam.nama) + "," + (Json-Str $exam.kelompok) + "," + (Json-Str $exam.spesimen) + "," + (Json-Str $exam.peran) + ",")
  [void]$sb.Append((Json-Str $exam.tipe) + "," + (Json-Str $exam.satuan) + "," + (Json-Str $exam.ucum) + "," + (Json-Str $exam.display) + ",")
  [void]$sb.Append((Json-Str $exam.system) + "," + (Json-Str $exam.metode) + "," + (Json-Str $exam.bentuk) + "]")
}
[void]$sb.Append("};window.PAANS={};window.PAMEM={};window.PANAMED={};window.PAPARENT={};window.PAALIAS={};")
[System.IO.File]::WriteAllText($outFile, $sb.ToString(), (New-Object System.Text.UTF8Encoding $false))

$panel = 0; $tunggal = 0; $permintaan = 0; $hasil = 0
foreach ($code in $exams.Keys) {
  $exam = $exams[$code]
  if ($parent.ContainsKey($code)) { continue }
  if ($exam.peran -eq "obs") { $hasil++; continue }
  if ($exam.bentuk -eq "panel") { $panel++; continue }
  if ($exam.bentuk -eq "permintaan") { $permintaan++; continue }
  $tunggal++
}
$roles = @{}
foreach ($code in $exams.Keys) {
  $role = [string]$exams[$code].peran
  if (-not $roles.ContainsKey($role)) { $roles[$role] = 0 }
  $roles[$role]++
}
$roleText = @()
foreach ($key in ($roles.Keys | Sort-Object)) { $roleText += ($key + "=" + $roles[$key]) }
Write-Output ("EXAMS " + $exams.Count + " PANEL " + $panel + " TUNGGAL " + $tunggal + " PERMINTAAN " + $permintaan + " HASIL " + $hasil + " ROLES " + ($roleText -join ","))

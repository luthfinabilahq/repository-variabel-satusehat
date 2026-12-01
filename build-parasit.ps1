# Katalog parasitologi dari lampiran klinik.
# Hanya menulis parasit-data.js di folder ini.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = "C:\Users\LUTHFI\Documents\Klaim\Klaim\Validasi Variabel Klaim RME\Teminology Code xlsx\LOINC\Terminologi Parameter Parasitologi Klinik & Answer List .xlsx"
$copy = Join-Path $env:TEMP "parasit-lampiran-build.xlsx"
Copy-Item -LiteralPath $src -Destination $copy -Force
$outFile = Join-Path $PSScriptRoot "parasit-data.js"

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
function Belongs-To($order, $row) {
  $orderName = Norm $order.nama
  $hasilName = Norm $row.nama
  if (-not $orderName -or -not $hasilName) { return $false }
  if ($orderName -eq "pemeriksaan feses parasit usus lengkap") {
    $stool = @{
      "pemeriksaan makroskopik" = $true
      "warna feses" = $true
      "konsistensi" = $true
      "lendir" = $true
      "darah" = $true
      "pus feses" = $true
      "berminyak" = $true
      "berbusa" = $true
      "pemeriksaan mikroskopik feses" = $true
    }
    return $stool.ContainsKey($hasilName)
  }
  if ($orderName -eq "uji resistansi jamur") {
    return $hasilName -match '\(uji resistansi\)'
  }
  return $false
}
function Json-Str([string]$text) {
  if ($null -eq $text) { $text = "" }
  $text = $text.Replace('\', '\\').Replace('"', '\"').Replace("`r", '').Replace("`n", '\n').Replace("`t", '\t')
  return '"' + $text + '"'
}
function New-Tuple([string]$a, [string]$b, [string]$c, [string]$d) {
  $tuple = New-Object object[] 4
  $tuple[0] = $a
  $tuple[1] = $b
  $tuple[2] = $c
  $tuple[3] = $d
  return ,$tuple
}

$sheet = Read-Sheet 1
$orders = New-Object System.Collections.Generic.List[object]
$orphans = New-Object System.Collections.Generic.List[object]
$open = $null
foreach ($map in $sheet) {
  $nama = ([string]$map["C"]).Trim()
  $code = ([string]$map["I"]).Trim()
  if (-not $nama -and -not $code) { continue }
  if ($nama -eq "Nama Pemeriksaan" -or $code -eq "Kode LOINC" -or $code -eq "Code") { continue }
  $role = Role-Of $map["D"]
  if (-not $role -or -not $code) { continue }
  $display = ([string]$map["J"]).Trim()
  if (-not $display) { $display = $nama }
  $row = @{
    nama = $nama
    kelompok = ([string]$map["B"]).Trim()
    spesimen = ([string]$map["E"]).Trim()
    peran = $role
    tipe = ([string]$map["F"]).Trim()
    satuan = ([string]$map["G"]).Trim()
    metode = ([string]$map["H"]).Trim()
    code = $code
    display = $display
    ucum = ([string]$map["Q"]).Trim()
    system = $(if (([string]$map["R"]).Trim()) { ([string]$map["R"]).Trim() } else { "http://loinc.org" })
  }
  if ($role -eq "sr") {
    $members = New-Object System.Collections.Generic.List[object]
    $open = @{ row = $row; members = $members }
    $orders.Add($open)
  } else {
    if ($null -ne $open -and (Belongs-To $open.row $row)) {
      $open.members.Add((New-Tuple $code $row.display $row.ucum $nama))
      $row.owner = $open.row.code
      $row.ownerName = $open.row.nama
    }
    $orphans.Add($row)
  }
}

$answers = @{}
function Add-Answer([string]$code, [string]$ans, [string]$display, [string]$system) {
  if (-not $code -or -not $ans -or $ans -eq "Code") { return }
  if (-not $display) { $display = $ans }
  if (-not $answers.ContainsKey($code)) { $answers[$code] = New-Object System.Collections.Generic.List[object] }
  foreach ($old in $answers[$code]) {
    if ([string]$old[0] -eq $ans) { return }
  }
  $answers[$code].Add((New-Tuple $ans $display $(if ($system) { $system } else { "http://loinc.org" }) ""))
}
$answerSheet = Read-Sheet 2
$currentCode = ""
foreach ($map in $answerSheet) {
  $code = ([string]$map["B"]).Trim()
  if ($code -and $code -ne "LOINC Code" -and $code -ne "Loinc Code") { $currentCode = $code }
  $ans = ([string]$map["F"]).Trim()
  $label = ([string]$map["E"]).Trim()
  if (-not $currentCode -or -not $ans -or $ans -eq "Code" -or $label -eq "Answer List") { continue }
  Add-Answer $currentCode $ans $label ([string]$map["G"]).Trim()
}
$zip.Dispose()

$exams = @{}
$alias = @{}
$named = @{}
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
    if (-not $alias[$code].Contains([string]$row.nama) -and $current.nama -ne [string]$row.nama) { $alias[$code].Add([string]$row.nama) }
  }
  if ($current.peran -eq "obs" -and $row.peran -ne "obs") {
    $current.nama = [string]$row.nama
    $current.peran = [string]$row.peran
    $current.bentuk = $bentuk
    $current.display = [string]$row.display
    $current.spesimen = [string]$row.spesimen
    $current.tipe = [string]$row.tipe
    $current.system = [string]$row.system
    $current.metode = [string]$row.metode
  }
}

$header = @{}
$both = @{}
foreach ($row in $orphans) {
  if ($row.peran -eq "both") { $both[$row.code] = $true }
}
foreach ($node in $orders) { $header[$node.row.code] = $true }

$parent = @{}
$mem = @{}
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
  foreach ($item in $node.members) {
    $child = [string]$item[0]
    if ($header.ContainsKey($child) -or $both.ContainsKey($child)) { continue }
    if (-not $parent.ContainsKey($child)) { $parent[$child] = $code }
  }
}
foreach ($row in $orphans) {
  if ($row.peran -eq "both") { Remember-Exam $row "tunggal" }
}
foreach ($row in $orphans) {
  if ($row.peran -ne "obs") { continue }
  if ($parent.ContainsKey([string]$row.code)) { Remember-Exam $row "tunggal"; continue }
  if ($both.ContainsKey([string]$row.code) -or $header.ContainsKey([string]$row.code)) { continue }
  Remember-Exam $row "tunggal"
}

$sb = New-Object System.Text.StringBuilder
function Append-Rows($sb, $rows) {
  $first = $true
  foreach ($item in $rows) {
    if ($null -eq $item -or $item -is [string]) { continue }
    if (-not $first) { [void]$sb.Append(",") }
    $first = $false
    [void]$sb.Append("[" + (Json-Str $item[0]) + "," + (Json-Str $item[1]) + "," + (Json-Str $item[2]) + "," + (Json-Str $item[3]) + "]")
  }
}
[void]$sb.Append("window.PR={")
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
[void]$sb.Append("};window.PRANS={")
$first = $true
foreach ($code in ($answers.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":[")
  $inner = $true
  foreach ($item in $answers[$code]) {
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append("[" + (Json-Str $item[0]) + "," + (Json-Str $item[1]) + "," + (Json-Str $item[2]) + "]")
  }
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PRMEM={")
$first = $true
foreach ($code in ($mem.Keys | Sort-Object)) {
  if ($mem[$code].Count -eq 0) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":[")
  Append-Rows $sb $mem[$code]
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PRNAMED={")
$first = $true
foreach ($code in ($named.Keys | Sort-Object)) {
  $names = @($named[$code].Keys)
  $any = $false
  foreach ($nama in $names) { if ($named[$code][$nama].Count -gt 0) { $any = $true } }
  if (-not $any) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":{")
  $inner = $true
  foreach ($nama in ($names | Sort-Object)) {
    if ($named[$code][$nama].Count -eq 0) { continue }
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append((Json-Str $nama) + ":[")
    Append-Rows $sb $named[$code][$nama]
    [void]$sb.Append("]")
  }
  [void]$sb.Append("}")
}
[void]$sb.Append("};window.PRPARENT={")
$first = $true
foreach ($code in ($parent.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":" + (Json-Str $parent[$code]))
}
[void]$sb.Append("};window.PRALIAS={")
$first = $true
foreach ($code in ($alias.Keys | Sort-Object)) {
  if ($alias[$code].Count -eq 0) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":[")
  $inner = $true
  foreach ($nama in $alias[$code]) {
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append((Json-Str $nama))
  }
  [void]$sb.Append("]")
}
[void]$sb.Append("};")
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
Write-Output ("EXAMS " + $exams.Count + " PANEL " + $panel + " TUNGGAL " + $tunggal + " PERMINTAAN " + $permintaan + " HASIL " + $hasil + " PARENTS " + $parent.Count + " ANSWERS " + $answers.Count + " ALIAS " + $alias.Count)
foreach ($node in $orders) {
  $names = @()
  foreach ($item in $node.members) { $names += [string]$item[3] }
  Write-Output ("SPAN " + $node.row.code + " " + $node.row.nama + " n=" + $node.members.Count + " :: " + ($names -join " | "))
}

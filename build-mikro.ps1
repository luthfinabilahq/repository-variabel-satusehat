# Katalog laboratorium mikrobiologi dari lampiran klinik.
# Hanya menulis mikro-data.js di folder ini.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = "C:\Users\LUTHFI\Documents\Klaim\Klaim\Validasi Variabel Klaim RME\Teminology Code xlsx\LOINC\Terminologi Laboratorium Mikrobiologi Klinik.xlsx"
$copy = Join-Path $env:TEMP "mikro-lampiran-build.xlsx"
Copy-Item -LiteralPath $src -Destination $copy -Force
$outFile = Join-Path $PSScriptRoot "mikro-data.js"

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
    foreach ($cell in [regex]::Matches($row.Groups[2].Value, '<c r="([A-Z]+)\d+"([^>]*)>(?:<v>(.*?)</v>)?')) {
      $value = $cell.Groups[3].Value
      if ($cell.Groups[2].Value -match 't="s"' -and $value -ne "") { $value = $strings[[int]$value] }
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
function Same-Context([string]$orderName, [string]$hasilName) {
  $order = Norm $orderName
  $hasil = Norm $hasilName
  if (-not $order -or -not $hasil) { return $false }
  if ($hasil -eq $order) { return $true }
  if ($order -match 'uji resistansi' -and $hasil -match 'uji resistansi') { return $true }
  if ($order -match 'bacterial vaginosis|nugent' -and $hasil -match 'lactobacillus|morbiluncus|mobiluncus|gardnerella') { return $true }
  if ($order -match 'sars-cov-2|sars cov-2|tcm sars' -and $hasil -match 'sars|covid') { return $true }
  if ($order -match 'h1n1' -and $hasil -match 'h1n1') { return $true }
  if ($order -match 'h3n2' -and $hasil -match 'h3n2|\bh3\b') { return $true }
  if ($order -match 'metapneumovirus' -and $hasil -match 'metapneumovirus') { return $true }
  if ($order -match 'visual sputum|visual dahak' -and $hasil -match 'visual sputum|visual dahak') { return $true }
  return $false
}
function Belongs-To($order, $row) {
  if (Same-Context $order.nama $row.nama) { return $true }
  $code = [string]$order.code
  $child = [string]$row.code
  $nama = [string]$row.nama
  $spec = Norm $row.spesimen
  if ($code -eq "89371-9" -and @("88874-3", "89372-7") -contains $child) { return $true }
  if ($code -eq "72828-7" -and @("21613-5", "24111-7") -contains $child) { return $true }
  if ($code -eq "95941-1" -and @("92142-9", "92141-1", "94500-6", "92131-2") -contains $child) { return $true }
  if ($code -eq "101002-4" -and @("101003-2", "101004-0") -contains $child) { return $true }
  if ($code -eq "35740-0" -and @("35877-0", "35876-2") -contains $child) { return $true }
  if ($code -eq "99011-9" -and $nama -match '^(?i)Antibodi Leptospira\b') { return $true }
  if ($code -eq "MK099887" -and $nama -match '^(?i)HPV\b' -and $spec -notmatch 'urin|serviks|cervix' -and $nama -notmatch '(?i)urine|serviks|cervix') { return $true }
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
  if ($nama -eq "Nama Pemeriksaan") { continue }
  $role = Role-Of $map["D"]
  if (-not $role -or -not $code) { continue }
  $row = @{
    nama = $nama
    kelompok = $(if (([string]$map["B"]).Trim()) { ([string]$map["B"]).Trim() } else { "Mikrobiologi Klinik" })
    spesimen = ([string]$map["E"]).Trim()
    peran = $role
    tipe = ([string]$map["F"]).Trim()
    satuan = ([string]$map["G"]).Trim()
    metode = ([string]$map["H"]).Trim()
    code = $code
    display = ([string]$map["J"]).Trim()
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
  if (-not $code -or -not $ans) { return }
  if (-not $answers.ContainsKey($code)) { $answers[$code] = New-Object System.Collections.Generic.List[object] }
  foreach ($old in $answers[$code]) {
    if ([string]$old[0] -eq $ans) { return }
  }
  $answers[$code].Add((New-Tuple $ans $display $(if ($system) { $system } else { "http://loinc.org" }) ""))
}
$answerSheet = Read-Sheet 2
$currentCode = ""
foreach ($map in $answerSheet) {
  $code = ([string]$map["E"]).Trim()
  if ($code -and $code -ne "Loinc Code") { $currentCode = $code }
  $ans = ([string]$map["G"]).Trim()
  if (-not $currentCode -or -not $ans -or $ans -eq "Code") { continue }
  Add-Answer $currentCode $ans ([string]$map["H"]).Trim() ([string]$map["I"]).Trim()
}
$sitb = Read-Sheet 8
$currentCode = ""
foreach ($map in $sitb) {
  $code = ([string]$map["B"]).Trim()
  if ($code -and $code -ne "Code") { $currentCode = $code }
  $ans = ([string]$map["F"]).Trim()
  if (-not $currentCode -or -not $ans -or $ans -eq "Code") { continue }
  Add-Answer $currentCode $ans ([string]$map["E"]).Trim() ([string]$map["G"]).Trim()
}

$panelNodes = @{}
foreach ($node in $orders) { $panelNodes[$node.row.code + "|" + $node.row.nama] = $node }
$syndrome = Read-Sheet 3
$panelCode = ""
$panelName = ""
$pathogenCode = ""
foreach ($map in $syndrome) {
  $code = ([string]$map["B"]).Trim()
  $name = ([string]$map["C"]).Trim()
  if ($code -and $code -ne "Code") { $panelCode = $code; if ($name) { $panelName = $name } }
  $bug = ([string]$map["D"]).Trim()
  $bugCode = ([string]$map["E"]).Trim()
  if ($bug -and $bugCode -and $bug -ne "Nama Patogen") {
    $pathogenCode = $bugCode
    $key = $null
    foreach ($node in $orders) {
      if ($node.row.code -eq $panelCode) { $key = $node; break }
    }
    if ($null -eq $key -and $panelCode) {
      $members = New-Object System.Collections.Generic.List[object]
      $key = @{ row = @{ nama = $panelName; kelompok = "Mikrobiologi Klinik"; spesimen = ""; peran = "sr"; tipe = ""; satuan = ""; metode = ""; code = $panelCode; display = $panelName; ucum = ""; system = "http://terminology.kemkes.go.id" }; members = $members }
      $orders.Add($key)
    }
    if ($null -ne $key) {
      $exists = $false
      foreach ($old in $key.members) { if ([string]$old[0] -eq $bugCode -and [string]$old[3] -eq $bug) { $exists = $true; break } }
      if (-not $exists) { $key.members.Add((New-Tuple $bugCode $bug "" $bug)) }
      $orphans.Add(@{ nama = $bug; kelompok = "Mikrobiologi Klinik"; spesimen = $key.row.spesimen; peran = "obs"; tipe = "Ordinal"; satuan = ""; metode = ""; code = $bugCode; display = $bug; ucum = ""; system = $(if (([string]$map["F"]).Trim()) { ([string]$map["F"]).Trim() } else { "http://loinc.org" }); owner = $key.row.code; ownerName = $key.row.nama })
    }
  }
  $ans = ([string]$map["H"]).Trim()
  if ($pathogenCode -and $ans -and $ans -ne "Code") {
    Add-Answer $pathogenCode $ans ([string]$map["G"]).Trim() ([string]$map["I"]).Trim()
  }
}

function Add-OrganismAnswers([string]$pattern, $rows) {
  $codes = New-Object System.Collections.Generic.List[string]
  foreach ($node in $orders) {
    if ($node.row.nama -match $pattern) { $codes.Add([string]$node.row.code) }
  }
  foreach ($row in $orphans) {
    if ($row.peran -eq "both" -and $row.nama -match $pattern) { $codes.Add([string]$row.code) }
  }
  $seen = @{}
  foreach ($code in $codes) {
    if ($seen.ContainsKey($code)) { continue }
    $seen[$code] = $true
    if ($answers.ContainsKey($code) -and $answers[$code].Count -gt 0) { continue }
    foreach ($map in $rows) {
      $ans = ([string]$map["B"]).Trim()
      $label = ([string]$map["C"]).Trim()
      if (-not $ans -or $ans -eq "Code" -or -not $label) { continue }
      Add-Answer $code $ans $label ([string]$map["D"]).Trim()
    }
  }
}
Add-OrganismAnswers '(?i)^biakan aerob\b' (Read-Sheet 5)
Add-OrganismAnswers '(?i)^biakan anaerob\b' (Read-Sheet 7)
$msRows = Read-Sheet 4
if (-not $answers.ContainsKey("76346-6")) {
  foreach ($map in $msRows) {
    $ans = ([string]$map["B"]).Trim()
    $label = ([string]$map["C"]).Trim()
    if (-not $ans -or $ans -eq "Code" -or -not $label) { continue }
    Add-Answer "76346-6" $ans $label ([string]$map["D"]).Trim()
  }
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
[void]$sb.Append("window.MK={")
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
[void]$sb.Append("};window.MKANS={")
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
[void]$sb.Append("};window.MKMEM={")
$first = $true
foreach ($code in ($mem.Keys | Sort-Object)) {
  if ($mem[$code].Count -eq 0) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":[")
  Append-Rows $sb $mem[$code]
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.MKNAMED={")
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
[void]$sb.Append("};window.MKPARENT={")
$first = $true
foreach ($code in ($parent.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-Str $code) + ":" + (Json-Str $parent[$code]))
}
[void]$sb.Append("};window.MKALIAS={")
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
Write-Output ("EXAMS " + $exams.Count + " PANEL " + $panel + " TUNGGAL " + $tunggal + " PERMINTAAN " + $permintaan + " HASIL " + $hasil + " PARENTS " + $parent.Count + " ANSWERS " + $answers.Count)

# Menyusun padanan Patologi Klinik dari lampiran Bagian 2.
# Hanya menulis pk-data.js di folder ini.
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.IO.Compression.FileSystem

$src = "C:\Users\LUTHFI\Documents\Klaim\Klaim\Validasi Variabel Klaim RME\Teminology Code xlsx\LOINC\Terminologi Patologi Klinik Bagian 2.xlsx"
$copy = Join-Path $env:TEMP "pk-lampiran-build.xlsx"
Copy-Item -LiteralPath $src -Destination $copy -Force
$outFile = Join-Path $PSScriptRoot "pk-data.js"

# Anggota panel dari hierarki LOINC resmi (anak langsung, atau anak wajib bila anaknya masih panel).
$panelMembers = @{
  "58410-2" = @(
    @("6690-2","Leukocytes [#/volume] in Blood by Automated count","10*3/uL"),
    @("789-8","Erythrocytes [#/volume] in Blood by Automated count","10*6/uL"),
    @("718-7","Hemoglobin [Mass/volume] in Blood","g/dL"),
    @("4544-3","Hematocrit [Volume Fraction] of Blood by Automated count","%"),
    @("787-2","MCV [Entitic mean volume] in Red Blood Cells by Automated count","fL"),
    @("785-6","MCH [Entitic mass] by Automated count","pg"),
    @("786-4","MCHC [Entitic Mass/volume] in Red Blood Cells by Automated count","g/dL"),
    @("777-3","Platelets [#/volume] in Blood by Automated count","10*3/uL")
  )
  "57021-8" = @(
    @("6690-2","Leukocytes [#/volume] in Blood by Automated count","10*3/uL"),
    @("789-8","Erythrocytes [#/volume] in Blood by Automated count","10*6/uL"),
    @("718-7","Hemoglobin [Mass/volume] in Blood","g/dL"),
    @("4544-3","Hematocrit [Volume Fraction] of Blood by Automated count","%"),
    @("787-2","MCV [Entitic mean volume] in Red Blood Cells by Automated count","fL"),
    @("785-6","MCH [Entitic mass] by Automated count","pg"),
    @("786-4","MCHC [Entitic Mass/volume] in Red Blood Cells by Automated count","g/dL"),
    @("777-3","Platelets [#/volume] in Blood by Automated count","10*3/uL"),
    @("770-8","Neutrophils/100 leukocytes in Blood by Automated count","%"),
    @("736-9","Lymphocytes/100 leukocytes in Blood by Automated count","%"),
    @("5905-5","Monocytes/100 leukocytes in Blood by Automated count","%"),
    @("713-8","Eosinophils/100 leukocytes in Blood by Automated count","%"),
    @("706-2","Basophils/100 leukocytes in Blood by Automated count","%")
  )
  "57022-6" = @(
    @("6690-2","Leukocytes [#/volume] in Blood by Automated count","10*3/uL"),
    @("789-8","Erythrocytes [#/volume] in Blood by Automated count","10*6/uL"),
    @("718-7","Hemoglobin [Mass/volume] in Blood","g/dL"),
    @("4544-3","Hematocrit [Volume Fraction] of Blood by Automated count","%"),
    @("787-2","MCV [Entitic mean volume] in Red Blood Cells by Automated count","fL"),
    @("785-6","MCH [Entitic mass] by Automated count","pg"),
    @("786-4","MCHC [Entitic Mass/volume] in Red Blood Cells by Automated count","g/dL"),
    @("777-3","Platelets [#/volume] in Blood by Automated count","10*3/uL"),
    @("770-8","Neutrophils/100 leukocytes in Blood by Automated count","%"),
    @("736-9","Lymphocytes/100 leukocytes in Blood by Automated count","%"),
    @("5905-5","Monocytes/100 leukocytes in Blood by Automated count","%"),
    @("713-8","Eosinophils/100 leukocytes in Blood by Automated count","%"),
    @("706-2","Basophils/100 leukocytes in Blood by Automated count","%")
  )
  "100898-6" = @(
    @("2093-3","Cholesterol [Mass/volume] in Serum or Plasma","mg/dL"),
    @("2571-8","Triglyceride [Mass/volume] in Serum or Plasma","mg/dL"),
    @("2085-9","Cholesterol in HDL [Mass/volume] in Serum or Plasma","mg/dL"),
    @("13457-7","Cholesterol in LDL [Mass/volume] in Serum or Plasma by calculation","mg/dL")
  )
  "55231-5" = @(
    @("2947-0","Sodium [Moles/volume] in Blood","mmol/L"),
    @("6298-4","Potassium [Moles/volume] in Blood","mmol/L"),
    @("2069-3","Chloride [Moles/volume] in Blood","mmol/L"),
    @("20565-8","Carbon dioxide, total [Moles/volume] in Blood","mmol/L")
  )
  "34530-6" = @(
    @("883-9","ABO group [Type] in Blood",""),
    @("10331-7","Rh [Type] in Blood","")
  )
  "34543-9" = @(
    @("1968-7","Bilirubin.direct [Mass/volume] in Serum or Plasma","mg/dL"),
    @("1975-2","Bilirubin.total [Mass/volume] in Serum or Plasma","mg/dL")
  )
  "45066-8" = @(
    @("2160-0","Creatinine [Mass/volume] in Serum or Plasma","mg/dL"),
    @("62238-1","Glomerular filtration rate [Volume Rate/Area] by Creatinine-based formula (CKD-EPI)/1.73 sq M","mL/min/{1.73_m2}")
  )
  "24336-0" = @(
    @("2744-1","pH of Arterial blood","[pH]"),
    @("2019-8","Carbon dioxide [Partial pressure] in Arterial blood","mm[Hg]"),
    @("2703-7","Oxygen [Partial pressure] in Arterial blood","mm[Hg]"),
    @("1960-4","Bicarbonate [Moles/volume] in Arterial blood","mmol/L"),
    @("1925-7","Base excess in Arterial blood by calculation","mmol/L"),
    @("2708-6","Oxygen saturation in Arterial blood","%")
  )
}

function Norm([string]$s) {
  if (-not $s) { return "" }
  return ([regex]::Replace($s, "\s+", " ")).Trim()
}
function Json-String([string]$s) {
  if ($null -eq $s) { $s = "" }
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
function Read-Sheet($zip, $strings, $sheet) {
  $reader = New-Object System.IO.StreamReader($zip.GetEntry($sheet).Open())
  $xml = $reader.ReadToEnd(); $reader.Close()
  $rows = New-Object System.Collections.Generic.List[object]
  foreach ($m in [regex]::Matches($xml, '<row[^>]*>(.*?)</row>', "Singleline")) {
    $cells = @{}
    foreach ($c in [regex]::Matches($m.Groups[1].Value, '<c r="([A-Z]+)\d+"([^>]*)><v>([^<]*)</v>')) {
      $val = $c.Groups[3].Value
      if ($c.Groups[2].Value -match 't="s"') {
        $ix = 0
        if ([int]::TryParse($val, [ref]$ix) -and $ix -ge 0 -and $ix -lt $strings.Count) { $val = $strings[$ix] }
      }
      $cells[$c.Groups[1].Value] = (Norm ([System.Net.WebUtility]::HtmlDecode([string]$val)))
    }
    if ($cells.Count) { $rows.Add($cells) }
  }
  return $rows
}

$zip = [System.IO.Compression.ZipFile]::OpenRead($copy)
$ss = New-Object System.IO.StreamReader($zip.GetEntry("xl/sharedStrings.xml").Open())
$st = $ss.ReadToEnd(); $ss.Close()
$strings = New-Object System.Collections.Generic.List[string]
foreach ($m in [regex]::Matches($st, '<si>(.*?)</si>', "Singleline")) {
  $strings.Add([System.Net.WebUtility]::HtmlDecode([regex]::Replace($m.Groups[1].Value, '<[^>]+>', '')))
}
$main = Read-Sheet $zip $strings "xl/worksheets/sheet3.xml"
$answers = Read-Sheet $zip $strings "xl/worksheets/sheet4.xml"
$zip.Dispose()

$exams = @{}
foreach ($row in $main) {
  if ($row['A'] -eq 'No') { continue }
  $code = $row['I']
  if (-not $code -or $code -eq 'Code') { continue }
  $peranRaw = $row['D']
  $peran = "both"
  if ($peranRaw -eq 'Permintaan') { $peran = "sr" }
  elseif ($peranRaw -eq 'Hasil') { $peran = "obs" }
  $bentuk = "tunggal"
  if ($peran -eq "sr" -and ($row['J'] -match '(?i)panel' -or $row['O'] -eq '-')) { $bentuk = "panel" }
  $item = @{
    nama = $row['C']; kelompok = $row['B']; spesimen = $row['E']; peran = $peran
    tipe = $row['F']; satuan = $row['G']; ucum = $row['Q']; display = $row['J']
    system = $(if ($row['R']) { $row['R'] } else { "http://loinc.org" })
    metode = $row['H']; bentuk = $bentuk
  }
  if (-not $exams.ContainsKey($code)) { $exams[$code] = $item }
  else {
    $old = $exams[$code]
    if ($old.peran -ne $item.peran) { $old.peran = "both" }
    if ($item.bentuk -eq "panel") { $old.bentuk = "panel" }
    if (-not $old.tipe -and $item.tipe) { $old.tipe = $item.tipe }
    if (-not $old.satuan -and $item.satuan) { $old.satuan = $item.satuan; $old.ucum = $item.ucum }
    if (-not $old.spesimen -and $item.spesimen) { $old.spesimen = $item.spesimen }
    if (-not $old.metode -and $item.metode) { $old.metode = $item.metode }
  }
}

$sheet = New-Object System.Collections.Generic.List[object]
foreach ($row in $main) {
  if ($row['A'] -eq 'No') { continue }
  $code = $row['I']
  if (-not $code -or $code -eq 'Code') { continue }
  $peran = "both"
  if ($row['D'] -eq 'Permintaan') { $peran = "sr" }
  elseif ($row['D'] -eq 'Hasil') { $peran = "obs" }
  $sheet.Add([pscustomobject]@{ code = $code; nama = $row['C']; kel = $row['B']; spesimen = $row['E']; peran = $peran; display = $row['J']; ucum = $row['Q'] })
}
$permAt = New-Object System.Collections.Generic.List[int]
for ($i = 0; $i -lt $sheet.Count; $i++) {
  if ($sheet[$i].peran -eq "sr") { $permAt.Add($i) }
}
$nodes = New-Object System.Collections.Generic.List[object]
$headerName = @{}
function Family-Key([string]$nama) {
  if ($nama -match '(?i)^darah rutin$|^darah perifer lengkap$') { return 'cbc' }
  if ($nama -match '(?i)sediaan apusan|dengan sediaan apusan') { return 'sadt' }
  if ($nama -match '(?i)^analisa hb$|^analisis hb$') { return 'hb' }
  if ($nama -match '(?i)lupus antikoagulan') { return 'lupus' }
  return ''
}
for ($p = 0; $p -lt $permAt.Count; $p++) {
  $i = $permAt[$p]
  $code = [string]$sheet[$i].code
  if (-not $headerName.ContainsKey($code)) { $headerName[$code] = [string]$sheet[$i].nama }
  $limit = if ($p + 1 -lt $permAt.Count) { $permAt[$p + 1] } else { $sheet.Count }
  $node = [pscustomobject]@{ code = $code; nama = [string]$sheet[$i].nama; inherit = [int]-1; members = $null }
  if ($limit -eq $i + 1 -and $p + 1 -lt $permAt.Count) {
    $nextNama = [string]$sheet[$permAt[$p + 1]].nama
    $fam = Family-Key ([string]$node.nama)
    $nextFam = Family-Key $nextNama
    if ($fam -and $fam -eq $nextFam) { $node.inherit = $p + 1 }
    else { $node.members = New-Object System.Collections.Generic.List[object] }
  } else {
    $list = New-Object System.Collections.Generic.List[object]
    $seen = @{}
    for ($j = $i + 1; $j -lt $limit; $j++) {
      $row = $sheet[$j]
      if ($row.peran -ne "obs" -and $row.peran -ne "both") { continue }
      $key = [string]$row.code + "|" + [string]$row.nama
      if ($seen.ContainsKey($key)) { continue }
      $seen[$key] = $true
      $list.Add(@([string]$row.code, [string]$row.display, [string]$row.ucum, [string]$row.nama))
    }
    $node.members = $list
  }
  $nodes.Add($node)
}
function Resolve-Members($index, $nodes, $stack) {
  $node = $nodes[$index]
  if ($null -ne $node.members) { return $node.members }
  if ($node.inherit -lt 0 -or $stack.Contains([int]$index)) {
    $node.members = New-Object System.Collections.Generic.List[object]
    return $node.members
  }
  [void]$stack.Add([int]$index)
  $child = Resolve-Members $node.inherit $nodes $stack
  $stack.RemoveAt($stack.Count - 1)
  $copy = New-Object System.Collections.Generic.List[object]
  foreach ($item in $child) { $copy.Add($item) }
  $node.members = $copy
  return $copy
}
$stack = New-Object 'System.Collections.Generic.List[int]'
for ($n = 0; $n -lt $nodes.Count; $n++) { [void](Resolve-Members $n $nodes $stack) }
function Norm-Name([string]$s) {
  if (-not $s) { return "" }
  return ([regex]::Replace($s.ToLower(), '[^a-z0-9]+', ' ')).Trim()
}
function Same-OrderName([string]$order, [string]$row) {
  $left = Norm-Name $order
  $right = Norm-Name $row
  return ($left.Length -gt 0 -and $left -eq $right)
}
function Dedupe-Members($list) {
  $out = New-Object System.Collections.Generic.List[object]
  $seen = @{}
  foreach ($item in $list) {
    if ($null -eq $item -or $item -is [string]) { continue }
    $key = [string]$item[0] + '|' + [string]$item[3]
    if ($seen.ContainsKey($key)) { continue }
    $seen[$key] = $true
    $out.Add($item)
  }
  return ,$out
}
function Sheet-Matches([string]$regex, [string]$exclude) {
  $out = New-Object System.Collections.Generic.List[object]
  foreach ($row in $sheet) {
    if ($row.peran -eq 'sr') { continue }
    $nama = [string]$row.nama
    if ($nama -notmatch $regex) { continue }
    if ($exclude -and $nama -match $exclude) { continue }
    $out.Add(@([string]$row.code, [string]$row.display, [string]$row.ucum, $nama))
  }
  return ,(Dedupe-Members $out)
}
function Drop-Name([System.Collections.IEnumerable]$list, [string]$regex) {
  $out = New-Object System.Collections.Generic.List[object]
  foreach ($item in $list) {
    if ($null -eq $item -or $item -is [string]) { continue }
    if ([string]$item[3] -match $regex) { continue }
    $out.Add($item)
  }
  return ,$out
}
function Keep-Name($list, [string]$regex) {
  $out = New-Object System.Collections.Generic.List[object]
  foreach ($item in $list) {
    if ($null -eq $item -or $item -is [string]) { continue }
    if ([string]$item[3] -notmatch $regex) { continue }
    $out.Add($item)
  }
  return ,$out
}
function Drop-Code([System.Collections.IEnumerable]$list, [string]$code) {
  $out = New-Object System.Collections.Generic.List[object]
  foreach ($item in $list) {
    if ($null -eq $item -or $item -is [string]) { continue }
    if ([string]$item[0] -eq $code) { continue }
    $out.Add($item)
  }
  return ,$out
}
# 882-1 adalah hasil tunggal ABO+Rh (misalnya O Pos), bukan komponen panel golongan darah.
function Is-BloodGroupPanel([string]$code, [string]$nama, [string]$display) {
  if ($code -eq '882-1') { return $false }
  if ($code -eq '34530-6') { return $true }
  if ($nama -match '(?i)golongan darah') { return $true }
  if ($display -match '(?i)\bABO and Rh group panel\b|\bblood group panel\b|\bABO group panel\b') { return $true }
  return $false
}
function Is-OrderPanel([string]$nama, [string]$display) {
  if ($display -match '(?i)\bpanel\b') { return $true }
  if ($nama -match '(?i)analisis|analisa|hitung jenis|profil lipid|darah rutin|darah perifer|sediaan apusan|elektroforesis|urine lengkap|feses lengkap|golongan darah|cross match|agregasi|morfologi|skrining asam|elektrolit|uroflow|subset limfosit|resistensi osmotik|waktu trombin|retraksi bekuan|ana profile|oligoclonal|leukemia phenotyping|western blot|direct mixed|^widal$') { return $true }
  return $false
}
$lipidRe = '(?i)kolesterol|trigliserida|\bhdl\b|\bldl\b|\bvldl\b'
$lipidExclude = '(?i)batu|empedu|feses|urin|cairan|pleura|asites|perikard|peritoneal'
$widalRe = '(?i)salmonella|widal'
$sadtDrop = '(?i)procalcitonin|sekret hidung|laju endap|\(LED\)|(^| )LED( |$)|' +
  '\bRDW\b|retikulosit|reticulocyte|\bRPI\b|' +
  '\bIPF\b|\bIRF\b|\bLFR\b|\bMFR\b|\bHFR\b|' +
  'Mean Platelet Volume|\bMPV\b|Hematopoietic|\bHPC\b|I/T Ratio|\bIT Ratio\b|' +
  '\bPDW\b|P-LCR|Platelet Large Cell|\bNLCR\b|' +
  'Nucleated RBC|\bNRBC\b|Eritrosit berinti|Granulosit imatur|Immature Granulocyte|' +
  '^Mieloblast$|^Promielosit$|^Mielosit$|^Metamielosit$'
foreach ($node in $nodes) {
  if ($null -eq $node.members) { $node.members = New-Object System.Collections.Generic.List[object] }
  $same = New-Object System.Collections.Generic.List[object]
  foreach ($item in $node.members) {
    if ($null -eq $item -or $item -is [string]) { continue }
    if (Same-OrderName $node.nama $item[3]) { $same.Add($item) }
  }
  $nama = [string]$node.nama
  $display = ''
  if ($exams.ContainsKey([string]$node.code)) { $display = [string]$exams[$node.code].display }
  if (-not (Is-OrderPanel $nama $display) -and $same.Count -gt 0) { $node.members = Dedupe-Members $same; continue }
  if ($nama -match '(?i)^profil lipid$') { $node.members = Sheet-Matches $lipidRe $lipidExclude; continue }
  if ($nama -match '(?i)^widal$') { $node.members = Sheet-Matches $widalRe ''; continue }
  if ($nama -match '(?i)^bilirubin( lengkap)?$') { $node.members = Sheet-Matches '(?i)^bilirubin (total|direk|indirek)$' ''; continue }
  if ($nama -match '(?i)sediaan apusan|dengan sediaan apusan') { $node.members = Drop-Name $node.members $sadtDrop; continue }
  if ($nama -match '(?i)HTLV') { $node.members = Keep-Name $node.members '(?i)HTLV'; continue }
  if ($nama -match '(?i)troponin') { $node.members = Keep-Name $node.members '(?i)troponin'; continue }
  if ($nama -match '(?i)^kolinesterase$') { $node.members = Keep-Name $node.members '(?i)kolinesterase|cholinesterase'; continue }
  if ($nama -match '(?i)^prostate specific antigen \(PSA\) panel$') { $node.members = Sheet-Matches '(?i)\(PSA\) (total|bebas)|bebas/PSA' ''; continue }
  $ctx = ''
  if ($nama -match '(?i)^analisa gas darah$|^analisis gas darah$') { $ctx = '(?i)^pH darah arteri$|^pCO2$|^pO2$|^bikarbonat \(HCO3\)$|^total CO2$|kelebihan basa|^saturasi O2$|^standar bikarbonat|^standar kelebihan basa' }
  elseif ($nama -match '(?i)^analisa hb$|^analisis hb$') { $ctx = '(?i)^hemoglobin |^fraksi hb|^kesimpulan$' }
  elseif ($nama -match '(?i)^anti dengue') { $ctx = '(?i)dengue' }
  elseif ($nama -match '(?i)^eGFR$') { $ctx = '(?i)^eGFR$' }
  elseif ($nama -match '(?i)^mikroalbumin urine 24 jam$') { $ctx = '(?i)^mikroalbumin urine 24 jam$' }
  elseif ($nama -match '(?i)^IGRA$') { $ctx = '(?i)^IGRA$' }
  elseif ($nama -match '(?i)western blot') { $ctx = '(?i)western blot' }
  elseif ($nama -match '(?i)^trombelastogram$|^tromboelastogr') { $ctx = '(?i)trombelast|tromboelast|\bTEG\b' }
  elseif ($nama -match '(?i)^elektrolit urine sewaktu$') { $ctx = '(?i)^(natrium|kalium|klorida) urine$' }
  elseif ($nama -match '(?i)^elektrolit urine 24 jam$') { $ctx = '(?i)urine 24 jam$' }
  elseif ($nama -match '(?i)^pergerakan$') { $ctx = '(?i)^gerakan |^bergerak |^tidak bergerak|^progresive|^non progresive|^immotile|^motilitas$' }
  elseif ($nama -match '(?i)^cross match$') { $ctx = '(?i)^cross match$|inkompatibilitas ABO|titer anti-ABO|golongan darah \(konfirmasi\)' }
  elseif ($nama -match '(?i)^direct mixed') { $ctx = '(?i)^direct mixed' }
  elseif ($nama -match '(?i)^thromboplastin generation test$') { $ctx = '(?i)^thromboplastin generation test$' }
  elseif ($nama -match '(?i)^oligoclonal bands$') { $ctx = '(?i)^oligoclonal bands$' }
  elseif ($nama -match '(?i)^panel kristal') { $ctx = '(?i)^kristal sedimen urine$' }
  elseif ($nama -match '(?i)^panel mikroorganisme') { $ctx = '(?i)^(bakteri|jamur) urine$' }
  elseif ($nama -match '(?i)^leukemia phenotyping') { $ctx = '(?i)leukemia phenotyping' }
  elseif ($nama -match '(?i)^imunoelektroforesis$') { $ctx = '(?i)^imunoelektroforesis$|^imunofiksasi$' }
  elseif ($nama -match '(?i)^elektroforesis protein$') { $ctx = '(?i)^(albumin|alfa [12] globulin|beta( [12])? globulin|gamma globulin|globulin|rasio albumin/globulin)$' }
  elseif ($nama -match '(?i)^elektroforesis protein urine') { $ctx = '(?i)24 jam \(elektroforesis\)|^protein total urine 24 jam$|^rasio albumin/globulin urine 24 jam' }
  elseif ($nama -match '(?i)^uroflowmetri$') { $ctx = '(?i)aliran urine|^urine output|flow time|voiding time' }
  elseif ($nama -match '(?i)^subset limfosit$') { $ctx = '(?i)^CD(45|3|4|8|19|16|56)( %| absolut)?$' }
  elseif ($nama -match '(?i)^agregasi trombosit$') { $ctx = '(?i)agregasi|masa laten|kecepatan agregasi|index agregasi|platelet activation' }
  elseif ($nama -match '(?i)^agregasi spontan$') { $ctx = '(?i)^agregasi spontan$|^agregasi \+|kesan agregasi' }
  elseif ($nama -match '(?i)^ANA Profile$') { $ctx = '(?i)nRNP|\bSm Ab\b|SS-A|SS-B|Scl-70|PM-Scl|Jo-1|CENP|PCNA|dsDNA|Nucleosomes|Histones|ribosomal P' }
  elseif ($nama -match '(?i)^lupus antikoagulan$') { $ctx = '(?i)drvvt|aPTT\.lupus|lupus antikoagulan|screen to confirm' }
  elseif ($nama -match '(?i)^morfologi semen$') { $ctx = '(?i)^normal$|^abnormal$|^kelainan |^tapered$|^piriformis$|^round$|^amorf$|^vakuola$|akrosom|^sisa sitoplasmik$|^kesan morfologi' }
  if ($ctx) { $node.members = Keep-Name $node.members $ctx; continue }
  if ($nama -match '(?i)sumsum tulang') { $node.members = Drop-Name $node.members '(?i)cold agglutinin' }
  if ($nama -match '(?i)feses lengkap') { $node.members = Drop-Name $node.members '(?i)^(kalsium|ion kalsium)$|kalsium urine|^volume urine$'; continue }
  $node.members = Drop-Name (Drop-Name $node.members $lipidRe) $widalRe
}
$psaCode = "53764-7"
$psaNode = $false
foreach ($node in $nodes) { if ([string]$node.code -eq $psaCode) { $psaNode = $true; break } }
if (-not $psaNode -and $exams.ContainsKey($psaCode)) {
  $nodes.Add([pscustomobject]@{
    code = $psaCode
    nama = "Prostate Specific Antigen (PSA) panel"
    inherit = [int]-1
    members = (Sheet-Matches '(?i)\(PSA\) (total|bebas)|bebas/PSA' '')
  })
  $headerName[$psaCode] = "Prostate Specific Antigen (PSA) panel"
}
function Core-Name([string]$s) {
  $t = Norm-Name $s
  $t = [regex]::Replace($t, '\b(kontrol|baseline|kesimpulan|keterangan|interpretasi)\b', ' ')
  return ([regex]::Replace($t, '\s+', ' ')).Trim()
}
function Reject-Parent([string]$hasil, [string]$order) {
  $h = Norm-Name $hasil
  $o = Norm-Name $order
  if ($o -match 'widal|bilirubin' -and $h -match 'mielosit|metamielosit|staff|basofil|eosinofil|neutrofil|amonia|respiratory|indeks') { return $true }
  if ($o -match 'leukemia phenotyping' -and $h -notmatch 'phenotyping') { return $true }
  if ($o -match 'agregasi trombosit' -and $h -notmatch 'agregasi') { return $true }
  if ($o -match 'mikroorganisme' -and $h -notmatch 'bakteri|jamur') { return $true }
  if ($o -match 'panel kristal' -and $h -notmatch 'kristal') { return $true }
  if ($o -match 'thromboplastin' -and $h -match 'trombosit|p2y12|aptt') { return $true }
  if ($o -match 'gas darah' -and $h -match 'asam urat|hidroksibutirat|glukosa|natrium|kalium|klorida|cohb|methb|o2hb|02hb|\brhb\b') { return $true }
  if ($h -match '(^| )actual be( |$)|^standard be |^sbc$' -and $o -notmatch 'gas darah') { return $true }
  if ($o -match 'sediaan apusan' -and $h -match 'rdw|retikulosit|reticulocyte|\brpi\b|immature platelet|immature reticulocyte|\birf\b|\blfr\b|\bmfr\b|\bhfr\b|platelet volume|\bmpv\b|hematopoietic|i t ratio|\bit ratio\b|platelet distribution|p lcr|platelet large|\bnlcr\b|nucleated|eritrosit berinti|granulosit imatur|^mieloblast$|^promielosit$|^mielosit$|^metamielosit$') { return $true }
  if ($o -match 'dengue' -and $h -match '\bhiv\b') { return $true }
  if ($o -match 'profil lipid' -and $h -match 'basofil|neutrofil|limfosit|monosit') { return $true }
  if ($o -match 'direct mixed' -and $h -match 'indirect') { return $true }
  if ($o -match '^pergerakan$' -and $h -match 'leukosit|agregasi sperma|spermiogenesis|jumlah total') { return $true }
  if ($o -match 'c peptide' -and $h -match 'glycated|glukosa') { return $true }
  if ($h -match '^rasio ' -and $o -notmatch 'rasio|profil|panel|elektroforesis|hitung jenis|analisis|analisa|lipid|widal|lengkap') { return $true }
  if ($h -match 'free testosterone index' -and $o -match 'testosteron') { return $true }
  if ($h -match '\brbd\b' -and $o -match '^anti sars cov 2$') { return $true }
  if ($o -match 'troponin' -and $h -notmatch 'troponin') { return $true }
  if ($o -match 'mikroalbumin' -and $h -match '^protein urine') { return $true }
  if ($h -match 'sewaktu' -and $o -match '24 jam' -and $o -notmatch 'sewaktu') { return $true }
  if ($h -match '24 jam' -and $o -match 'sewaktu' -and $o -notmatch '24 jam') { return $true }
  if ($h -match 'vena' -and $o -match 'arteri|analisa gas darah$|analisis gas darah$') { return $true }
  if ($o -match '\bpoct\b' -and $h -notmatch '\bpoct\b') { return $true }
  if ($h -match '^(kesan|warna|kejernihan|bekuan|rivalta|hitung sel|jumlah leukosit)' -and $o -match 'dehidrogenase|glukosa|kreatinin|ureum|klorida|bilirubin|protein |albumin|laktat') { return $true }
  if ($h -match 'ttgo' -and $o -notmatch 'ttgo') { return $true }
  if ($h -match 'globulin|elektroforesis' -and $o -match 'globulin|elektroforesis' -and $o -notmatch '^elektroforesis') { return $true }
  return $false
}
function Score-Order([string]$hasil, [string]$order, [string]$spesimen) {
  if (Reject-Parent $hasil $order) { return -1 }
  $h = Core-Name $hasil
  $o = Core-Name $order
  $spec = $spesimen.ToLower()
  if ($h.Length -gt 0 -and $h -eq $o) { return 100 }
  if ($o.Length -ge 8 -and $h.Contains($o)) { return 80 }
  if ($h -match 'international normalized ratio|\binr\b' -and $o -match 'protrombin|protrombine') { return 85 }
  if ($h -match 'trombotest' -and $o -match 'protrombin|protrombine') { return 75 }
  if ($h -match 'sflt|plgf|pigf' -and $h -notmatch 'rasio' -and $o -match 'sflt|plgf|pigf') { return 75 }
  if ($h -match '^cd ?4' -and $o -match 'cd4' -and $o -notmatch 'cd8') { return 80 }
  if ($h -match '^cd ?8' -and $o -match 'cd8') { return 80 }
  if ($h -match 'cd4' -and $h -match 'cd8' -and $o -match 'cd4' -and $o -match 'cd8') { return 85 }
  if ($h -match 'limfosit subset|lymphosit subset' -and $o -match 'subset limfosit') { return 85 }
  if ($h -match 'limfosit subset|lymphosit subset' -and $o -match 'cd4') { return 70 }
  if ($spec -match 'sumsum' -and $o -match 'sumsum') { return 75 }
  if ($h -match 'estimated average glucose|\beag\b' -and $o -match 'a1c') { return 75 }
  if ($spec -match 'arteri' -and $o -match 'gas darah' -and $h -match 'bikarbonat|base excess|kelebihan basa|saturasi|cohb|methb|o2hb|02hb|rhb|respiratory index|^sbc$|standar be') { return 90 }
  if ($spec -match 'vena' -and $h -match 'actual be|standard be|^sbc$|base excess|bikarbonat' -and $o -match '^tco2$|^hco3$|^po2$|^pco2$|^ph$') { return 90 }
  if ($spec -match 'arteri' -and $spec -notmatch 'vena' -and $h -match 'actual be|standard be|^sbc$|base excess|bikarbonat' -and $o -match '^tco2$|^hco3$|^po2$|^pco2$|^ph$') { return 90 }
  if ($h -match 'urine sewaktu' -and $h -match 'globulin|elektroforesis|rasio albumin' -and $o -match '^elektroforesis protein urine sewaktu') { return 85 }
  if ($spec -match 'sperma' -and $o -match 'analisis sperma' -and $h -match 'leukosit|agregasi sperma|spermiogenesis|jumlah total|viabilitas|kesan|kesimpulan') { return 75 }
  if ($spec -match 'sperma' -and $o -match '^pergerakan$' -and $h -match 'viabilitas') { return 75 }
  if ($spec -match '^urine' -and $o -match 'urine lengkap' -and $h -match 'epitel|sedimen|eritrosit|leukosit|oval fat|dismorfik|blas|lain lain') { return 75 }
  if ($spec -match '^darah$' -and $o -match 'darah rutin|darah perifer lengkap' -and $o -notmatch 'sediaan apusan' -and $h -match '^(basofil|neutrofil|limfosit|monosit)( absolut)?$') { return 75 }
  if ($h -match '^(kesan|saran|kesimpulan)$' -and $o.Length -gt 0) { return 0 }
  $tokens = @('p2y12','hbc','hbe','helicobacter','egfr','progesteron','testosteron','fosfatase alkali','dehidrogenase','von willebrand','aptt','protrombin','protrombine','peritoneal','perikardial','cairan pleura','cairan otak','batu empedu','bilirubin urine','glycated albumin','apolipoprotein','elektroforesis','sars','manthoux','feses')
  foreach ($tok in $tokens) {
    if ($h.Contains($tok) -and $o.Contains($tok)) { return 70 }
  }
  return 0
}
$extraMembers = @{}
$attachLog = New-Object System.Collections.Generic.List[string]
$keptPre = @{}
foreach ($node in $nodes) {
  if ($null -eq $node.members) { continue }
  foreach ($item in $node.members) {
    if ($null -eq $item -or $item -is [string]) { continue }
    $keptPre[[string]$item[0] + '|' + [string]$item[3]] = $true
  }
}
for ($i = 0; $i -lt $sheet.Count; $i++) {
  $row = $sheet[$i]
  if ($row.peran -ne 'obs') { continue }
  $memberKey = [string]$row.code + '|' + [string]$row.nama
  if ($keptPre.ContainsKey($memberKey)) { continue }
  $bare = (Norm-Name ([string]$row.nama)) -match '^(kesan|saran|kesimpulan)$'
  $best = $null
  $bestScore = 0
  $srSeen = 0
  $srLimit = 2
  $rowCap = 80
  $namaNorm = Norm-Name ([string]$row.nama)
  $specNorm = Norm-Name ([string]$row.spesimen)
  if ($specNorm -match '^urine' -and $namaNorm -match 'oval fat|lain lain') { $srLimit = 3; $rowCap = 120 }
  if ($specNorm -match 'sperma' -and $namaNorm -match 'kesan|kesimpulan') { $srLimit = 3 }
  for ($j = $i - 1; $j -ge 0 -and $srSeen -lt $srLimit -and ($i - $j) -le $rowCap; $j--) {
    $cand = $sheet[$j]
    if ($cand.peran -ne 'sr' -and $cand.peran -ne 'both') { continue }
    if ($bare -and $cand.peran -ne 'sr') { continue }
    if ($cand.peran -eq 'sr') { $srSeen++ }
    $score = 0
    if ($bare) {
      if (-not (Reject-Parent ([string]$row.nama) ([string]$cand.nama))) {
        $rs = Norm-Name ([string]$row.spesimen)
        $cs = Norm-Name ([string]$cand.spesimen)
        if ($rs -and $cs -and ($rs -eq $cs -or $cs.Contains($rs) -or $rs.Contains($cs))) { $score = 72 }
      }
    } else {
      $score = Score-Order ([string]$row.nama) ([string]$cand.nama) ([string]$row.spesimen)
    }
    if (-not $bare -and $score -ge 70 -and $cand.peran -eq 'sr' -and (Norm-Name ([string]$cand.nama)) -match '^(analisis|analisa|hitung jenis)') { $score += 5 }
    if ($score -gt $bestScore) {
      $bestScore = $score
      $best = $cand
    }
  }
  if ($null -eq $best -or $bestScore -lt 70) {
    $attachLog.Add(("LEPAS`t{0}`t{1}`t{2}" -f $row.code, $row.nama, $row.spesimen))
    continue
  }
  $tuple = @([string]$row.code, [string]$row.display, [string]$row.ucum, [string]$row.nama)
  $placed = $false
  foreach ($node in $nodes) {
    if ([string]$node.code -ne [string]$best.code) { continue }
    if ([string]$node.nama -ne [string]$best.nama) { continue }
    if ($null -eq $node.members) { $node.members = New-Object System.Collections.Generic.List[object] }
    $dup = $false
    foreach ($old in $node.members) {
      if ($null -eq $old -or $old -is [string]) { continue }
      if (([string]$old[0] + '|' + [string]$old[3]) -eq $memberKey) { $dup = $true; break }
    }
    if (-not $dup) { $node.members.Add($tuple) }
    $placed = $true
    break
  }
  if (-not $placed) {
    $pkey = [string]$best.code
    if (-not $extraMembers.ContainsKey($pkey)) { $extraMembers[$pkey] = New-Object System.Collections.Generic.List[object] }
    $dup = $false
    foreach ($old in $extraMembers[$pkey]) {
      if (([string]$old[0] + '|' + [string]$old[3]) -eq $memberKey) { $dup = $true; break }
    }
    if (-not $dup) { $extraMembers[$pkey].Add($tuple) }
  }
  $attachLog.Add(("TEMPEL`t{0}`t{1}`t-> {2}`t{3}" -f $row.code, $row.nama, $best.code, $best.nama))
  $keptPre[$memberKey] = $true
}
function Place-OnOrder([string]$code, [string]$namaPat, $tuple, [string]$memberKey) {
  $placed = $false
  foreach ($node in $nodes) {
    if ([string]$node.code -ne $code) { continue }
    if ($namaPat -and (Norm-Name ([string]$node.nama)) -notmatch $namaPat) { continue }
    if ($null -eq $node.members) { $node.members = New-Object System.Collections.Generic.List[object] }
    $dup = $false
    foreach ($old in $node.members) {
      if ($null -eq $old -or $old -is [string]) { continue }
      if (([string]$old[0] + '|' + [string]$old[3]) -eq $memberKey) { $dup = $true; break }
    }
    if (-not $dup) { $node.members.Add($tuple) }
    $placed = $true
    if ($namaPat) { break }
  }
  if ($placed -or $namaPat) { return }
  if (-not $extraMembers.ContainsKey($code)) { $extraMembers[$code] = New-Object System.Collections.Generic.List[object] }
  foreach ($old in $extraMembers[$code]) {
    if (([string]$old[0] + '|' + [string]$old[3]) -eq $memberKey) { return }
  }
  $extraMembers[$code].Add($tuple)
}
function Pick-Closest([int]$at, [scriptblock]$test) {
  $best = $null
  $bestDist = [int]::MaxValue
  for ($j = 0; $j -lt $sheet.Count; $j++) {
    if ($j -eq $at) { continue }
    $cand = $sheet[$j]
    if ($cand.peran -ne 'sr' -and $cand.peran -ne 'both') { continue }
    if (-not (& $test $cand)) { continue }
    $dist = [Math]::Abs($at - $j)
    if ($dist -lt $bestDist) { $bestDist = $dist; $best = $cand }
  }
  return $best
}
for ($i = 0; $i -lt $sheet.Count; $i++) {
  $row = $sheet[$i]
  if ($row.peran -ne 'obs') { continue }
  $memberKey = [string]$row.code + '|' + [string]$row.nama
  if ($keptPre.ContainsKey($memberKey)) { continue }
  $h = Norm-Name ([string]$row.nama)
  $s = Norm-Name ([string]$row.spesimen)
  $targets = New-Object System.Collections.Generic.List[object]
  if ($s -eq 'darah' -and $h -match '^(basofil|neutrofil|limfosit|monosit)( absolut)?$') {
    $targets.Add([pscustomobject]@{ code = '58410-2'; nama = '^darah rutin$' })
    $targets.Add([pscustomobject]@{ code = '57021-8'; nama = '^darah perifer lengkap$' })
  } elseif ($s -eq 'cairan tubuh' -and $h -match '^hitung jenis') {
    $targets.Add([pscustomobject]@{ code = '29580-8'; nama = '^hitung jenis cairan tubuh$' })
  } elseif ($s -eq 'darah' -and $h -match 'limfosit subset|lymphosit subset') {
    $targets.Add([pscustomobject]@{ code = '80721-4'; nama = '^subset limfosit$' })
  } elseif ($h -eq 'progesteron baseline') {
    $hit = Pick-Closest $i { param($c) (Norm-Name ([string]$c.nama)) -eq 'progesteron' }
    if ($hit) { $targets.Add([pscustomobject]@{ code = [string]$hit.code; nama = '' }) }
  }
  if ($targets.Count -eq 0) { continue }
  $tuple = @([string]$row.code, [string]$row.display, [string]$row.ucum, [string]$row.nama)
  foreach ($t in $targets) { Place-OnOrder ([string]$t.code) ([string]$t.nama) $tuple $memberKey }
  $keptPre[$memberKey] = $true
}
foreach ($node in $nodes) {
  $code = [string]$node.code
  $nama = [string]$node.nama
  $display = ''
  if ($exams.ContainsKey($code)) { $display = [string]$exams[$code].display }
  if (-not (Is-BloodGroupPanel $code $nama $display)) { continue }
  if ($null -eq $node.members) { continue }
  $node.members = Drop-Code $node.members '882-1'
}
foreach ($code in @($extraMembers.Keys)) {
  $nama = ''
  if ($headerName.ContainsKey([string]$code)) { $nama = [string]$headerName[[string]$code] }
  $display = ''
  if ($exams.ContainsKey([string]$code)) {
    if (-not $nama) { $nama = [string]$exams[[string]$code].nama }
    $display = [string]$exams[[string]$code].display
  }
  if (-not (Is-BloodGroupPanel ([string]$code) $nama $display)) { continue }
  $extraMembers[$code] = Drop-Code $extraMembers[$code] '882-1'
}
$panelMembers = @{}
$namedOrder = @{}
foreach ($node in $nodes) {
  if ($null -eq $node.members -or $node.members.Count -eq 0) { continue }
  $code = [string]$node.code
  $nama = [string]$node.nama
  if (-not $namedOrder.ContainsKey($code)) { $namedOrder[$code] = New-Object System.Collections.Generic.List[object] }
  $found = $null
  foreach ($group in $namedOrder[$code]) { if ($group.nama -eq $nama) { $found = $group; break } }
  if ($null -eq $found) {
    $found = [pscustomobject]@{ nama = $nama; members = (New-Object System.Collections.Generic.List[object]) }
    $namedOrder[$code].Add($found)
  }
  $seen = @{}
  foreach ($old in $found.members) { $seen[[string]$old[0] + "|" + [string]$old[3]] = $true }
  foreach ($item in $node.members) {
    $key = [string]$item[0] + "|" + [string]$item[3]
    if ($seen.ContainsKey($key)) { continue }
    $seen[$key] = $true
    $found.members.Add($item)
  }
}
foreach ($code in @($namedOrder.Keys)) {
  $panelMembers[$code] = $namedOrder[$code][0].members
}
foreach ($code in @($extraMembers.Keys)) {
  if (-not $panelMembers.ContainsKey($code)) {
    $panelMembers[$code] = $extraMembers[$code]
    continue
  }
  $seenExtra = @{}
  foreach ($old in $panelMembers[$code]) {
    if ($null -eq $old -or $old -is [string]) { continue }
    $seenExtra[[string]$old[0] + '|' + [string]$old[3]] = $true
  }
  foreach ($item in $extraMembers[$code]) {
    $extraKey = [string]$item[0] + '|' + [string]$item[3]
    if ($seenExtra.ContainsKey($extraKey)) { continue }
    $panelMembers[$code].Add($item)
  }
}
$keptMember = @{}
foreach ($node in $nodes) {
  if ($null -eq $node.members) { continue }
  foreach ($item in $node.members) {
    if ($null -eq $item -or $item -is [string]) { continue }
    $keptMember[[string]$item[0] + '|' + [string]$item[3]] = $true
  }
}
foreach ($code in @($extraMembers.Keys)) {
  foreach ($item in $extraMembers[$code]) {
    $keptMember[[string]$item[0] + '|' + [string]$item[3]] = $true
  }
}
$bothNames = @{}
$orphanNames = @{}
$owner = ""
for ($i = 0; $i -lt $sheet.Count; $i++) {
  $row = $sheet[$i]
  if ($row.peran -eq "sr") {
    $nextIsOrder = ($i + 1 -lt $sheet.Count -and $sheet[$i + 1].peran -eq "sr")
    $owner = if ($nextIsOrder) { "" } else { [string]$row.code }
    continue
  }
  if ($row.peran -eq "both") {
    if (-not $bothNames.ContainsKey([string]$row.code)) { $bothNames[[string]$row.code] = New-Object System.Collections.Generic.List[string] }
    if ($row.nama -and -not $bothNames[[string]$row.code].Contains([string]$row.nama)) { $bothNames[[string]$row.code].Add([string]$row.nama) }
    continue
  }
  if ($row.peran -eq "obs") {
    $memberKey = [string]$row.code + '|' + [string]$row.nama
    if ($keptMember.ContainsKey($memberKey)) { continue }
    if ($row.nama -match '(?i)^(kesan|saran|kesimpulan|normal|abnormal|lain-lain|darah|lemak|lendir)$') { continue }
    if (-not $orphanNames.ContainsKey([string]$row.code)) { $orphanNames[[string]$row.code] = New-Object System.Collections.Generic.List[string] }
    if ($row.nama -and -not $orphanNames[[string]$row.code].Contains([string]$row.nama)) { $orphanNames[[string]$row.code].Add([string]$row.nama) }
  }
}
$parentOf = @{}
foreach ($node in $nodes) {
  if ($node.inherit -ge 0 -or $null -eq $node.members) { continue }
  foreach ($member in $node.members) {
    $child = [string]$member[0]
    if ($headerName.ContainsKey($child) -or $bothNames.ContainsKey($child) -or $orphanNames.ContainsKey($child)) { continue }
    if (-not $parentOf.ContainsKey($child)) { $parentOf[$child] = [string]$node.code }
  }
}
foreach ($code in @($extraMembers.Keys)) {
  foreach ($member in $extraMembers[$code]) {
    $child = [string]$member[0]
    if ($child -eq [string]$code) { continue }
    if ($headerName.ContainsKey($child) -or $bothNames.ContainsKey($child) -or $orphanNames.ContainsKey($child)) { continue }
    if (-not $parentOf.ContainsKey($child)) { $parentOf[$child] = [string]$code }
  }
}
$standaloneNames = @{}
foreach ($code in @($exams.Keys)) {
  $key = [string]$code
  if ($headerName.ContainsKey($key)) {
    $exams[$code].nama = [string]$headerName[$key]
    $exams[$code].peran = "sr"
  } elseif ($bothNames.ContainsKey($key) -and $bothNames[$key].Count -gt 0) {
    $exams[$code].nama = [string]$bothNames[$key][0]
    $exams[$code].peran = "both"
    if ($bothNames[$key].Count -gt 1) { $standaloneNames[$key] = $bothNames[$key] }
  } elseif ($orphanNames.ContainsKey($key) -and $orphanNames[$key].Count -gt 0) {
    $exams[$code].nama = [string]$orphanNames[$key][0]
    $exams[$code].peran = "obs"
    if ($orphanNames[$key].Count -gt 1) { $standaloneNames[$key] = $orphanNames[$key] }
  }
}
foreach ($code in @($namedOrder.Keys)) {
  if ($namedOrder[$code].Count -lt 2) { continue }
  $names = New-Object System.Collections.Generic.List[string]
  foreach ($group in $namedOrder[$code]) {
    if ($group.nama -and -not $names.Contains([string]$group.nama)) { $names.Add([string]$group.nama) }
  }
  if ($names.Count -gt 1) { $standaloneNames[$code] = $names }
}
$memberCount = @{}
foreach ($key in @($panelMembers.Keys)) {
  $value = $panelMembers[$key]
  $n = 0
  if ($value -is [System.Collections.ICollection]) { $n = $value.Count }
  $memberCount[[string]$key] = $n
}
foreach ($code in @($exams.Keys)) {
  $key = [string]$code
  $n = 0
  if ($memberCount.ContainsKey($key)) { $n = $memberCount[$key] }
  if ($exams[$code].peran -eq "sr" -and $n -gt 1) { $exams[$code].bentuk = "panel" }
  elseif ($exams[$code].peran -eq "sr" -and $n -eq 0) { $exams[$code].bentuk = "permintaan" }
  else { $exams[$code].bentuk = "tunggal" }
}

$ans = @{}
$current = ""
foreach ($row in $answers) {
  if ($row['A'] -eq 'No') { continue }
  if ($row['D']) { $current = $row['D'] }
  if (-not $current -or -not $row['F']) { continue }
  if (-not $ans.ContainsKey($current)) { $ans[$current] = New-Object System.Collections.Generic.List[object] }
  $seen = $false
  foreach ($old in $ans[$current]) { if ($old[0] -eq $row['G'] -and $old[1] -eq $row['F']) { $seen = $true; break } }
  if (-not $seen) { $ans[$current].Add(@($row['G'], $row['F'], $(if ($row['H']) { $row['H'] } else { "http://loinc.org" }))) }
}

$sb = New-Object System.Text.StringBuilder
[void]$sb.Append("window.PK={")
$first = $true
foreach ($code in ($exams.Keys | Sort-Object)) {
  $e = $exams[$code]
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code))
  [void]$sb.Append(":[")
  [void]$sb.Append((Json-String $e.nama)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.kelompok)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.spesimen)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.peran)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.tipe)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.satuan)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.ucum)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.display)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.system)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.metode)); [void]$sb.Append(",")
  [void]$sb.Append((Json-String $e.bentuk))
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PKANS={")
$first = $true
foreach ($code in ($ans.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code)); [void]$sb.Append(":[")
  $inner = $true
  foreach ($a in $ans[$code]) {
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append("["); [void]$sb.Append((Json-String $a[0])); [void]$sb.Append(","); [void]$sb.Append((Json-String $a[1])); [void]$sb.Append(","); [void]$sb.Append((Json-String $a[2])); [void]$sb.Append("]")
  }
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PKMEM={")
$first = $true
foreach ($code in ($panelMembers.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code)); [void]$sb.Append(":[")
  $inner = $true
  $bucket = $panelMembers[$code]
  foreach ($member in $bucket) {
    if ($null -eq $member -or $member -is [string]) { continue }
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append("["); [void]$sb.Append((Json-String ([string]$member[0]))); [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[1]))); [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[2])))
    if ($member -is [System.Array] -and $member.Length -gt 3 -and $member[3]) { [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[3]))) }
    [void]$sb.Append("]")
  }
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PKPARENT={")
$first = $true
foreach ($code in ($parentOf.Keys | Sort-Object)) {
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code)); [void]$sb.Append(":"); [void]$sb.Append((Json-String $parentOf[$code]))
}
[void]$sb.Append("};window.PKALIAS={")
$first = $true
foreach ($code in ($standaloneNames.Keys | Sort-Object)) {
  if ($standaloneNames[$code].Count -lt 2) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code)); [void]$sb.Append(":[")
  $inner = $true
  for ($i = 1; $i -lt $standaloneNames[$code].Count; $i++) {
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append((Json-String ([string]$standaloneNames[$code][$i])))
  }
  [void]$sb.Append("]")
}
[void]$sb.Append("};window.PKNAMED={")
$first = $true
foreach ($code in ($namedOrder.Keys | Sort-Object)) {
  if ($namedOrder[$code].Count -lt 2) { continue }
  if (-not $first) { [void]$sb.Append(",") }
  $first = $false
  [void]$sb.Append((Json-String $code)); [void]$sb.Append(":{")
  $inner = $true
  foreach ($group in $namedOrder[$code]) {
    if (-not $inner) { [void]$sb.Append(",") }
    $inner = $false
    [void]$sb.Append((Json-String $group.nama)); [void]$sb.Append(":[")
    $itemFirst = $true
    foreach ($member in $group.members) {
      if ($null -eq $member -or $member -is [string]) { continue }
      if (-not $itemFirst) { [void]$sb.Append(",") }
      $itemFirst = $false
      [void]$sb.Append("["); [void]$sb.Append((Json-String ([string]$member[0]))); [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[1]))); [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[2])))
      if ($member -is [System.Array] -and $member.Length -gt 3 -and $member[3]) { [void]$sb.Append(","); [void]$sb.Append((Json-String ([string]$member[3]))) }
      [void]$sb.Append("]")
    }
    [void]$sb.Append("]")
  }
  [void]$sb.Append("}")
}
[void]$sb.Append("};")
[System.IO.File]::WriteAllText($outFile, $sb.ToString(), (New-Object System.Text.UTF8Encoding $false))
Write-Output ("EXAMS " + $exams.Count + " ANSWERS " + $ans.Count + " PANELS " + $panelMembers.Count + " PARENTS " + $parentOf.Count)
Write-Output ("WROTE " + $outFile)

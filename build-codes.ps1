$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$termRoot = Join-Path $root '..\Teminology Code xlsx'
$tsv = Join-Path $termRoot 'terminology.tsv'
$outDir = Join-Path $root 'codes'
if (Test-Path $outDir) { Remove-Item -LiteralPath $outDir -Recurse -Force }
New-Item -ItemType Directory -Path $outDir | Out-Null

function Esc([string]$s) {
  if ($null -eq $s) { return '""' }
  return '"' + ($s.Replace('\', '\\').Replace('"', '\"').Replace("`r", '\r').Replace("`n", '\n').Replace("`t", '\t')) + '"'
}

$map = New-Object 'System.Collections.Generic.Dictionary[string,string]'
function Remember([string]$code, [string]$cat) {
  if (-not $code) { return }
  if (-not $script:map.ContainsKey($code)) { $script:map[$code] = $cat }
}

function Harvest($relative, $cat, $pattern, [switch]$Group) {
  $path = Join-Path $termRoot $relative
  if (-not (Test-Path -LiteralPath $path)) {
    Write-Output ("MISSING " + $relative)
    return
  }
  $zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $path))
  $found = 0
  foreach ($entry in $zip.Entries) {
    if ($entry.FullName -notmatch 'sharedStrings\.xml$|worksheets/sheet\d+\.xml$') { continue }
    $reader = New-Object System.IO.StreamReader($entry.Open())
    $text = $reader.ReadToEnd()
    $reader.Close()
    foreach ($m in [regex]::Matches($text, $pattern)) {
      $val = if ($Group) { $m.Groups[1].Value } else { $m.Value }
      Remember $val $cat
      $found++
    }
  }
  $zip.Dispose()
  Write-Output ("HARVEST $cat $found $relative")
}

$loinc = '(?<![A-Za-z0-9])\d{1,6}-\d(?!\d)'
$snomed = '(?<!\d)\d{6,18}(?!\d)'
$kfa = '(?<!\d)\d{6,10}(?!\d)'

Harvest 'LOINC\Terminologi Kedokteran Nuklir & Teranostik Molekuler .xlsx' 'nuklir' $loinc
Harvest 'LOINC\Terminologi LOINC Radiologi v2.0.xlsx' 'rad' $loinc
Harvest 'LOINC\Mapping Radiologi Gigi REV 1.0.xlsx' 'rad' $loinc
Harvest 'LOINC\Terminologi Laboratorium Mikrobiologi Klinik.xlsx' 'lab-mikro' $loinc
Harvest 'LOINC\Terminologi Parameter Parasitologi Klinik & Answer List .xlsx' 'lab-parasit' $loinc
Harvest 'LOINC\Terminologi Laboratorium Patologi Anatomi .xlsx' 'lab-pa' $loinc
Harvest 'LOINC\Terminologi Patologi Klinik Bagian 2.xlsx' 'lab-pk' $loinc
$kfaCell = '<t[^>]*>(\d{5,12})</t>'
Harvest 'KFA\alkes_mapping_kfa_ready.xlsx' 'kfa-alkes' $kfaCell -Group
Harvest 'KFA\farmasi_mapping_kfa_ready.xlsx' 'kfa-obat' $kfaCell -Group
Harvest 'SNOMED\Lampiran Terminologi Condition.code untuk keluhan utama.xlsx' 'snomed-keluhan' $snomed
Harvest 'SNOMED\Lampiran Terminologi Condition.code untuk Keluhan Makan.xlsx' 'snomed-keluhan' $snomed
Harvest 'SNOMED\Lampiran Terminologi Condition.code untuk Masalah Gizi.xlsx' 'snomed-gizi' $snomed
Harvest 'SNOMED\Lampiran Terminologi Condition.code untuk Riwayat Penyakit.xlsx' 'snomed-riwayat' $snomed
Harvest 'SNOMED\ECL _ 418138009 _ Patient condition finding (finding) _ untuk FamilyMemberHistory.condition.code.xlsx' 'snomed-keluarga' $snomed
Harvest 'SNOMED\Lampiran Terminologi Alergi (AllergyIntolerance) v2.0.xlsx' 'snomed-alergi' $snomed
Harvest 'SNOMED\ECL  __ 71388002 _ Procedure.xlsx' 'snomed-prosedur' $snomed
Harvest 'SNOMED\Lampiran Code Past History of Procedure SNOMED-CT.xlsx' 'snomed-riwayat-tindakan' $snomed
Harvest 'SNOMED\Lampiran Terminology ECL 161615003 _ History of surgery (situation).xlsx' 'snomed-riwayat-tindakan' $snomed
Harvest 'SNOMED\Lampiran Code BodySite SNOMED-CT.xlsx' 'snomed-lokasi' $snomed
Harvest 'SNOMED\Lampiran Terminologi Specimen.type SNOMED CT.xlsx' 'snomed-spesimen' $snomed
Harvest 'SNOMED\Lampiran Code Specimen Processing SNOMED-CT.xlsx' 'snomed-spesimen' $snomed
Harvest 'SNOMED\Lampiran Terminologi NutritionOrder.oralDiet.type untuk Jenis Diet.xlsx' 'diet' $snomed
Harvest 'SNOMED\Lampiran Terminologi NutritionOrder.oralDiet.nutrient.modifier untuk Komposisi Zat Gizi Makro dan Mikro.xlsx' 'diet' $snomed
Harvest 'SNOMED\Lampiran Terminologi NutritionOrder.enteralFormula.baseFormulaType untuk Jenis_ Tipe Formula Enteral.xlsx' 'diet' $snomed
Harvest 'SNOMED\ECL _ 255620007 _ Food (substance) _ untuk NutritionOrder.excludeFoodModifier.xlsx' 'diet' $snomed
Harvest 'SNOMED\ECL __ 301120008 _Finding present on electrocardiogram (finding)_.xlsx' 'snomed-ekg' $snomed
Harvest 'SNOMED\ECL __ 102594003 _Electrocardiogram abnormal (finding)_ Observation.component.code.coding.xlsx' 'snomed-ekg' $snomed

Write-Output ("MAP " + $map.Count)

function System-Cat([string]$sys) {
  switch -Regex ($sys.Trim()) {
    'loinc\.org' { return 'loinc-lain' }
    'snomed\.info/sct' { return 'snomed-lain' }
    'sid/icd-10$' { return 'icd10' }
    'icd-10-mm' { return 'icd10-mm' }
    'icd-10-pm' { return 'icd10-pm' }
    'sid/icd-9-cm' { return 'icd9' }
    'icd-o-morphology|icd-o-topography' { return 'icd-o' }
    '/kptl' { return 'kptl' }
    '/kfa' { return 'kfa-lain' }
    'unitsofmeasure' { return 'ucum' }
    'administrative-area' { return 'wilayah' }
    'clinical-term|clinical-speciality|examination|practitioner-speciality' { return 'kemkes-klinis' }
    'inacbg|chargeItem|tariffClass|coverage' { return 'klaim' }
    'anc-custom|who/ikm|who/ikp|kuesioner|composition-section|cancer-' { return 'kemkes-klinis' }
    'hl7\.org|terminology\.hl7\.org|dicom\.nema|iso:3166|bcp:47|bcp:13|whocc\.no/atc|cvx' { return 'kode-fhir' }
    'terminology\.kemkes\.go\.id' { return 'kemkes-klinis' }
    default { return '' }
  }
}

$buckets = @{}
function Add-Row([string]$cat, [string]$code, [string]$display) {
  if (-not $script:buckets.ContainsKey($cat)) {
    $script:buckets[$cat] = New-Object System.Collections.Generic.List[string]
  }
  if ($display.Length -gt 240) { $display = $display.Substring(0, 240) }
  $script:buckets[$cat].Add((Esc $code) + ',' + (Esc $display))
}

$seen = New-Object 'System.Collections.Generic.HashSet[string]'
$reader = [System.IO.File]::OpenText((Resolve-Path -LiteralPath $tsv))
$null = $reader.ReadLine()
$kept = 0
while ($null -ne ($line = $reader.ReadLine())) {
  $parts = $line.Split("`t")
  if ($parts.Length -lt 3) { continue }
  $code = $parts[0].Trim()
  $sys = $parts[1].Trim()
  $display = $parts[2].Trim()
  if (-not $code -or -not $sys -or $sys.StartsWith('"') -or $code.Contains('"')) { continue }
  $key = $sys + '|' + $code
  if (-not $seen.Add($key)) { continue }
  $cat = ''
  if ($map.ContainsKey($code)) {
    $mapped = $map[$code]
    $ok = $false
    if ($mapped.StartsWith('lab-') -or $mapped -eq 'rad' -or $mapped -eq 'nuklir' -or $mapped -eq 'loinc-lain') { $ok = $sys -match 'loinc' }
    elseif ($mapped.StartsWith('kfa-')) { $ok = $sys -match '/kfa' }
    elseif ($mapped.StartsWith('snomed-') -or $mapped -eq 'diet') { $ok = $sys -match 'snomed' }
    if ($ok) { $cat = $mapped }
  }
  if (-not $cat) { $cat = System-Cat $sys }
  if ($cat -eq 'loinc-lain' -and $code -match '^PA\d+$') { $cat = 'lab-pa' }
  if (-not $cat) { continue }
  Add-Row $cat $code $display
  $kept++
}
$reader.Close()
Write-Output ("KEPT " + $kept)

$meta = @(
  @{ id = 'lab-pk'; group = 'Laboratorium'; label = 'Patologi klinik'; kind = 'loinc-lab' },
  @{ id = 'lab-mikro'; group = 'Laboratorium'; label = 'Mikrobiologi'; kind = 'loinc-lab' },
  @{ id = 'lab-parasit'; group = 'Laboratorium'; label = 'Parasitologi'; kind = 'loinc-lab' },
  @{ id = 'lab-pa'; group = 'Laboratorium'; label = 'Patologi anatomi'; kind = 'loinc-lab' },
  @{ id = 'loinc-lain'; group = 'Laboratorium'; label = 'LOINC lain'; kind = 'loinc-lab' },
  @{ id = 'snomed-spesimen'; group = 'Laboratorium'; label = 'Jenis spesimen'; kind = 'snomed-spesimen' },
  @{ id = 'rad'; group = 'Radiologi'; label = 'LOINC radiologi'; kind = 'loinc-rad' },
  @{ id = 'nuklir'; group = 'Radiologi'; label = 'Kedokteran nuklir'; kind = 'loinc-rad' },
  @{ id = 'snomed-keluhan'; group = 'Anamnesis'; label = 'Keluhan'; kind = 'snomed-keluhan' },
  @{ id = 'snomed-riwayat'; group = 'Anamnesis'; label = 'Riwayat penyakit'; kind = 'snomed-riwayat' },
  @{ id = 'snomed-keluarga'; group = 'Anamnesis'; label = 'Riwayat keluarga'; kind = 'snomed-keluarga' },
  @{ id = 'snomed-alergi'; group = 'Anamnesis'; label = 'Alergi'; kind = 'snomed-alergi' },
  @{ id = 'snomed-gizi'; group = 'Diet dan gizi'; label = 'Masalah gizi'; kind = 'snomed-gizi' },
  @{ id = 'diet'; group = 'Diet dan gizi'; label = 'Jenis diet'; kind = 'diet' },
  @{ id = 'snomed-lokasi'; group = 'Pemeriksaan fisik'; label = 'Lokasi tubuh'; kind = 'snomed-lokasi' },
  @{ id = 'snomed-ekg'; group = 'Pemeriksaan penunjang'; label = 'Temuan EKG'; kind = 'snomed-ekg' },
  @{ id = 'icd10'; group = 'Diagnosis'; label = 'ICD-10'; kind = 'icd10' },
  @{ id = 'icd10-mm'; group = 'Diagnosis'; label = 'ICD-10 MM'; kind = 'icd10' },
  @{ id = 'icd10-pm'; group = 'Diagnosis'; label = 'ICD-10 PM'; kind = 'icd10' },
  @{ id = 'icd-o'; group = 'Diagnosis'; label = 'ICD-O'; kind = 'icd-o' },
  @{ id = 'icd9'; group = 'Tindakan'; label = 'ICD-9-CM'; kind = 'icd9' },
  @{ id = 'kptl'; group = 'Tindakan'; label = 'KPTL'; kind = 'kptl' },
  @{ id = 'snomed-prosedur'; group = 'Tindakan'; label = 'Prosedur SNOMED'; kind = 'snomed-prosedur' },
  @{ id = 'snomed-riwayat-tindakan'; group = 'Tindakan'; label = 'Riwayat tindakan'; kind = 'snomed-riwayat-tindakan' },
  @{ id = 'kfa-obat'; group = 'Obat'; label = 'KFA obat'; kind = 'kfa-obat' },
  @{ id = 'kfa-lain'; group = 'Obat'; label = 'KFA lain'; kind = 'kfa-obat' },
  @{ id = 'kfa-alkes'; group = 'Alat kesehatan'; label = 'KFA alkes'; kind = 'kfa-alkes' },
  @{ id = 'ucum'; group = 'Kamus kode'; label = 'Satuan UCUM'; kind = 'ucum' },
  @{ id = 'kemkes-klinis'; group = 'Kamus kode'; label = 'Kode klinis Kemkes'; kind = 'kemkes' },
  @{ id = 'kode-fhir'; group = 'Kamus kode'; label = 'Kode status FHIR'; kind = 'status' },
  @{ id = 'klaim'; group = 'Kamus kode'; label = 'Klaim dan tarif'; kind = 'klaim' },
  @{ id = 'wilayah'; group = 'Kamus kode'; label = 'Wilayah administrasi'; kind = 'wilayah' },
  @{ id = 'snomed-lain'; group = 'Kamus kode'; label = 'SNOMED CT'; kind = 'snomed-lain' }
)

$manifest = New-Object System.Collections.Generic.List[string]
$utf8 = New-Object System.Text.UTF8Encoding $false
foreach ($row in $meta) {
  $id = $row.id
  if (-not $buckets.ContainsKey($id)) { continue }
  $rows = $buckets[$id]
  $parts = New-Object System.Collections.Generic.List[string]
  $size = 25000
  $part = 1
  for ($i = 0; $i -lt $rows.Count; $i += $size) {
    $take = [Math]::Min($size, $rows.Count - $i)
    $file = if ($rows.Count -le $size) { "$id.js" } else { "$id-$part.js" }
    $sb = New-Object System.Text.StringBuilder
    [void]$sb.Append("window.CODEBANK=window.CODEBANK||{};window.CODEBANK[")
    [void]$sb.Append((Esc $id))
    [void]$sb.Append("]=(window.CODEBANK[")
    [void]$sb.Append((Esc $id))
    [void]$sb.Append("]||[]).concat([")
    for ($j = 0; $j -lt $take; $j++) {
      if ($j -gt 0) { [void]$sb.Append(',') }
      [void]$sb.Append('[')
      [void]$sb.Append($rows[$i + $j])
      [void]$sb.Append(']')
    }
    [void]$sb.Append(']);')
    [System.IO.File]::WriteAllText((Join-Path $outDir $file), $sb.ToString(), $utf8)
    $parts.Add($file)
    $part++
  }
  $partJson = ($parts | ForEach-Object { Esc $_ }) -join ','
  $manifest.Add(('{"id":' + (Esc $id) + ',"group":' + (Esc $row.group) + ',"label":' + (Esc $row.label) + ',"kind":' + (Esc $row.kind) + ',"count":' + $rows.Count + ',"files":[' + $partJson + ']}'))
  Write-Output ("WROTE $id $($rows.Count)")
}

$manifestText = "window.CODE_MANIFEST=[" + ($manifest -join ',') + "];"
[System.IO.File]::WriteAllText((Join-Path $outDir 'manifest.js'), $manifestText, $utf8)
Write-Output "MANIFEST OK"

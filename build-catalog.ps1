$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$postmanPath = Join-Path $root '..\Postman\Postman Pelayanan\01. Pelayanan - Rawat Jalan - update 29082026.postman_collection.json'
$fhirPath = Join-Path $root '..\Output Need Review\399_S25.7_Injury_of_multiple_blood\399_S25.7_Injury_of_multiple_blood_fhir_resources.json'
$variantDir = Join-Path $root '..\Repository Mapping Variabel RME'

$items = New-Object System.Collections.ArrayList
$usedIds = @{}

function Clean-Name([string]$n) {
  if ([string]::IsNullOrWhiteSpace($n)) { return 'Tanpa nama' }
  $n = $n.Trim()
  $n = [regex]::Replace($n, '^\d+\.\s*', '')
  $n = [regex]::Replace($n, '\s*-\s*Create\s*$', '')
  $n = [regex]::Replace($n, '^(Condition|Observation|Procedure|ServiceRequest|FamilyMemberHistory|ClinicalImpression|Goal|CarePlan|Composition|Device|NutritionOrder|RiskAssessment|Encounter|AllergyIntolerance|MedicationRequest|MedicationStatement|MedicationDispense|DeviceRequest|DeviceUseStatement|DeviceDispense|SupplyRequest|SupplyDelivery|DiagnosticReport|Specimen|ImagingStudy)\s*-\s*', '')
  $n = [regex]::Replace($n, '\s+', ' ').Trim()
  return $n
}

function Short-Name([string]$n) {
  $n = Clean-Name $n
  if ($n -match '\(([^)]+)\)\s*$') { return $Matches[1].Trim() }
  return $n
}

function Slug([string]$s) {
  $t = $s.ToLowerInvariant()
  $t = [regex]::Replace($t, '[^a-z0-9]+', '-').Trim('-')
  if (-not $t) { $t = 'item' }
  return $t
}

function Resource-Type([string]$raw) {
  $m = [regex]::Match($raw, '"resourceType"\s*:\s*"([^"]+)"')
  if ($m.Success) { return $m.Groups[1].Value }
  return 'Resource'
}

function Add-Item {
  param($Category, $Kind, $Name, $Source, $Path, $Summary, $Bodies)
  $name = [string]$Name
  if ([string]::IsNullOrWhiteSpace($name)) { return }
  $list = New-Object System.Collections.ArrayList
  foreach ($b in @($Bodies)) {
    if ($null -eq $b) { continue }
    $raw = [string]$b.Body
    if ([string]::IsNullOrWhiteSpace($raw)) { continue }
    $trim = $raw.Trim()
    if (-not $trim.StartsWith('{')) { continue }
    try { $null = $trim | ConvertFrom-Json -ErrorAction Stop } catch { continue }
    $entry = @{}
    $entry['name'] = [string]$b.Name
    $entry['resourceType'] = Resource-Type $trim
    $entry['body'] = $trim
    [void]$list.Add($entry)
  }
  if ($list.Count -eq 0) { return }
  $idBase = Slug ($Category + '-' + $name)
  $id = $idBase
  $n = 2
  while ($usedIds.ContainsKey($id)) { $id = "$idBase-$n"; $n++ }
  $usedIds[$id] = $true
  $item = @{}
  $item['id'] = $id
  $item['category'] = [string]$Category
  $item['group'] = Group-Of ([string]$Category) ([string]$Name)
  $item['kind'] = [string]$Kind
  $item['name'] = $name
  $item['source'] = [string]$Source
  $item['path'] = [string]$Path
  $item['summary'] = [string]$Summary
  $item['resources'] = $list
  [void]$script:items.Add($item)
}

function Request-Body($node) {
  if (-not $node.request) { return $null }
  if (-not $node.request.body) { return $null }
  $method = [string]$node.request.method
  if ($method -ne 'POST' -and $method -ne 'PUT' -and $method -ne 'PATCH') { return $null }
  $raw = [string]$node.request.body.raw
  if ([string]::IsNullOrWhiteSpace($raw)) { return $null }
  return @{ Name = (Clean-Name $node.name); Body = $raw.Trim() }
}

function Collect-Bodies($node) {
  $list = New-Object System.Collections.ArrayList
  foreach ($it in @($node.item)) {
    $b = Request-Body $it
    if ($b) { [void]$list.Add($b) }
    if ($it.item) {
      foreach ($c in @(Collect-Bodies $it)) { [void]$list.Add($c) }
    }
  }
  return $list
}

function Summary-For($category, $bodies) {
  $types = New-Object System.Collections.Generic.List[string]
  $obs = 0
  foreach ($b in @($bodies)) {
    $t = Resource-Type ([string]$b.Body)
    if (-not $types.Contains($t)) { [void]$types.Add($t) }
    if ($t -eq 'Observation') { $obs++ }
  }
  $joined = ($types -join ', ')
  if ($category -eq 'Laboratorium' -and $obs -gt 1) {
    return "Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: $joined."
  }
  if ($category -eq 'Laboratorium' -and $obs -eq 1) {
    return "Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai kode yang sama. Resource: $joined."
  }
  return "Satu pemeriksaan utuh. Resource: $joined."
}

function Group-Of([string]$category, [string]$name) {
  switch ($category) {
    'Kunjungan' { return 'Kunjungan' }
    'Anamnesis' { return 'Anamnesis' }
    'Pemeriksaan fisik' { return 'Pemeriksaan fisik' }
    'Pemeriksaan fungsional' { return 'Pemeriksaan fisik' }
    'Laboratorium' { return 'Laboratorium' }
    'Radiologi' { return 'Radiologi' }
    'Pemeriksaan penunjang' { return 'Pemeriksaan penunjang' }
    'Skrining' { return 'Skrining' }
    'Diagnosis' { return 'Diagnosis' }
    'Penilaian klinis' { return 'Diagnosis' }
    'Perjalanan penyakit' { return 'Diagnosis' }
    'Tindakan' { return 'Tindakan' }
    'Alat kesehatan' { return 'Alat kesehatan' }
    'Rencana perawatan' { return 'Rencana perawatan' }
    'Rencana tindak lanjut' { return 'Rencana perawatan' }
    'Kondisi pulang' { return 'Resume dan rujukan' }
    'Resume medis' { return 'Resume dan rujukan' }
    'Rujukan' { return 'Resume dan rujukan' }
    'Tatalaksana' {
      if ($name -match 'Diet') { return 'Diet dan gizi' }
      if ($name -match 'Edukasi') { return 'Tindakan' }
      return 'Obat'
    }
    'Varian umum' {
      if ($name -match 'Keluhan|Riwayat penyakit') { return 'Anamnesis' }
      if ($name -match 'Diagnosis|Alasan') { return 'Diagnosis' }
      return 'Tindakan'
    }
    default { return 'Lainnya' }
  }
}

function Category-Of([string]$top) {
  switch -Regex ($top) {
    '^02\.|^20\.' { return 'Kunjungan' }
    '^03\.' { return 'Anamnesis' }
    '^04\.' { return 'Pemeriksaan fisik' }
    '^05\.' { return 'Pemeriksaan fungsional' }
    '^06\.' { return 'Perjalanan penyakit' }
    '^07\.|^08\.|^09\.' { return 'Rencana perawatan' }
    '^11\.|^13\.|^17\.' { return 'Penilaian klinis' }
    '^12\.' { return 'Diagnosis' }
    '^10\.' { return 'Pemeriksaan penunjang' }
    '^14\.' { return 'Tindakan' }
    '^15\.' { return 'Tatalaksana' }
    '^16\.' { return 'Alat kesehatan' }
    '^18\.' { return 'Rencana tindak lanjut' }
    '^19\.' { return 'Kondisi pulang' }
    '^21\.' { return 'Resume medis' }
    'Variasi RTL' { return 'Rujukan' }
    default { return '' }
  }
}

function Emit-Node($node, $category, $kind, $path, [switch]$Merge) {
  if ($Merge) {
    $bodies = @(Collect-Bodies $node)
    Add-Item -Category $category -Kind $kind -Name 'X-Ray dada' -Source 'Postman Pelayanan Rawat Jalan' -Path $path -Summary (Summary-For $category $bodies) -Bodies $bodies
    return
  }
  $folders = @($node.item | Where-Object { $_.item })
  $direct = New-Object System.Collections.ArrayList
  foreach ($it in @($node.item)) {
    $b = Request-Body $it
    if ($b) { [void]$direct.Add($b) }
  }
  if ($folders.Count -eq 0) {
    $nm = Short-Name $node.name
    if ($node.name -eq 'Paket Pemeriksaan') { $nm = 'Elektrolit' }
    Add-Item -Category $category -Kind $kind -Name $nm -Source 'Postman Pelayanan Rawat Jalan' -Path $path -Summary (Summary-For $category $direct) -Bodies $direct
    return
  }
  if ($direct.Count -gt 0) {
    $nm = Short-Name $node.name
    Add-Item -Category $category -Kind $kind -Name $nm -Source 'Postman Pelayanan Rawat Jalan' -Path $path -Summary (Summary-For $category $direct) -Bodies $direct
  }
  foreach ($f in $folders) {
    $cat = $category
    $k = $kind
    $merge = $false
    if ($f.name -eq 'Laboratorium') { $cat = 'Laboratorium' }
    if ($f.name -eq 'Radiologi') { $cat = 'Radiologi'; $merge = $true }
    if ($f.name -eq 'Panel Tunggal') { $k = 'Panel tunggal' }
    if ($f.name -eq 'Paket Pemeriksaan') { $k = 'Paket pemeriksaan' }
    Emit-Node $f $cat $k ($path + ' / ' + $f.name) -Merge:$merge
  }
}

$skip = @(
  'O-Auth2',
  '00. Membuat Struktur Organisasi dan Lokasi',
  '01. Mencari Data Pasien dan Nakes',
  'Bundle Rawat Jalan'
)

$doc = Get-Content -LiteralPath (Resolve-Path $postmanPath) -Raw -Encoding UTF8 | ConvertFrom-Json
foreach ($top in @($doc.item)) {
  if ($skip -contains $top.name) { continue }
  $cat = Category-Of $top.name
  if (-not $cat) { continue }
  Emit-Node $top $cat '' $top.name
}

function Split-JsonArray([string]$json) {
  $results = New-Object System.Collections.ArrayList
  $n = $json.Length
  $i = 0
  while ($i -lt $n -and $json[$i] -ne '[') { $i++ }
  $i++
  $depth = 0
  $start = -1
  $inStr = $false
  $esc = $false
  for (; $i -lt $n; $i++) {
    $c = $json[$i]
    if ($inStr) {
      if ($esc) { $esc = $false; continue }
      if ($c -eq '\') { $esc = $true; continue }
      if ($c -eq '"') { $inStr = $false }
      continue
    }
    if ($c -eq '"') { $inStr = $true; continue }
    if ($c -eq '{') {
      if ($depth -eq 0) { $start = $i }
      $depth++
    } elseif ($c -eq '}') {
      $depth--
      if ($depth -eq 0 -and $start -ge 0) {
        [void]$results.Add($json.Substring($start, $i - $start + 1))
        $start = -1
      }
    }
  }
  return $results
}

function First-Code([string]$raw) {
  $m = [regex]::Match($raw, '"system"\s*:\s*"http://loinc.org"\s*,\s*"code"\s*:\s*"([^"]+)"\s*,\s*"display"\s*:\s*"([^"]+)"')
  if ($m.Success) { return @{ Code = $m.Groups[1].Value; Display = $m.Groups[2].Value } }
  return $null
}

$fhirRaw = Get-Content -LiteralPath (Resolve-Path $fhirPath) -Raw -Encoding UTF8
$slices = @(Split-JsonArray $fhirRaw)
$groups = @{}
foreach ($slice in $slices) {
  if ($slice -notmatch '"resourceType"\s*:\s*"ServiceRequest"') { continue }
  $ident = [regex]::Match($slice, '"value"\s*:\s*"[^"]*(?:SR|RAD)-([A-Za-z0-9]+)"')
  if (-not $ident.Success) { continue }
  $key = 'ServiceRequest_' + $ident.Groups[1].Value
  $groups[$key] = New-Object System.Collections.ArrayList
}

foreach ($slice in $slices) {
  $clean = [regex]::Replace($slice, '"conclusion"\s*:\s*"(?:\\.|[^"\\])*"', '"conclusion": "Hasil sesuai nilai pada Observation."')
  $clean = [regex]::Replace($clean, '"text"\s*:\s*"(?:\\.|[^"\\])*sesuai temuan klinis(?:\\.|[^"\\])*"', '"text": "Catatan contoh."')
  foreach ($key in @($groups.Keys)) {
    $suffix = $key.Substring('ServiceRequest_'.Length)
    $isOrder = $clean -match '"resourceType"\s*:\s*"ServiceRequest"' -and ($clean.Contains("SR-$suffix") -or $clean.Contains("RAD-$suffix"))
    if ($clean.Contains($key) -or $isOrder) {
      $type = Resource-Type $clean
      $nm = $type
      $code = First-Code $clean
      if ($code) { $nm = $type + ' ' + $code.Display }
      [void]$groups[$key].Add(@{ Name = $nm; Body = $clean.Trim() })
    }
  }
}

$groupNames = @{
  'ServiceRequest_CBC' = 'Darah lengkap'
  'ServiceRequest_RENAL' = 'Fungsi ginjal'
  'ServiceRequest_COAG' = 'PT dan aPTT'
  'ServiceRequest_GOLDA' = 'Golongan darah ABO dan Rhesus'
  'ServiceRequest_CXR' = 'X-Ray dada 2 proyeksi'
}
foreach ($key in $groups.Keys) {
  $nm = $groupNames[$key]
  if (-not $nm) { $nm = $key }
  $cat = 'Laboratorium'
  $kind = 'Paket pemeriksaan'
  if ($key -eq 'ServiceRequest_CXR') { $cat = 'Radiologi'; $kind = 'Pemeriksaan imaging' }
  $bodies = @($groups[$key])
  Add-Item -Category $cat -Kind $kind -Name $nm -Source 'Pola generator RME' -Path 'fhir_resources contoh S25.7 / ' + $key -Summary (Summary-For $cat $bodies) -Bodies $bodies
}

$variantNames = @{
  '01-keluhan-utama.json' = 'Keluhan utama'
  '02-keluhan-penyerta.json' = 'Keluhan penyerta'
  '03-diagnosis-kunjungan.json' = 'Diagnosis kunjungan'
  '04-riwayat-penyakit.json' = 'Riwayat penyakit'
  '05-tindakan-kunjungan.json' = 'Tindakan kunjungan'
  '06-riwayat-tindakan.json' = 'Riwayat tindakan'
  '07-alasan-permintaan-icd10.json' = 'Alasan permintaan'
}
Get-ChildItem -LiteralPath (Resolve-Path $variantDir) -Filter '*.json' | Sort-Object Name | ForEach-Object {
  $nm = $variantNames[$_.Name]
  if (-not $nm) { $nm = $_.BaseName }
  $raw = Get-Content -LiteralPath $_.FullName -Raw -Encoding UTF8
  Add-Item -Category 'Varian umum' -Kind 'Template generator' -Name $nm -Source 'Repository Mapping Variabel RME' -Path $_.Name -Summary 'Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.' -Bodies @(@{ Name = $nm; Body = $raw.Trim() })
}

function Add-Hand {
  param($Category, $Kind, $Name, $Summary, [string[]]$Parts)
  $bodies = New-Object System.Collections.ArrayList
  foreach ($p in $Parts) {
    $type = Resource-Type $p
    [void]$bodies.Add(@{ Name = $type; Body = $p.Trim() })
  }
  Add-Item -Category $Category -Kind $Kind -Name $Name -Source 'Mapping yang sudah dibahas' -Path 'Diskusi mapping pemeriksaan' -Summary $Summary -Bodies $bodies
}

$hbSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "completed",
  "intent": "original-order",
  "priority": "routine",
  "category": [{
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "108252007",
      "display": "Laboratory procedure"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "718-7",
      "display": "Hemoglobin [Mass/volume] in Blood"
    }],
    "text": "Hemoglobin"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "occurrenceDateTime": "{{tanggal_permintaan}}",
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" },
  "reasonCode": [{ "text": "{{indikasi}}" }]
}
'@
$hbSp = @'
{
  "resourceType": "Specimen",
  "status": "available",
  "type": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "122555007",
      "display": "Venous blood specimen"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "request": [{ "reference": "ServiceRequest/{{ServiceRequest_Hb}}" }],
  "receivedTime": "{{tanggal_terima_spesimen}}"
}
'@
$hbObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_Hb}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "laboratory",
      "display": "Laboratory"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "718-7",
      "display": "Hemoglobin [Mass/volume] in Blood"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "effectiveDateTime": "{{tanggal_hasil}}",
  "valueQuantity": {
    "value": 9.8,
    "unit": "g/dL",
    "system": "http://unitsofmeasure.org",
    "code": "g/dL"
  },
  "interpretation": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
      "code": "L",
      "display": "Low"
    }]
  }],
  "referenceRange": [{
    "low": { "value": 12.0, "unit": "g/dL", "system": "http://unitsofmeasure.org", "code": "g/dL" },
    "high": { "value": 16.0, "unit": "g/dL", "system": "http://unitsofmeasure.org", "code": "g/dL" },
    "text": "Normal"
  }],
  "specimen": { "reference": "Specimen/{{Specimen_Hb}}" }
}
'@
$hbDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_Hb}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "HM",
      "display": "Hematology"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "718-7",
      "display": "Hemoglobin [Mass/volume] in Blood"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "effectiveDateTime": "{{tanggal_hasil}}",
  "issued": "{{tanggal_laporan}}",
  "performer": [{ "reference": "Practitioner/{{Practitioner_id}}" }],
  "result": [{ "reference": "Observation/{{Observation_Hb}}" }],
  "conclusion": "Hemoglobin 9,8 g/dL."
}
'@
Add-Hand -Category 'Laboratorium' -Kind 'Panel tunggal' -Name 'Hemoglobin' -Summary 'Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai LOINC yang sama. Angka hasil adalah contoh. KPTL tarif hemoglobin tunggal tidak dikunci di sini.' -Parts @($hbSr, $hbSp, $hbObs, $hbDr)

$eegSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "active",
  "intent": "original-order",
  "category": [{
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  }],
  "code": {
    "coding": [
      { "system": "http://snomed.info/sct", "code": "54550000", "display": "Electroencephalography" },
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "89.14", "display": "Electroencephalogram" },
      { "system": "http://terminology.kemkes.go.id/CodeSystem/kptl", "code": "10922", "display": "EEG rutin" }
    ],
    "text": "EEG rutin"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "occurrenceDateTime": "{{tanggal_permintaan}}",
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" },
  "reasonCode": [{ "text": "{{indikasi}}" }]
}
'@
$eegPr = @'
{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  },
  "code": {
    "coding": [
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "89.14", "display": "Electroencephalogram" },
      { "system": "http://snomed.info/sct", "code": "54550000", "display": "Electroencephalography" }
    ]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_EEG}}" }],
  "performedPeriod": { "start": "{{mulai}}", "end": "{{selesai}}" },
  "performer": [{ "actor": { "reference": "Practitioner/{{Practitioner_id}}" } }]
}
'@
$eegObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_EEG}}" }],
  "partOf": [{ "reference": "Procedure/{{Procedure_EEG}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "procedure",
      "display": "Procedure"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "11523-8",
      "display": "EEG study"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "effectiveDateTime": "{{tanggal_hasil}}",
  "valueString": "{{temuan EEG}}"
}
'@
$eegDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_EEG}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "EN",
      "display": "Electroneuro"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "11523-8",
      "display": "EEG study"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "performer": [{ "reference": "Practitioner/{{Practitioner_id}}" }],
  "result": [{ "reference": "Observation/{{Observation_EEG}}" }],
  "conclusion": "{{kesimpulan EEG}}",
  "note": [{ "text": "{{saran}}" }]
}
'@
Add-Hand -Category 'Pemeriksaan penunjang' -Kind 'Diagnostik' -Name 'EEG' -Summary 'Bukan laboratorium dan bukan radiologi. Permintaan memakai ICD-9-CM, SNOMED, dan KPTL. Temuan di Observation. Kesimpulan dan saran di DiagnosticReport.' -Parts @($eegSr, $eegPr, $eegObs, $eegDr)

$tcdSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "active",
  "intent": "original-order",
  "category": [{
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  }],
  "code": {
    "coding": [
      { "system": "http://snomed.info/sct", "code": "431648005", "display": "Transcranial doppler ultrasonography (US)" },
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "88.71", "display": "Diagnostic ultrasound of head and neck" },
      { "system": "http://terminology.kemkes.go.id/CodeSystem/kptl", "code": "31526", "display": "USG Doppler Transcranial" }
    ],
    "text": "Transcranial Doppler"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" },
  "reasonCode": [{ "text": "{{klinis}}" }]
}
'@
$tcdPr = @'
{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  },
  "code": {
    "coding": [
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "88.71", "display": "Diagnostic ultrasound of head and neck" },
      { "system": "http://snomed.info/sct", "code": "431648005", "display": "Transcranial doppler ultrasonography (US)" }
    ]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_TCD}}" }],
  "performedPeriod": { "start": "{{mulai}}", "end": "{{selesai}}" },
  "performer": [{ "actor": { "reference": "Practitioner/{{Practitioner_id}}" } }]
}
'@
$tcdObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_TCD}}" }],
  "partOf": [{ "reference": "Procedure/{{Procedure_TCD}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "imaging",
      "display": "Imaging"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "252068008",
      "display": "Pulsatility index, arterial velocity waveform"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "valueQuantity": {
    "value": 0.9,
    "unit": "{ratio}",
    "system": "http://unitsofmeasure.org",
    "code": "{ratio}"
  }
}
'@
$tcdTemuan = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_TCD}}" }],
  "partOf": [{ "reference": "Procedure/{{Procedure_TCD}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "imaging",
      "display": "Imaging"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "431648005",
      "display": "Transcranial doppler ultrasonography (US)"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "valueString": "{{temuan}}"
}
'@
$tcdDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_TCD}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "RUS",
      "display": "Radiology ultrasound"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "431648005",
      "display": "Transcranial doppler ultrasonography (US)"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "result": [
    { "reference": "Observation/{{Observation_TCD_PI}}" },
    { "reference": "Observation/{{Observation_TCD_Temuan}}" }
  ],
  "conclusion": "{{kesan}}",
  "note": [{ "text": "{{usul}}" }]
}
'@
Add-Hand -Category 'Radiologi' -Kind 'Ultrasonografi' -Name 'Transcranial Doppler' -Summary 'Klinis di reasonCode. Pulsatility index di Observation angka. Temuan naratif di Observation lain. Kesan di conclusion, usul di note.' -Parts @($tcdSr, $tcdPr, $tcdObs, $tcdTemuan, $tcdDr)

$usgSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "active",
  "intent": "original-order",
  "category": [{
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  }],
  "code": {
    "coding": [
      { "system": "http://loinc.org", "code": "24869-0", "display": "US Pelvis" },
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "88.79", "display": "Other diagnostic ultrasound" },
      { "system": "http://terminology.kemkes.go.id/CodeSystem/kptl", "code": "15067.SU005", "display": "USG Obsgyn, Ginekologi Spesialistik" }
    ],
    "text": "USG ginekologi"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" },
  "reasonCode": [{ "text": "{{klinis}}" }]
}
'@
$usgPr = @'
{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  },
  "code": {
    "coding": [
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "88.79", "display": "Other diagnostic ultrasound" },
      { "system": "http://snomed.info/sct", "code": "24848001", "display": "US pelvic scan" }
    ]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_USG}}" }],
  "performedPeriod": { "start": "{{mulai}}", "end": "{{selesai}}" },
  "performer": [{ "actor": { "reference": "Practitioner/{{Practitioner_id}}" } }]
}
'@
$usgObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_USG}}" }],
  "partOf": [{ "reference": "Procedure/{{Procedure_USG}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "imaging",
      "display": "Imaging"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "24869-0",
      "display": "US Pelvis"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "valueString": "{{hasil pemeriksaan}}"
}
'@
$usgDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_USG}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "RUS",
      "display": "Radiology ultrasound"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://loinc.org",
      "code": "24869-0",
      "display": "US Pelvis"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "result": [{ "reference": "Observation/{{Observation_USG}}" }],
  "conclusion": "{{kesan}}",
  "note": [{ "text": "{{usulan}}" }]
}
'@
Add-Hand -Category 'Radiologi' -Kind 'Ultrasonografi' -Name 'USG ginekologi' -Summary 'Hasil pemeriksaan di Observation.valueString. Kesan di DiagnosticReport.conclusion. Usulan di note.' -Parts @($usgSr, $usgPr, $usgObs, $usgDr)

$mcSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "completed",
  "intent": "original-order",
  "category": [{
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  }],
  "code": {
    "coding": [
      { "system": "http://snomed.info/sct", "code": "446605003", "display": "Modified checklist for autism in toddlers" },
      { "system": "http://terminology.kemkes.go.id/CodeSystem/kptl", "code": "14986", "display": "Uji gangguan perilaku autisme MCHATR/F" }
    ],
    "text": "M-CHAT"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" }
}
'@
$mcPr = @'
{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  },
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "446605003",
      "display": "Modified checklist for autism in toddlers"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_MCHAT}}" }],
  "performedDateTime": "{{tanggal_pemeriksaan}}",
  "performer": [{ "actor": { "reference": "Practitioner/{{Practitioner_id}}" } }]
}
'@
$mcObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_MCHAT}}" }],
  "partOf": [{ "reference": "Procedure/{{Procedure_MCHAT}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "survey",
      "display": "Survey"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "446664001",
      "display": "Modified checklist for autism in toddlers score"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "valueInteger": 2,
  "note": [{ "text": "{{subjektif pengisi}}" }]
}
'@
$mcDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_MCHAT}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "OTH",
      "display": "Other"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "446605003",
      "display": "Modified checklist for autism in toddlers"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "result": [{ "reference": "Observation/{{Observation_MCHAT}}" }],
  "conclusion": "{{interpretasi}}",
  "note": [{ "text": "{{anjuran}}" }]
}
'@
Add-Hand -Category 'Skrining' -Kind 'Kuesioner' -Name 'M-CHAT' -Summary 'Skor di Observation. Interpretasi di conclusion. Anjuran di note. SNOMED yang ada adalah M-CHAT, sedangkan KPTL 14986 menyebut MCHATR/F. Tidak ada kode SNOMED khusus M-CHAT-R di terminology.' -Parts @($mcSr, $mcPr, $mcObs, $mcDr)

$rvSr = @'
{
  "resourceType": "ServiceRequest",
  "status": "completed",
  "intent": "original-order",
  "category": [{
    "coding": [{
      "system": "http://terminology.kemkes.go.id",
      "code": "TK000028",
      "display": "Diagnostic procedure"
    }]
  }],
  "code": {
    "coding": [
      { "system": "http://snomed.info/sct", "code": "716204006", "display": "Assessment using Raven's Standard Progressive Matrices" },
      { "system": "http://hl7.org/fhir/sid/icd-9-cm", "code": "94.01", "display": "Administration of intelligence test" },
      { "system": "http://terminology.kemkes.go.id/CodeSystem/kptl", "code": "14674", "display": "Tes Inteligensi (IQ)" }
    ],
    "text": "Raven SPM"
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "requester": { "reference": "Practitioner/{{Practitioner_id}}" }
}
'@
$rvObs = @'
{
  "resourceType": "Observation",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_Raven}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/observation-category",
      "code": "survey",
      "display": "Survey"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "716204006",
      "display": "Assessment using Raven's Standard Progressive Matrices"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "valueInteger": 45,
  "note": [{ "text": "Skor mentah. Persentil dan grade diisi di conclusion laporan." }]
}
'@
$rvDr = @'
{
  "resourceType": "DiagnosticReport",
  "status": "final",
  "basedOn": [{ "reference": "ServiceRequest/{{ServiceRequest_Raven}}" }],
  "category": [{
    "coding": [{
      "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
      "code": "OTH",
      "display": "Other"
    }]
  }],
  "code": {
    "coding": [{
      "system": "http://snomed.info/sct",
      "code": "716204006",
      "display": "Assessment using Raven's Standard Progressive Matrices"
    }]
  },
  "subject": { "reference": "Patient/{{Patient_id}}" },
  "encounter": { "reference": "Encounter/{{Encounter_id}}" },
  "result": [{ "reference": "Observation/{{Observation_Raven}}" }],
  "conclusion": "{{persentil dan interpretasi}}",
  "note": [{ "text": "{{anjuran}}" }]
}
'@
Add-Hand -Category 'Skrining' -Kind 'Psikometri' -Name 'Raven SPM' -Summary 'Skor mentah di Observation.valueInteger. Persentil dan interpretasi di conclusion karena tidak ada value set grade Raven di SATUSEHAT. Kategori laporan OTH.' -Parts @($rvSr, $rvObs, $rvDr)

function Json-String([string]$s) {
  if ($null -eq $s) { return 'null' }
  $sb = New-Object System.Text.StringBuilder
  [void]$sb.Append('"')
  foreach ($ch in $s.ToCharArray()) {
    $code = [int]$ch
    switch ($code) {
      34 { [void]$sb.Append('\"') }
      92 { [void]$sb.Append('\\') }
      8 { [void]$sb.Append('\b') }
      12 { [void]$sb.Append('\f') }
      10 { [void]$sb.Append('\n') }
      13 { [void]$sb.Append('\r') }
      9 { [void]$sb.Append('\t') }
      default {
        if ($code -lt 32) { [void]$sb.Append('\u{0:x4}' -f $code) }
        else { [void]$sb.Append($ch) }
      }
    }
  }
  [void]$sb.Append('"')
  return $sb.ToString()
}

$outSb = New-Object System.Text.StringBuilder
[void]$outSb.Append("window.CATALOG = {`"title`":`"Repository variabel SATUSEHAT`",`"items`":[")
$firstItem = $true
foreach ($item in $items) {
  if (-not $firstItem) { [void]$outSb.Append(',') }
  $firstItem = $false
  [void]$outSb.Append('{')
  [void]$outSb.Append('"id":' + (Json-String $item['id']) + ',')
  [void]$outSb.Append('"group":' + (Json-String $item['group']) + ',')
  [void]$outSb.Append('"category":' + (Json-String $item['category']) + ',')
  [void]$outSb.Append('"kind":' + (Json-String $item['kind']) + ',')
  [void]$outSb.Append('"name":' + (Json-String $item['name']) + ',')
  [void]$outSb.Append('"source":' + (Json-String $item['source']) + ',')
  [void]$outSb.Append('"path":' + (Json-String $item['path']) + ',')
  [void]$outSb.Append('"summary":' + (Json-String $item['summary']) + ',')
  [void]$outSb.Append('"resources":[')
  $firstRes = $true
  foreach ($res in @($item['resources'])) {
    if (-not $firstRes) { [void]$outSb.Append(',') }
    $firstRes = $false
    [void]$outSb.Append('{')
    [void]$outSb.Append('"name":' + (Json-String $res['name']) + ',')
    [void]$outSb.Append('"resourceType":' + (Json-String $res['resourceType']) + ',')
    [void]$outSb.Append('"body":' + $res['body'])
    [void]$outSb.Append('}')
  }
  [void]$outSb.Append(']}')
}
[void]$outSb.Append(']};')
$out = Join-Path $root 'catalog.js'
$utf8 = New-Object System.Text.UTF8Encoding $false
[System.IO.File]::WriteAllText($out, $outSb.ToString(), $utf8)

$counts = $items | Group-Object { $_.category } | Sort-Object Name | ForEach-Object { "$($_.Name)=$($_.Count)" }
Write-Output ("ITEMS " + $items.Count)
Write-Output ($counts -join ' | ')

window.FISIK_GRUP = [
  ["vital", "Tanda vital"],
  ["sadar", "Tingkat kesadaran"],
  ["tubuh", "Head to toe"],
  ["antrop", "Antropometri"]
];
window.FISIK_STATUS = [
  ["final", "Final", "Final"],
  ["preliminary", "Preliminary", "Awal"],
  ["registered", "Registered", "Terdaftar"],
  ["amended", "Amended", "Diubah"],
  ["corrected", "Corrected", "Dikoreksi"],
  ["entered-in-error", "Entered in Error", "Salah input"]
];
window.FISIK_SADAR = [
  ["248234008", "Mentally alert", "Sadar"],
  ["271782001", "Drowsy", "Mengantuk"],
  ["300202002", "Response to voice", "Respon suara"],
  ["450847001", "Response to pain", "Respon nyeri"],
  ["89458003", "Stupor", "Stupor"],
  ["422768004", "Unresponsive", "Tidak berespons"],
  ["371632003", "Coma", "Koma"]
];
window.FISIK_NILAI = {
  "turun-bb": [
    ["OV000388", "Penurunan berat badan ≤5%", "≤ 5%"],
    ["OV000389", "Penurunan berat badan >5 - 10%", "> 5–10%"],
    ["OV000390", "Penurunan berat badan >10 - 20%", "> 10–20%"],
    ["OV000391", "Penurunan berat badan > 20%", "> 20%"]
  ],
  "target-hamil": [
    ["OV000008", "5–9 kg", "5–9 kg"],
    ["OV000009", "7–11.5 kg", "7–11,5 kg"],
    ["OV000010", "11.5–16 kg", "11,5–16 kg"],
    ["OV000011", "12.5–18 kg", "12,5–18 kg"]
  ]
};
window.FISIK_KONTEKS = {
  "pinggang": [["pinggang-laki", "Laki-laki"], ["pinggang-perempuan", "Perempuan"]],
  "lila": [["lila-anak", "Usia 6–59 bulan"], ["lila-hamil", "Ibu hamil"]],
  "imtu": [["gizi-05", "Usia 0–5 tahun"], ["imtu-518", "Usia 5–18 tahun"]]
};
window.FISIK_TAFSIR = {
  "pinggang-laki": [
    ["N", "Normal", "Normal", "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "", "89.9", "cm", "Normal"],
    ["248311001", "Central obesity", "Obesitas sentral", "http://snomed.info/sct", "90", "", "cm", "Central obesity"]
  ],
  "pinggang-perempuan": [
    ["N", "Normal", "Normal", "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "", "79.9", "cm", "Normal"],
    ["248311001", "Central obesity", "Obesitas sentral", "http://snomed.info/sct", "80", "", "cm", "Central obesity"]
  ],
  "lila-anak": [
    ["OI000001", "Gizi Buruk", "Gizi buruk", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "11.4", "cm", "Gizi Buruk"],
    ["248325000", "Undernourished", "Gizi kurang", "http://snomed.info/sct", "11.5", "12.4", "cm", "Gizi Kurang"],
    ["N", "Normal", "Normal", "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "12.5", "", "cm", "Normal"]
  ],
  "lila-hamil": [
    ["OI000018", "Kurang Energi Kronis (KEK)", "KEK", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "22.9", "cm", "Kurang Energi Kronis (KEK)"],
    ["OI000035", "Risiko Kurang Energi Kronis (KEK)", "Risiko KEK", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "23", "23.4", "cm", "Risiko Kurang Energi Kronis (KEK)"],
    ["N", "Normal", "Normal", "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation", "23.5", "", "cm", "Normal"]
  ],
  "imt": [
    ["717933005", "Severe thinness in adulthood", "Sangat kurus", "http://snomed.info/sct", "", "16.9", "kg/m2", "Severe thinness in adulthood"],
    ["248342006", "Underweight", "Kurus", "http://snomed.info/sct", "17", "18.4", "kg/m2", "Underweight"],
    ["43664005", "Normal weight", "Normal", "http://snomed.info/sct", "18.5", "25", "kg/m2", "Normal weight"],
    ["238131007", "Overweight", "Gemuk", "http://snomed.info/sct", "25.1", "27", "kg/m2", "Overweight"],
    ["414915002", "Obese", "Obesitas", "http://snomed.info/sct", "27.1", "", "kg/m2", "Obese"]
  ],
  "imt-hamil": [
    ["248342006", "Underweight", "Kurus", "http://snomed.info/sct", "", "18.4", "kg/m2", "Kurus"],
    ["43664005", "Normal weight", "Normal", "http://snomed.info/sct", "18.5", "24.9", "kg/m2", "Normal"],
    ["238131007", "Overweight", "Gemuk", "http://snomed.info/sct", "25", "29.9", "kg/m2", "Gemuk"],
    ["414915002", "Obese", "Obesitas", "http://snomed.info/sct", "30", "", "kg/m2", "Obesitas"]
  ],
  "bbu": [
    ["OI000007", "Berat Badan Sangat Kurang", "Sangat kurang", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "-3.01", "{Zscore}", "Berat badan sangat kurang"],
    ["248342006", "Underweight", "Kurang", "http://snomed.info/sct", "-3", "-2.01", "{Zscore}", "Underweight"],
    ["43664005", "Normal weight", "Normal", "http://snomed.info/sct", "-2", "1", "{Zscore}", "Normal weight"],
    ["OI000010", "Risiko Berat Badan Lebih", "Risiko lebih", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "1.01", "", "{Zscore}", "Risiko berat badan lebih"]
  ],
  "tbu": [
    ["OI000011", "Sangat Pendek", "Sangat pendek", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "-3.01", "{Zscore}", "Sangat Pendek"],
    ["444000005", "Short stature for age", "Pendek", "http://snomed.info/sct", "-3", "-2.01", "{Zscore}", "Short stature for age"],
    ["17489000", "Body height normal for age", "Normal", "http://snomed.info/sct", "-2", "3", "{Zscore}", "Body height normal for age"],
    ["83077003", "Tall for age", "Tinggi", "http://snomed.info/sct", "3.01", "", "{Zscore}", "Tall for age"]
  ],
  "gizi-05": [
    ["OI000001", "Gizi Buruk", "Gizi buruk", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "-3.01", "{Zscore}", "Gizi Buruk"],
    ["248325000", "Undernourished", "Gizi kurang", "http://snomed.info/sct", "-3", "-2.01", "{Zscore}", "Undernourished"],
    ["248324001", "Well nourished", "Gizi baik", "http://snomed.info/sct", "-2", "1", "{Zscore}", "Well nourished"],
    ["OI000004", "Risiko Gizi Lebih", "Risiko gizi lebih", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "1.01", "2", "{Zscore}", "Risiko Gizi Lebih"],
    ["238131007", "Overweight", "Gizi lebih", "http://snomed.info/sct", "2.01", "3", "{Zscore}", "Overweight"],
    ["414915002", "Obese", "Obesitas", "http://snomed.info/sct", "3.01", "", "{Zscore}", "Obese"]
  ],
  "imtu-518": [
    ["OI000001", "Gizi Buruk", "Gizi buruk", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "", "-3.01", "{Zscore}", "Gizi Buruk"],
    ["248325000", "Undernourished", "Gizi kurang", "http://snomed.info/sct", "-3", "-2.01", "{Zscore}", "Undernourished"],
    ["248324001", "Well nourished", "Gizi baik", "http://snomed.info/sct", "-2", "1", "{Zscore}", "Well nourished"],
    ["238131007", "Overweight", "Gizi lebih", "http://snomed.info/sct", "1.01", "2", "{Zscore}", "Overweight"],
    ["414915002", "Obese", "Obesitas", "http://snomed.info/sct", "2.01", "", "{Zscore}", "Obese"]
  ],
  "lku": [
    ["1148757008", "Microcephaly", "Mikrosefali", "http://snomed.info/sct", "", "-2.01", "{Zscore}", "Microcephaly"],
    ["840673007", "Normal head", "Normosefali", "http://snomed.info/sct", "-2", "2", "{Zscore}", "Normal head"],
    ["1145403003", "Macrocephaly", "Makrosefali", "http://snomed.info/sct", "2.01", "", "{Zscore}", "Macrocephaly"]
  ]
};
window.FISIK_CATALOG = [
  ["vital", "TD Sistolik", "8480-6", "Systolic blood pressure", "qty", "mm[Hg]", "mm[Hg]", "", ""],
  ["vital", "TD Diastolik", "8462-4", "Diastolic blood pressure", "qty", "mm[Hg]", "mm[Hg]", "", ""],
  ["vital", "Suhu Tubuh", "8310-5", "Body temperature", "qty", "Cel", "Cel", "", ""],
  ["vital", "Denyut Jantung", "8867-4", "Heart rate", "qty", "{beats}/min", "{beats}/min", "", ""],
  ["vital", "Pernapasan", "9279-1", "Respiratory rate", "qty", "breaths/min", "/min", "", ""],
  ["sadar", "Tingkat Kesadaran", "67775-7", "Level of responsiveness", "sadar", "", "", "", ""],
  ["tubuh", "Kepala", "10199-8", "Physical findings of Head Narrative", "text", "", "", "", ""],
  ["tubuh", "Mata", "10197-2", "Physical findings of Eye Narrative", "text", "", "", "", ""],
  ["tubuh", "Telinga", "10195-6", "Physical findings of Ear Narrative", "text", "", "", "", ""],
  ["tubuh", "Hidung", "10203-8", "Physical findings of Nose Narrative", "text", "", "", "", ""],
  ["tubuh", "Rambut", "32436-8", "Physical findings of Hair", "text", "", "", "", ""],
  ["tubuh", "Bibir", "32446-7", "Physical findings of Lip", "text", "", "", "", ""],
  ["tubuh", "Gigi Geligi", "85910-8", "Physical findings of Teeth and gum Narrative", "text", "", "", "", ""],
  ["tubuh", "Lidah", "32483-0", "Physical findings of Tongue", "text", "", "", "", ""],
  ["tubuh", "Langit-Langit", "10201-2", "Physical findings of Mouth and Throat and Teeth Narrative", "text", "", "", "72914001", "Palatal structure"],
  ["tubuh", "Leher", "11411-6", "Physical findings of Neck Narrative", "text", "", "", "", ""],
  ["tubuh", "Tenggorokan", "56867-5", "Physical findings of Throat Narrative", "text", "", "", "", ""],
  ["tubuh", "Tonsil", "10201-2", "Physical findings of Mouth and Throat and Teeth Narrative", "text", "", "", "91636008", "Bilateral palatine tonsils"],
  ["tubuh", "Dada", "11391-0", "Physical findings of Chest Narrative", "text", "", "", "", ""],
  ["tubuh", "Payudara", "10193-1", "Physical findings of Breasts Narrative", "text", "", "", "", ""],
  ["tubuh", "Punggung", "10192-3", "Physical findings of Back Narrative", "text", "", "", "", ""],
  ["tubuh", "Perut", "10191-5", "Physical findings of Abdomen Narrative", "text", "", "", "", ""],
  ["tubuh", "Genital", "11400-9", "Physical findings of Genitalia Narrative", "text", "", "", "", ""],
  ["tubuh", "Anus/Dubur", "11388-6", "Physical findings of Buttocks Narrative", "text", "", "", "53505006", "Anal structure"],
  ["tubuh", "Lengan Atas", "11386-0", "Physical findings of Upper Arm Narrative", "text", "", "", "", ""],
  ["tubuh", "Lengan Bawah", "11398-5", "Physical findings of Forearm Narrative", "text", "", "", "", ""],
  ["tubuh", "Jari Tangan", "11404-1", "Physical findings of Hand Narrative", "text", "", "", "7569003", "Finger structure"],
  ["tubuh", "Kuku Tangan", "32456-6", "Physical findings of Nail", "text", "", "", "770812000", "Entire nail unit of finger"],
  ["tubuh", "Persendian Tangan", "11415-7", "Physical findings of Wrist Narrative", "text", "", "", "", ""],
  ["tubuh", "Tungkai Atas", "11414-0", "Physical findings of Thigh Narrative", "text", "", "", "", ""],
  ["tubuh", "Tungkai Bawah", "11389-4", "Physical findings of Calf Narrative", "text", "", "", "", ""],
  ["tubuh", "Jari Kaki", "11397-7", "Physical findings of Foot Narrative", "text", "", "", "29707007", "Toe structure"],
  ["tubuh", "Kuku Kaki", "32456-6", "Physical findings of Nail", "text", "", "", "770805009", "Structure of nail unit of toe"],
  ["tubuh", "Persendian Kaki", "11385-2", "Physical findings of Ankle Narrative", "text", "", "", "26552008", "Foot joint structure"],
  ["antrop", "Berat Badan", "29463-7", "Body weight", "qty", "kg", "kg", "", "", "http://loinc.org", "vital-signs", "satuan-bb", ""],
  ["antrop", "Kenaikan Berat Badan Adekuat", "OC000012", "Kenaikan Berat Badan Adekuat", "bool", "", "", "", "", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "exam", "bool", ""],
  ["antrop", "Persentase Penurunan Berat Badan", "248349002", "Percentage weight loss", "pilih", "", "", "", "", "http://snomed.info/sct", "exam", "turun-bb", ""],
  ["antrop", "Tinggi Badan", "8302-2", "Body height", "qty", "cm", "cm", "", ""],
  ["antrop", "Panjang Badan", "8306-3", "Body height --lying", "qty", "cm", "cm", "", "", "http://loinc.org", "vital-signs", "", ""],
  ["antrop", "Tinggi Badan Berdiri", "8308-9", "Body height --standing", "qty", "cm", "cm", "", "", "http://loinc.org", "vital-signs", "", ""],
  ["antrop", "Lingkar Kepala", "9843-4", "Head Occipital-frontal circumference", "qty", "cm", "cm", "", "", "http://loinc.org", "vital-signs", "", ""],
  ["antrop", "Lingkar Pinggang", "276361009", "Waist circumference", "qty", "cm", "cm", "", "", "http://snomed.info/sct", "exam", "", "pinggang"],
  ["antrop", "Lingkar Perut", "396552003", "Abdominal circumference", "qty", "cm", "cm", "", "", "http://snomed.info/sct", "exam", "", ""],
  ["antrop", "Lingkar Lengan Atas", "284473002", "Mid upper arm circumference", "qty", "cm", "cm", "", "", "http://snomed.info/sct", "exam", "", "lila"],
  ["antrop", "Luas Permukaan Tubuh untuk Anak-anak", "8277-6", "Body surface area", "qty", "m2", "m2", "", ""],
  ["antrop", "Berat Badan Lahir", "8339-4", "Birth weight Measured", "qty", "g", "g", "", "", "http://loinc.org", "", "asal-lahir", ""],
  ["antrop", "Panjang Badan Lahir", "89269-5", "Body height Measured --at birth", "qty", "cm", "cm", "", "", "http://loinc.org", "", "asal-lahir", ""],
  ["antrop", "IMT Sebelum Hamil", "OC000010", "Indeks Massa Tubuh Sebelum Hamil", "qty", "kg/m2", "kg/m2", "", "", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "exam", "", "imt-hamil"],
  ["antrop", "Target Kenaikan Berat Badan Saat Hamil", "OC000011", "Target Kenaikan Berat Badan Saat Hamil", "pilih", "", "", "", "", "http://terminology.kemkes.go.id/CodeSystem/clinical-term", "exam", "target-hamil", ""],
  ["antrop", "IMT", "39156-5", "Body mass index (BMI) [Ratio]", "qty", "kg/m2", "kg/m2", "", "", "http://loinc.org", "exam", "", "imt"],
  ["antrop", "BB/U", "1153593003", "Weight for age z-score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "bbu"],
  ["antrop", "PB/U", "1153590000", "Length for age z score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "tbu"],
  ["antrop", "TB/U", "1153604005", "Body height for age z-score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "tbu"],
  ["antrop", "BB/PB", "1153598007", "Weight for length z score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "gizi-05"],
  ["antrop", "BB/TB", "1153600001", "Weight for height z-score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "gizi-05"],
  ["antrop", "IMT/U", "1153596006", "Body mass index for age z-score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "imtu"],
  ["antrop", "LK/U", "1153594009", "Head circumference for age z-score", "qty", "{Zscore}", "{Zscore}", "", "", "http://snomed.info/sct", "exam", "", "lku"]
];

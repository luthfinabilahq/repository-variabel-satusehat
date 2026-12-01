# Repository variabel SATUSEHAT

Halaman lokal untuk mencari variabel dan kode yang sudah ada, lalu melihat bentuk FHIR-nya. Generator mapping dari panduan diagnosis tidak diubah oleh folder ini.

Buka `index.html`.

Kelompok di sisi kiri mengikuti pelayanan: kunjungan, anamnesis, pemeriksaan fisik, laboratorium, radiologi, penunjang, skrining, diagnosis, tindakan, obat, alat kesehatan, diet, rencana perawatan, serta resume dan rujukan. Di dalam kelompok laboratorium dan radiologi, kode dipecah mengikuti lampiran: patologi klinik, mikrobiologi, parasitologi, patologi anatomi, radiologi, dan kedokteran nuklir.

Sumber kode adalah `Teminology Code xlsx/terminology.tsv` dan berkas lampiran di folder yang sama. Bentuk resource mengikuti Postman Pelayanan dan playbook. Angka hasil pada JSON adalah contoh..

Pencarian menerima bahasa Indonesia. `id-padanan.js` menyimpan nama pemeriksaan, display Indonesia alergi, dan keterangan keluhan dari lampiran. `id-glosarium.js` memadankan istilah klinis yang sering dipakai, misalnya gula darah, hipertensi, atau nyeri dada, ke istilah Inggris di terminologi. Display di dalam JSON tidak diganti.

`build-catalog.ps1` menyusun contoh FHIR. `build-codes.ps1` menyusun indeks kode. `build-padanan.ps1` menyusun padanan Indonesia. Ketiganya hanya menulis ke folder ini.

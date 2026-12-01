window.CATALOG = {"title":"Repository variabel SATUSEHAT","items":[{"id":"kunjungan-pembuatan-kunjungan-baru","group":"Kunjungan","category":"Kunjungan","kind":"","name":"Pembuatan Kunjungan Baru","source":"Postman Pelayanan Rawat Jalan","path":"02. Pendaftaran Kunjungan Rawat Jalan / Pembuatan Kunjungan Baru","summary":"Satu pemeriksaan utuh. Resource: Encounter.","resources":[{"name":"Kunjungan Baru","resourceType":"Encounter","body":{
    "resourceType": "Encounter",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/encounter/{{Org_id}}",
            "value": "{{Registration_ID}}"
        }
    ],
    "status": "arrived",
    "class": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        "code": "AMB",
        "display": "ambulatory"
    },
    "serviceType": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "419192003",
                "display": "Internal medicine"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "participant": [
        {
            "type": [
                {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                            "code": "ATND",
                            "display": "attender"
                        }
                    ]
                }
            ],
            "individual": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "period": {
        "start": "2023-06-04T05:24:47+00:00"
    },
    "location": [
        {
            "location": {
                "reference": "Location/{{Location_Poli}}",
                "display": "{{Location_Poli_Name}}"
            },
            "period": {
                "start": "2023-06-04T05:24:47+00:00"
            },
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/ServiceClass",
                    "extension": [
                        {
                            "url": "value",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationServiceClass-Outpatient",
                                        "code": "reguler",
                                        "display": "Kelas Reguler"
                                    }
                                ]
                            }
                        },
                        {
                            "url": "upgradeClassIndicator",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationUpgradeClass",
                                        "code": "kelas-tetap",
                                        "display": "Kelas Tetap Perawatan"
                                    }
                                ]
                            }
                        }
                    ]
                }
            ]
        }
    ],
    "statusHistory": [
        {
            "status": "arrived",
            "period": {
                "start": "2023-06-04T05:24:47+00:00"
            }
        }
    ],
    "serviceProvider": {
        "reference": "Organization/{{Org_id}}"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToFacility",
            "valueCode": "returning"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToSpecialty",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToEpisode",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/HealthcareService",
            "valueReference": {
                "reference": "HealthcareService/{{HealthcareService_id}}"
            }
        }
    ]
}}]},{"id":"kunjungan-masuk-ke-ruang-pemeriksaan","group":"Kunjungan","category":"Kunjungan","kind":"","name":"Masuk ke Ruang Pemeriksaan","source":"Postman Pelayanan Rawat Jalan","path":"02. Pendaftaran Kunjungan Rawat Jalan / Masuk ke Ruang Pemeriksaan","summary":"Satu pemeriksaan utuh. Resource: Encounter.","resources":[{"name":"Masuk Ruang","resourceType":"Encounter","body":{
    "resourceType": "Encounter",
    "id": "{{Encounter_id}}",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/encounter/{{Org_id}}",
            "value": "{{Registration_ID}}"
        }
    ],
    "status": "in-progress",
    "class": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        "code": "AMB",
        "display": "ambulatory"
    },
    "serviceType": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "419192003",
                "display": "Internal medicine"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "participant": [
        {
            "type": [
                {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                            "code": "ATND",
                            "display": "attender"
                        }
                    ]
                }
            ],
            "individual": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "period": {
        "start": "2023-06-04T05:24:47+00:00"
    },
    "location": [
        {
            "location": {
                "reference": "Location/{{Location_Poli}}",
                "display": "{{Location_Poli_Name}}"
            },
            "period": {
                "start": "2023-06-04T05:24:47+00:00"
            },
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/ServiceClass",
                    "extension": [
                        {
                            "url": "value",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationServiceClass-Outpatient",
                                        "code": "reguler",
                                        "display": "Kelas Reguler"
                                    }
                                ]
                            }
                        },
                        {
                            "url": "upgradeClassIndicator",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationUpgradeClass",
                                        "code": "kelas-tetap",
                                        "display": "Kelas Tetap Perawatan"
                                    }
                                ]
                            }
                        }
                    ]
                }
            ]
        }
    ],
    "statusHistory": [
        {
            "status": "arrived",
            "period": {
                "start": "2023-06-04T05:24:47+00:00",
                "end": "2023-06-04T05:25:00+00:00"
            }
        },
        {
            "status": "in-progress",
            "period": {
                "start": "2023-06-04T05:25:00+00:00"
            }
        }
    ],
    "serviceProvider": {
        "reference": "Organization/{{Org_id}}"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToFacility",
            "valueCode": "returning"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToSpecialty",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToEpisode",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/HealthcareService",
            "valueReference": {
                "reference": "HealthcareService/{{HealthcareService_id}}"
            }
        }
    ]
}}]},{"id":"anamnesis-keluhan-utama","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Keluhan Utama","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Keluhan Utama","summary":"Satu pemeriksaan utuh. Resource: Condition.","resources":[{"name":"Keluhan Utama","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "chief-complaint",
                    "display": "Chief Complaint"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "274640006",
                "display": "Fever with chills"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-06-04T05:40:00+00:00",
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "note": [
        {
            "text": "Demam menggigil sejak 2 hari yll"
        }
    ]
}}]},{"id":"anamnesis-keluhan-penyerta","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Keluhan Penyerta","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Keluhan Penyerta","summary":"Satu pemeriksaan utuh. Resource: Condition.","resources":[{"name":"Keluhan Penyerta","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "problem-list-item",
                    "display": "Problem List Item"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "25064002",
                "display": "Headache"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-06-04T05:40:00+00:00",
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    }
}}]},{"id":"anamnesis-riwayat-penyakit","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Riwayat Penyakit","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Riwayat Penyakit","summary":"Satu pemeriksaan utuh. Resource: Condition.","resources":[{"name":"Riwayat Penyakit Pribadi Sekarang","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "previous-condition",
                    "display": "Previous Condition"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "472969004",
                "display": "History of diabetes mellitus type 2"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetPeriod": {
        "start": "2021-01-31T00:00:00+00:00",
        "end": "2023-06-04T05:40:00+00:00"
    },
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "note": [
        {
            "text": "Pasien menderita DM sejak 2 tahun yll"
        }
    ]
}},{"name":"Riwayat Penyakit Pribadi Terdahulu","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "inactive",
                "display": "Inactive"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "previous-condition",
                    "display": "Previous Condition"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "161527007",
                "display": "H/O: asthma"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetAge": {
        "value": 10,
        "unit": "years",
        "system": "http://unitsofmeasure.org",
        "code": "a"
    },
    "recordedDate":"2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "note": [
        {
            "text": "Memiliki riwayat asma saat anak-anak"
        }
    ]
}}]},{"id":"anamnesis-riwayat-penyakit-keluarga","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Riwayat Penyakit Keluarga","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Riwayat Penyakit Keluarga","summary":"Satu pemeriksaan utuh. Resource: FamilyMemberHistory.","resources":[{"name":"Riwayat Penyakit Keluarga","resourceType":"FamilyMemberHistory","body":{
    "resourceType": "FamilyMemberHistory",
    "status": "completed",
    "relationship": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/v3-RoleCode",
                "code": "FAMMEMB",
                "display": "family member"
            }
        ]
    },
    "deceasedBoolean": false,
    "patient": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "date": "2023-06-04T05:40:00+00:00",
    "condition": [
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "719763000",
                        "display": "Maternal history of diabetes mellitus type 2"
                    }
                ]
            },
            "outcome": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "315051004",
                        "display": "Diabetes resolved"
                    }
                ]
            },
            "contributedToDeath": false,
            "onsetString": "Ibu pasien pernah menderita DM 10 tahun yll namun sudah dinyatakan sembuh"
        }
    ]
}}]},{"id":"anamnesis-riwayat-alergi","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Riwayat Alergi","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Riwayat Alergi","summary":"Satu pemeriksaan utuh. Resource: AllergyIntolerance.","resources":[{"name":"Alergi Lingkungan - Debu Rumah","resourceType":"AllergyIntolerance","body":{
    "resourceType": "AllergyIntolerance",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/allergy/{{Org_id}}",
            "use": "official",
            "value": "202401123456"
        }
    ],
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "verificationStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
                "code": "confirmed",
                "display": "Confirmed"
            }
        ]
    },
    "category": [
        "environment"
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "128488006",
                "display": "House dust"
            }
        ],
        "text": "Debu Rumah"
    },
    "patient": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    }
}},{"name":"Alergi Makanan - Daging Bebek","resourceType":"AllergyIntolerance","body":{
    "resourceType": "AllergyIntolerance",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/allergy/{{Org_id}}",
            "use": "official",
            "value": "2024011234"
        }
    ],
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "verificationStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
                "code": "confirmed",
                "display": "Confirmed"
            }
        ]
    },
    "category": [
        "food"
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "226963000",
                "display": "Duck - meat"
            }
        ],
        "text": "Alergi daging bebek sejak umur 10 tahun"
    },
    "patient": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    }
}},{"name":"Alergi Obat - Azithromycin","resourceType":"AllergyIntolerance","body":{
    "resourceType": "AllergyIntolerance",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/allergy/{{Org_id}}",
            "use": "official",
            "value": "2024011234"
        }
    ],
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "verificationStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
                "code": "confirmed",
                "display": "Confirmed"
            }
        ]
    },
    "category": [
        "medication"
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93000359",
                "display": "Azithromycin 500 mg Tablet Salut Selaput (KIMIA FARMA)"
            }
        ],
        "text": "sempat gatal2 setelah minum Azitromicin 500mg, membawa bungkus azitromisin kimia farma"
    },
    "patient": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "recordedDate": "2023-06-04T05:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    }
}}]},{"id":"anamnesis-obat-dari-fasyankes-sendiri","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Obat dari Fasyankes Sendiri","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Riwayat Pengobatan / Obat dari Fasyankes Sendiri","summary":"Satu pemeriksaan utuh. Resource: MedicationStatement.","resources":[{"name":"Riwayat Pengobatan (Obat dari Fasyankes Sendiri)","resourceType":"MedicationStatement","body":{
    "resourceType": "MedicationStatement",
    "contained": [
        {
            "code": {
                "coding": [
                    {
                        "code": "93002313",
                        "display": "Paracetamol 500 mg Tablet (PAMOL)",
                        "system": "http://sys-ids.kemkes.go.id/kfa"
                    }
                ]
            },
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "code": "NC",
                                "display": "Non-compound",
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type"
                            }
                        ]
                    }
                }
            ],
            "form": {
                "coding": [
                    {
                        "code": "BS066",
                        "display": "Tablet",
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form"
                    }
                ]
            },
            "id": "2024070141486-med001",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "2024070141486-med001"
                }
            ],
            "ingredient": [
                {
                    "isActive": true,
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "code": "91000101",
                                "display": "Paracetamol",
                                "system": "http://sys-ids.kemkes.go.id/kfa"
                            }
                        ]
                    },
                    "strength": {
                        "denominator": {
                            "code": "TAB",
                            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                            "unit": "Tablet",
                            "value": 1
                        },
                        "numerator": {
                            "code": "mg",
                            "system": "http://unitsofmeasure.org",
                            "value": 500
                        }
                    }
                }
            ],
            "batch": {
                "lotNumber": "1625042A",
                "expirationDate": "2025-07-28"
            },
            "meta": {
                "profile": [
                    "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
                ]
            },
            "resourceType": "Medication",
            "status": "active"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medication-statement-category",
                "code": "community",
                "display": "Community"
            }
        ]
    },
    "medicationReference": {
        "reference": "#2024070141486-med001",
        "display": "Paracetamol 500 mg Tablet (PAMOL)"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "dosage": [
        {
            "text": "Parasetamol 500 mg diminum 3x sehari",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            }
        }
    ],
    "effectiveDateTime": "2023-01-23T18:00:00+00:00",
    "dateAsserted": "2023-06-04T05:40:00+00:00",
    "informationSource": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    }
}}]},{"id":"anamnesis-obat-bukan-dari-fasyankes-sendiri","group":"Anamnesis","category":"Anamnesis","kind":"","name":"Obat bukan dari Fasyankes Sendiri","source":"Postman Pelayanan Rawat Jalan","path":"03. Anamnesis / Riwayat Pengobatan / Obat bukan dari Fasyankes Sendiri","summary":"Satu pemeriksaan utuh. Resource: MedicationStatement.","resources":[{"name":"Riwayat Pengobatan (Obat bukan dari Fasyankes Sendiri)","resourceType":"MedicationStatement","body":{
    "resourceType": "MedicationStatement",
    "status": "active",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medication-statement-category",
                "code": "community",
                "display": "Community"
            }
        ]
    },
    "medicationCodeableConcept": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001819",
                "display": "Amlodipine Besilate 5 mg Tablet (HOLI PHARMA)"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "dosage": [
        {
            "text": "one capsule one time daily",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            }
        }
    ],
    "effectiveDateTime": "2023-01-23T18:00:00+00:00",
    "dateAsserted": "2023-06-04T05:40:00+00:00",
    "informationSource": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    }
}}]},{"id":"pemeriksaan-fisik-pemeriksaan-tanda-tanda-vital","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Pemeriksaan Tanda Tanda Vital","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Tanda Tanda Vital","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"TD Sistolik","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8480-6",
                "display": "Systolic blood pressure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 133,
        "unit": "mm[Hg]",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
    }
}},{"name":"TD Diastolik","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                   "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8462-4",
                "display": "Diastolic blood pressure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 60,
        "unit": "mm[Hg]",
        "system": "http://unitsofmeasure.org",
        "code": "mm[Hg]"
    }
}},{"name":"Suhu Tubuh","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8310-5",
                "display": "Body temperature"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 38.8,
        "unit": "Cel",
        "system": "http://unitsofmeasure.org",
        "code": "Cel"
    }
}},{"name":"Denyut Jantung","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8867-4",
                "display": "Heart rate"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 80,
        "unit": "{beats}/min",
        "system": "http://unitsofmeasure.org",
        "code": "{beats}/min"
    }
}},{"name":"Pernapasan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "9279-1",
                "display": "Respiratory rate"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 22,
        "unit": "breaths/min",
        "system": "http://unitsofmeasure.org",
        "code": "/min"
    }
}}]},{"id":"pemeriksaan-fisik-tingkat-kesadaran","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Tingkat Kesadaran","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Tingkat Kesadaran","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tingkat Kesadaran","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "67775-7",
                "display": "Level of responsiveness"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueCodeableConcept" :{
        "coding":[
            {
                "system": "http://snomed.info/sct",
                "code": "248234008",
                "display": "Mentally alert"
            }
        ]
    }
}}]},{"id":"pemeriksaan-fisik-kepala","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Kepala","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Kepala","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Kepala","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10199-8",
                "display": "Physical findings of Head Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Bentuk kepala simetris"
}}]},{"id":"pemeriksaan-fisik-mata","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Mata","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Mata","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Mata","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10197-2",
                "display": "Physical findings of Eye Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Mata tampak sehat, konjungtiva tidak pucat"
}}]},{"id":"pemeriksaan-fisik-telinga","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Telinga","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Telinga","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Telinga","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10195-6",
                "display": "Physical findings of Ear Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Bentuk telinga simetris, liang telinga ada serumen, membran timpani utuh"
}}]},{"id":"pemeriksaan-fisik-hidung","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Hidung","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Hidung","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Hidung","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10203-8",
                "display": "Physical findings of Nose Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString": "Septum nasi simetris, lubang hidung tidak ada sekret, dan tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-rambut","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Rambut","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Rambut","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Rambut","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "32436-8",
                "display": "Physical findings of Hair"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Rambut dalam batas normal"
}}]},{"id":"pemeriksaan-fisik-bibir","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Bibir","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Bibir","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Bibir","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "32446-7",
                "display": "Physical findings of Lip"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString": "Bibir dalam batas normal, tidak ada tanda sianosis"
}}]},{"id":"pemeriksaan-fisik-gigi-geligi","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Gigi geligi","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Gigi geligi","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Gigi Geligi","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "85910-8",
                "display": "Physical findings of Teeth and gum Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tidak ada karies, tidak ada perdarahan"
}}]},{"id":"pemeriksaan-fisik-lidah","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Lidah","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Lidah","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Lidah","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "32483-0",
                "display": "Physical findings of Tongue"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Lidah dalam batas normal, tidak ada bercak putih"
}}]},{"id":"pemeriksaan-fisik-langit-langit","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Langit-langit","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Langit-langit","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Langit-Langit","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10201-2",
                "display": "Physical findings of Mouth and Throat and Teeth Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "72914001",
                "display": "Palatal structure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tidak ada tanda bercak keputihan pada langit- langit mulut"
}}]},{"id":"pemeriksaan-fisik-leher","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Leher","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Leher","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Leher","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11411-6",
                "display": "Physical findings of Neck Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tidak ada pembesaran kelenjar limfe, tidak ada pembesaran kelenjar tiroid, tidak ada pembesaran vena jugularis "
}}]},{"id":"pemeriksaan-fisik-tenggorokan","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Tenggorokan","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Tenggorokan","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tenggorokan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "56867-5",
                "display": "Physical findings of Throat Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tidak ada kripta, tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-tonsil","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Tonsil","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Tonsil","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tonsil","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10201-2",
                "display": "Physical findings of Mouth and Throat and Teeth Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "91636008",
                "display": "Bilateral palatine tonsils"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tonsil T1-T1, tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-dada","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Dada","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Dada","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Dada","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11391-0",
                "display": "Physical findings of Chest Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Pergerakan dada simetris, suara napas vesikuler, tidak ada ronkhi, tidak ada wheezing"
}}]},{"id":"pemeriksaan-fisik-payudara","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Payudara","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Payudara","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Payudara","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10193-1",
                "display": "Physical findings of Breasts Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Payudara simetris, areola dalam batas normal, tidak ada keluar cairan, dan tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-punggung","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Punggung","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Punggung","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Punggung","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10192-3",
                "display": "Physical findings of Back Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Punggung simetris, tidak tampak ada kelainan"
}}]},{"id":"pemeriksaan-fisik-perut","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Perut","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Perut","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Perut","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "10191-5",
                "display": "Physical findings of Abdomen Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Gerakan dinding perut saat ekspirasi dan insipirasi dalam batas normal, pada auskultasi terdengar suara peristaltik usus dalam batas normal, pada perkusi terdapat timpani seluruh lapang perut"
}}]},{"id":"pemeriksaan-fisik-genital","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Genital","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Genital","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Genital","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11400-9",
                "display": "Physical findings of Genitalia Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Pada vagina tidak ada jaringan parut, tanda inflamasi, atau keretakan kulit, tidak ada benjolan. Pada pemeriksaan dalam terdapat darah segar dan gumpalan darah di saluran vagina dan sebagian janin masuk ke peritoneum"
}}]},{"id":"pemeriksaan-fisik-anus-dubur","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Anus/Dubur","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Anus/Dubur","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Anus/Dubur","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11388-6",
                "display": "Physical findings of Buttocks Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "53505006",
                "display": "Anal structure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Anus dalam batas normal, tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-lengan-atas","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Lengan Atas","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Lengan Atas","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Lengan Atas","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11386-0",
                "display": "Physical findings of Upper Arm Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Lengan atas tidak ada fraktur, tidak ada krepitasi, kekuatan otot normal"
}}]},{"id":"pemeriksaan-fisik-lengan-bawah","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Lengan Bawah","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Lengan Bawah","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Lengan Bawah","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11398-5",
                "display": "Physical findings of Forearm Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Lengan bawah tidak ada fraktur, tidak ada krepitasi, kekuatan otot normal"
}}]},{"id":"pemeriksaan-fisik-jari-tangan","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Jari Tangan","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Jari Tangan","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Jari Tangan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11404-1",
                "display": "Physical findings of Hand Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "7569003",
                "display": "Finger structure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Jari tangan dalam batas normal, tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-kuku-tangan","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Kuku Tangan","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Kuku Tangan","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Kuku Tangan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "32456-6",
                "display": "Physical findings of Nail"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "770812000",
                "display": "Entire nail unit of finger"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Kuku tangan dalam batas normal, tidak ada tanda sianosis"
}}]},{"id":"pemeriksaan-fisik-persendian-tangan","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Persendian Tangan","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Persendian Tangan","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Persendian Tangan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11415-7",
                "display": "Physical findings of Wrist Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Persendian tangan tidak ada fraktur, tidak ada krepitasi"
}}]},{"id":"pemeriksaan-fisik-tungkai-atas","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Tungkai Atas","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Tungkai Atas","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tungkai Atas","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11414-0",
                "display": "Physical findings of Thigh Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tungkai atas tidak ada fraktur, tidak ada krepitasi, kekuatan otot baik"
}}]},{"id":"pemeriksaan-fisik-tungkai-bawah","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Tungkai Bawah","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Tungkai Bawah","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tungkai Bawah","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11389-4",
                "display": "Physical findings of Calf Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Tungkai bawah tidak ada fraktur, tidak ada krepitasi, kekuatan otot baik"
}}]},{"id":"pemeriksaan-fisik-jari-kaki","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Jari Kaki","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Jari Kaki","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Jari Kaki","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11397-7",
                "display": "Physical findings of Foot Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "29707007",
                "display": "Toe structure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Jari kaki dalam batas normal, tidak ada tanda inflamasi"
}}]},{"id":"pemeriksaan-fisik-kuku-kaki","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Kuku Kaki","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Kuku Kaki","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Kuku Kaki","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "32456-6",
                "display": "Physical findings of Nail"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "770805009",
                "display": "Structure of nail unit of toe"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Kuku kaki dalam batas normal, tidak ada tanda sianosis"
}}]},{"id":"pemeriksaan-fisik-persendian-kaki","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Persendian Kaki","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Fisik Head to Toe / Persendian Kaki","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Persendian Kaki","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "exam",
                    "display": "Exam"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11385-2",
                "display": "Physical findings of Ankle Narrative"
            }
        ]
    },
    "bodySite": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "26552008",
                "display": "Foot joint structure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueString" : "Persendian kaki tidak ada fraktur, tidak ada krepitasi"
}}]},{"id":"pemeriksaan-fisik-pemeriksaan-antropometri","group":"Pemeriksaan fisik","category":"Pemeriksaan fisik","kind":"","name":"Pemeriksaan Antropometri","source":"Postman Pelayanan Rawat Jalan","path":"04. Hasil Pemeriksaan Fisik / Pemeriksaan Antropometri","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Tinggi Badan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8302-2",
                "display": "Body height"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 145,
        "unit": "cm",
        "system": "http://unitsofmeasure.org",
        "code": "cm"
    }
}},{"name":"Berat Badan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "29463-7",
                "display": "Body weight"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 45,
        "unit": "kg",
        "system": "http://unitsofmeasure.org",
        "code": "kg"
    }
}},{"name":"Luas Permukaan Tubuh untuk Anak-anak","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "vital-signs",
                    "display": "Vital Signs"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8277-6",
                "display": "Body surface area"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueQuantity": {
        "value": 1.35,
        "unit": "m2",
        "system": "http://unitsofmeasure.org",
        "code": "m2"
    }
}}]},{"id":"pemeriksaan-fungsional-status-psikologis","group":"Pemeriksaan fisik","category":"Pemeriksaan fungsional","kind":"","name":"Status Psikologis","source":"Postman Pelayanan Rawat Jalan","path":"05. Pemeriksaan Fungsional / Status Psikologis","summary":"Satu pemeriksaan utuh. Resource: Observation.","resources":[{"name":"Status Psikologis","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "survey",
                    "display": "Survey"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "8693-4",
                "display": "Mental Status"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T05:55:00+00:00",
    "issued": "2023-06-04T05:55:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "valueCodeableConcept": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "48694002",
                "display": "Feeling anxious"
            }
        ]
    }
}}]},{"id":"perjalanan-penyakit-riwayat-perjalanan-penyakit","group":"Diagnosis","category":"Perjalanan penyakit","kind":"","name":"Riwayat Perjalanan Penyakit","source":"Postman Pelayanan Rawat Jalan","path":"06. Riwayat Perjalanan Penyakit","summary":"Satu pemeriksaan utuh. Resource: ClinicalImpression.","resources":[{"name":"Riwayat Perjalanan Penyakit","resourceType":"ClinicalImpression","body":{
    "resourceType": "ClinicalImpression",
    "status": "completed",
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "312850006",
                "display": "History of disorder"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T06:15:00+00:00",
    "date": "2023-06-04T06:15:00+00:00",
    "assessor": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "summary": "Pasien datang dengan keluhan utama demam menggigil disertai sakit kepala. Pasien memiliki riwayat diabetes mellitus tipe 2 dan dahulu pasien pernah menderita asma. Ibu pasien memiliki riwayat diabetes mellitus tipe 2. Pasien belum pernah berkunjung ke dokter untuk demamnya."
}}]},{"id":"rencana-perawatan-create-tujuan-perawatan","group":"Rencana perawatan","category":"Rencana perawatan","kind":"","name":"Create Tujuan Perawatan","source":"Postman Pelayanan Rawat Jalan","path":"07. Tujuan Perawatan / Create Tujuan Perawatan","summary":"Satu pemeriksaan utuh. Resource: Goal.","resources":[{"name":"Create - Tujuan Perawatan","resourceType":"Goal","body":{
    "resourceType": "Goal",
    "lifecycleStatus": "planned",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/goal-category",
                    "code": "nursing",
                    "display": "Nursing"
                }
            ]
        }
    ],
    "description": {
        "text": "Perawatan dilakukan untuk mengatasi gejala DB"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "target": [
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8480-6",
                        "display": "Systolic blood pressure"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        },
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8462-4",
                        "display": "Diastolic blood pressure"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        },
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "26515-7",
                        "display": "Platelets [#/volume] in Blood"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        }
    ],
    "statusDate": "2023-06-04",
    "expressedBy": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "addresses": [
        {
            "reference": "Condition/{{Condition_KeluhanUtama}}"
        }
    ]
}}]},{"id":"rencana-perawatan-update-progress-tujuan-perawatan","group":"Rencana perawatan","category":"Rencana perawatan","kind":"","name":"Update Progress Tujuan Perawatan","source":"Postman Pelayanan Rawat Jalan","path":"07. Tujuan Perawatan / Update Progress Tujuan Perawatan","summary":"Satu pemeriksaan utuh. Resource: Goal.","resources":[{"name":"Update - Tujuan Perawatan","resourceType":"Goal","body":{
    "resourceType": "Goal",
    "id": "{{Goal_TujuanPerawatan}}",
    "lifecycleStatus": "active",
    "achievementStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/goal-achievement",
                "code": "in-progress",
                "display": "In Progress"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/goal-category",
                    "code": "nursing",
                    "display": "Nursing"
                }
            ]
        }
    ],
    "description": {
        "text": "Perawatan dilakukan untuk mengatasi gejala DB"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "target": [
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8480-6",
                        "display": "Systolic blood pressure"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        },
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8462-4",
                        "display": "Diastolic blood pressure"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        },
        {
            "measure": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "26515-7",
                        "display": "Platelets [#/volume] in Blood"
                    }
                ]
            },
            "detailCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "17621005",
                        "display": "Normal"
                    }
                ]
            },
            "dueDate": "2023-06-04"
        }
    ],
    "statusDate": "2023-06-04",
    "expressedBy": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "addresses": [
        {
            "reference": "Condition/{{Condition_KeluhanUtama}}"
        }
    ],
    "outcomeCode": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "706907002",
                    "display": "Some progress toward goal"
                }
            ]
        }
    ]
}}]},{"id":"rencana-perawatan-rencana-rawat-pasien","group":"Rencana perawatan","category":"Rencana perawatan","kind":"","name":"Rencana Rawat Pasien","source":"Postman Pelayanan Rawat Jalan","path":"08. Rencana Rawat Pasien","summary":"Satu pemeriksaan utuh. Resource: CarePlan.","resources":[{"name":"Rencana Rawat Pasien","resourceType":"CarePlan","body":{
    "resourceType": "CarePlan",
    "status": "active",
    "intent": "plan",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "736271009",
                    "display": "Outpatient care plan"
                }
            ]
        }
    ],
    "title": "Rencana Rawat Pasien",
    "description": "Penanganan DB Pasien dilakukan dengan pemeriksaan penunjang dan pemberian pengobatan DB",
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "created": "2023-06-04T06:15:00+00:00",
    "author": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "goal": [
        {
            "reference": "Goal/{{Goal_TujuanPerawatan}}"
        }
    ]
}}]},{"id":"rencana-perawatan-instruksi-medik-dan-keperawatan-pasien","group":"Rencana perawatan","category":"Rencana perawatan","kind":"","name":"Instruksi Medik dan Keperawatan Pasien","source":"Postman Pelayanan Rawat Jalan","path":"09. Instruksi Medik dan Keperawatan Pasien","summary":"Satu pemeriksaan utuh. Resource: CarePlan.","resources":[{"name":"Instruksi Medik dan Keperawatan Pasien","resourceType":"CarePlan","body":{
    "resourceType": "CarePlan",
    "status": "active",
    "intent": "plan",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "736271009",
                    "display": "Outpatient care plan"
                }
            ]
        }
    ],
    "title": "Instruksi Medik dan Keperawatan Pasien",
    "description": "Penanganan DB Pasien dilakukan dengan pemberian pengobatan melalui infus, pemeriksaan laboratorium jumlah trombosit dalam darah, pemeriksaan radiologi CXR",
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "created": "2023-06-04T06:15:00+00:00",
    "author": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "goal": [
        {
            "reference": "Goal/{{Goal_TujuanPerawatan}}"
        }
    ]
}}]},{"id":"laboratorium-golongan-darah","group":"Laboratorium","category":"Laboratorium","kind":"Panel tunggal","name":"Golongan Darah","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Laboratorium / Panel Tunggal / 01. Panel Nominal (Golongan Darah)","summary":"Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai kode yang sama. Resource: Procedure, ServiceRequest, Specimen, Observation, DiagnosticReport.","resources":[{"name":"Procedure Status Puasa","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T07:15:00+00:00",
        "end": "2023-06-04T07:15:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Tidak puasa"
        }
    ]
}},{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Lab_SRID_Nominal}}"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "108252007",
                    "display": "Laboratory procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "57743-7",
                "display": "ABO group [Type] in Blood by Confirmatory method"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "13120.JS004",
                "display": "Pemeriksaan golongan darah, Konfirmasi"
            }
        ],
        "text": "Pemeriksaan Golongan Darah"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T07:15:00+00:00",
    "authoredOn": "2023-06-04T07:15:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "text": "Pemeriksaan Golongan Darah"
        }
    ],
    "note": [
        {
            "text": "Pasien tidak perlu berpuasa terlebih dahulu"
        }
    ],
    "supportingInfo": [
        {
            "reference": "Procedure/{{Procedure_StatusPuasa_Nominal}}"
        }
    ]
}},{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
            "value": "{{Lab_SpecID_Nominal}}",
            "assigner": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "status": "available",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "119297000",
                "display": "Blood specimen"
            }
        ]
    },
    "collection": {
        "collector": {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        },
        "collectedDateTime": "2023-06-04T07:15:00+00:00",
        "quantity": {
            "value": 10,
            "code": "mL",
            "unit": "mL",
            "system": "http://unitsofmeasure.org"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "82078001",
                    "display": "Collection of blood specimen for laboratory"
                }
            ]
        },
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "280388002",
                    "display": "Structure of skin crease of elbow region"
                }
            ]
        },
        "fastingStatusCodeableConcept": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
                    "code": "NF",
                    "display": "The patient indicated they did not fast prior to the procedure."
                }
            ]
        }
    },
    "processing": [
        {
            "procedure": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "9265001",
                        "display": "Specimen processing"
                    }
                ]
            },
            "timeDateTime": "2023-06-04T07:15:00+00:00"
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "request": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Nominal}}"
        }
    ],
    "receivedTime": "2023-06-04T07:15:00+00:00"
}},{"name":"Observation Golongan Darah A","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "57743-7",
                "display": "ABO group [Type] in Blood by Confirmatory method"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Nominal}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Nominal}}"
        }
    ],
    "valueCodeableConcept": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "LA19710-5",
                "display": "Group A"
            }
        ]
    }
}},{"name":"DiagnosticReport Golongan Darah A","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
            "use": "official",
            "value": "5234342"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "HM",
                    "display": "Hematology"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "57743-7",
                "display": "ABO group [Type] in Blood by Confirmatory method"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "result": [
        {
            "reference": "Observation/{{Observation_Nominal}}"
        }
    ],
    "specimen": [
        {
            "reference": "Specimen/{{Specimen_Nominal}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Nominal}}"
        }
    ],
    "conclusionCode": [
        {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "LA19710-5",
                    "display": "Group A"
                }
            ]
        }
    ]
}}]},{"id":"laboratorium-bta","group":"Laboratorium","category":"Laboratorium","kind":"Panel tunggal","name":"BTA","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Laboratorium / Panel Tunggal / 02. Panel Ordinal (BTA)","summary":"Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai kode yang sama. Resource: Procedure, ServiceRequest, Specimen, Observation, DiagnosticReport.","resources":[{"name":"Procedure Status Puasa","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T07:14:00+00:00",
        "end": "2023-06-04T07:14:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Tidak puasa"
        }
    ]
}},{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Lab_SRID_Ordinal}}"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "108252007",
                    "display": "Laboratory procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11477-7",
                "display": "Microscopic observation [Identifier] in Sputum by Acid fast stain"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "30216.SP013",
                "display": "Biakan BTA, Sputum"
            }
        ],
        "text": "Pemeriksaan Sputum BTA "
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T07:15:00+00:00",
    "authoredOn": "2023-06-04T07:15:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "text": "Pemeriksaan Sputum BTA"
        }
    ],
    "note": [
        {
            "text": "Pasien tidak perlu berpuasa terlebih dahulu"
        }
    ],
    "supportingInfo": [
        {
            "reference": "Procedure/{{Procedure_StatusPuasa_Ordinal}}"
        }
    ]
}},{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
            "value": "00001",
            "assigner": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "status": "available",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "45710003",
                "display": "Sputum"
            }
        ]
    },
    "collection": {
        "collector": {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        },
        "collectedDateTime": "2023-06-04T07:15:00+00:00",
        "quantity": {
            "value": 1,
            "code": "mL",
            "unit": "mL",
            "system": "http://unitsofmeasure.org"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "386089008",
                    "display": "Collection of coughed sputum"
                }
            ]
        },
        "fastingStatusCodeableConcept": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
                    "code": "NF",
                    "display": "The patient indicated they did not fast prior to the procedure."
                }
            ]
        }
    },
    "processing": [
        {
            "procedure": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "9265001",
                        "display": "Specimen processing"
                    }
                ]
            },
            "timeDateTime": "2023-06-04T07:15:00+00:00"
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "request": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Ordinal}}"
        }
    ],
    "receivedTime": "2023-06-04T07:15:00+00:00"
}},{"name":"Observation BTA+1","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O1111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11477-7",
                "display": "Microscopic observation [Identifier] in Sputum by Acid fast stain"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Ordinal}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Ordinal}}"
        }
    ],
    "valueCodeableConcept": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "260347006",
                "display": "+"
            }
        ]
    },
    "referenceRange": [
        {
            "text": "Negative"
        }
    ]
}},{"name":"DiagnosticReport BTA+1","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
            "use": "official",
            "value": "5234342"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "MB",
                    "display": "Microbiology"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "11477-7",
                "display": "Microscopic observation [Identifier] in Sputum by Acid fast stain"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "result": [
        {
            "reference": "Observation/{{Observation_Ordinal}}"
        }
    ],
    "specimen": [
        {
            "reference": "Specimen/{{Specimen_Ordinal}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Ordinal}}"
        }
    ],
    "conclusionCode": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "260347006",
                    "display": "+"
                }
            ]
        }
    ]
}}]},{"id":"laboratorium-jumlah-trombosit","group":"Laboratorium","category":"Laboratorium","kind":"Panel tunggal","name":"Jumlah Trombosit","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Laboratorium / Panel Tunggal / 03. Panel Kuantitatif (Jumlah Trombosit)","summary":"Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai kode yang sama. Resource: Procedure, ServiceRequest, Specimen, Observation, DiagnosticReport.","resources":[{"name":"Procedure Status Puasa","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T07:15:00+00:00",
        "end": "2023-06-04T07:15:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Tidak puasa"
        }
    ]
}},{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Lab_SRID_Kuantitatif}}"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "108252007",
                    "display": "Laboratory procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "26515-7",
                "display": "Platelets [#/volume] in Blood"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "30679",
                "display": "JUMLAH TROMBOSIT"
            }
        ],
        "text": "Jumlah Trombosit dalam darah"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T07:15:00+00:00",
    "authoredOn": "2023-06-04T07:15:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "text": "Pemeriksaan jumlah trombosit dalam darah untuk kemungkinan demam berdarah"
        }
    ],
    "note": [
        {
            "text": "Pasien tidak perlu berpuasa terlebih dahulu"
        }
    ],
    "supportingInfo": [
        {
            "reference": "Procedure/{{Procedure_StatusPuasa_Kuantitatif}}"
        }
    ]
}},{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
            "value": "00001",
            "assigner": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "status": "available",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "119297000",
                "display": "Blood specimen"
            }
        ]
    },
    "collection": {
        "collector": {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        },
        "collectedDateTime": "2023-06-04T07:15:00+00:00",
        "quantity": {
            "value": 10,
            "code": "mL",
            "unit": "mL",
            "system": "http://unitsofmeasure.org"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "396540005",
                    "display": "Phlebotomy"
                }
            ]
        },
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "280388002",
                    "display": "Structure of skin crease of elbow region"
                }
            ]
        },
        "fastingStatusCodeableConcept": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
                    "code": "NF",
                    "display": "The patient indicated they did not fast prior to the procedure."
                }
            ]
        }
    },
    "processing": [
        {
            "procedure": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "9265001",
                        "display": "Specimen processing"
                    }
                ]
            },
            "timeDateTime": "2023-06-04T07:15:00+00:00"
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "request": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Kuantitatif}}"
        }
    ],
    "receivedTime": "2023-06-04T07:15:00+00:00"
}},{"name":"Observation Trombosit","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "26515-7",
                "display": "Platelets [#/volume] in Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Kuantitatif}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Kuantitatif}}"
        }
    ],
    "valueQuantity": {
        "value": 80,
        "unit": "10*3/uL",
        "system": "http://unitsofmeasure.org",
        "code": "10*3/uL"
    },
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                    "code": "L",
                    "display": "Low"
                }
            ]
        }
    ],
    "referenceRange": [
        {
            "low": {
                "value": 150,
                "unit": "10*3/uL",
                "system": "http://unitsofmeasure.org",
                "code": "10*3/uL"
            }
        },
        {
            "high": {
                "value": 440,
                "unit": "10*3/uL",
                "system": "http://unitsofmeasure.org",
                "code": "10*3/uL"
            }
        }
    ]
}},{"name":"DiagnosticReport Trombosit","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
            "use": "official",
            "value": "5234342"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "HM",
                    "display": "Hematology"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "26515-7",
                "display": "Platelets [#/volume] in Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "result": [
        {
            "reference": "Observation/{{Observation_Kuantitatif}}"
        }
    ],
    "specimen": [
        {
            "reference": "Specimen/{{Specimen_Kuantitatif}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Kuantitatif}}"
        }
    ],
    "conclusionCode": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                    "code": "L",
                    "display": "Low"
                }
            ]
        }
    ]
}}]},{"id":"laboratorium-pap-smear","group":"Laboratorium","category":"Laboratorium","kind":"Panel tunggal","name":"Pap Smear","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Laboratorium / Panel Tunggal / 04. Panel Naratif (Pap Smear)","summary":"Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai kode yang sama. Resource: Procedure, ServiceRequest, Specimen, Observation, DiagnosticReport.","resources":[{"name":"Procedure Status Puasa","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T07:13:00+00:00",
        "end": "2023-06-04T07:13:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Tidak puasa"
        }
    ]
}},{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Lab_SRID_Naratif}}"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "108252007",
                    "display": "Laboratory procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "19766-5",
                "display": "Microscopic observation [Identifier] in Cervical or vaginal smear or scraping by Cyto stain Narrative"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "31348.SP046.PY002",
                "display": "Sitologi Pap Smear, pap smear konvensional, Tindakan+Interpretasi"
            }
        ],
        "text": "Pap Smear"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T07:15:00+00:00",
    "authoredOn": "2023-06-04T07:15:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "Z12.4",
                    "display": "Special screening examination for neoplasm of cervix"
                }
            ],
            "text": "Periksa Pap Smear untuk skrining tahunan"
        }
    ]
}},{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
            "value": "00001",
            "assigner": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "status": "available",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "119344008",
                "display": "Specimen from genital system"
            }
        ]
    },
    "collection": {
        "collector": {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        },
        "collectedDateTime": "2023-06-04T07:15:00+00:00",
        "quantity": {
            "value": 1,
            "code": "mL",
            "unit": "mL",
            "system": "http://unitsofmeasure.org"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "312875005",
                    "display": "Taking cervical swab"
                }
            ]
        },
        "fastingStatusCodeableConcept": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
                    "code": "NF",
                    "display": "The patient indicated they did not fast prior to the procedure."
                }
            ]
        }
    },
    "processing": [
        {
            "procedure": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "9265001",
                        "display": "Specimen processing"
                    }
                ]
            },
            "timeDateTime": "2023-06-04T07:15:00+00:00"
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "request": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Naratif}}"
        }
    ],
    "receivedTime": "2023-06-04T07:15:00+00:00"
}},{"name":"Observation Pap Smear","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "19766-5",
                "display": "Microscopic observation [Identifier] in Cervical or vaginal smear or scraping by Cyto stain Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Naratif}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Naratif}}"
        }
    ],
    "valueString": "Sediaan apus terdiri atas sel-sel epitel skuamosa normal, sel-sel metaplastik dan leukosit"
}},{"name":"DiagnosticReport Pap Smear","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
            "use": "official",
            "value": "5234342"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "CP",
                    "display": "Cytopathology"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "19766-5",
                "display": "Microscopic observation [Identifier] in Cervical or vaginal smear or scraping by Cyto stain Narrative"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "result": [
        {
            "reference": "Observation/{{Observation_Naratif}}"
        }
    ],
    "specimen": [
        {
            "reference": "Specimen/{{Specimen_Naratif}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Naratif}}"
        }
    ],
    "conclusion": "Tidak ditemukan sel-sel abnormal"
}}]},{"id":"laboratorium-elektrolit","group":"Laboratorium","category":"Laboratorium","kind":"Paket pemeriksaan","name":"Elektrolit","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Laboratorium / Paket Pemeriksaan","summary":"Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: Procedure, ServiceRequest, Specimen, Observation, DiagnosticReport.","resources":[{"name":"Procedure Status Puasa","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T07:12:00+00:00",
        "end": "2023-06-04T07:12:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Pasien tidak perlu berpuasa terlebih dahulu"
        }
    ]
}},{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "00001"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "108252007",
                    "display": "Laboratory procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "55231-5",
                "display": "Electrolytes panel - Blood"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "30484",
                "display": "ELEKTROLIT DARAH (NA, K, CL)"
            }
        ],
        "text": "Panel Elektrolit - Na, K, Cl"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T07:15:00+00:00",
    "authoredOn": "2023-06-04T07:15:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "text": "Paket pemeriksaan panel elektrolit darah (Na, K, Cl)"
        }
    ],
    "note": [
        {
            "text": "Pasien tidak perlu berpuasa terlebih dahulu"
        }
    ],
    "supportingInfo": [
        {
            "reference": "Procedure/{{Procedure_StatusPuasa_Paket}}"
        }
    ]
}},{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
            "value": "00001",
            "assigner": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "status": "available",
    "type": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "119297000",
                "display": "Blood specimen (specimen)"
            }
        ]
    },
    "collection": {
        "collector": {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        },
        "collectedDateTime": "2023-06-04T07:15:00+00:00",
        "quantity": {
            "value": 10,
            "code": "mL",
            "unit": "mL",
            "system": "http://unitsofmeasure.org"
        },
        "method": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "82078001",
                    "display": "Collection of blood specimen for laboratory (procedure)"
                }
            ]
        },
        "bodySite": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "280388002",
                    "display": "Structure of skin crease of elbow region"
                }
            ]
        },
        "fastingStatusCodeableConcept": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
                    "code": "NF",
                    "display": "The patient indicated they did not fast prior to the procedure."
                }
            ]
        }
    },
    "processing": [
        {
            "procedure": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "9265001",
                        "display": "Specimen processing"
                    }
                ]
            },
            "timeDateTime": "2023-06-04T07:15:00+00:00"
        }
    ],
    "condition": [
        {
            "text": "warna merah cerah, tidak ada tanda-tanda hemolisis atau lipemia"
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "request": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Paket}}"
        }
    ],
    "receivedTime": "2023-06-04T07:15:00+00:00"
}},{"name":"Observation Natrium","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "2947-0",
                "display": "Sodium [Moles/volume] in Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Paket}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Paket}}"
        }
    ],
    "valueQuantity": {
        "value": 147,
        "unit": "mmol/L",
        "system": "http://unitsofmeasure.org",
        "code": "mmol/L"
    },
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                    "code": "H",
                    "display": "High"
                }
            ]
        }
    ],
    "referenceRange": [
        {
            "low": {
                "value": 135,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            },
            "high": {
                "value": 145,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            }
        }
    ]
}},{"name":"Observation Chloride","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "2069-3",
                "display": "Chloride [Moles/volume] in Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Paket}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Paket}}"
        }
    ],
    "valueQuantity": {
        "value": 107,
        "unit": "mmol/L",
        "system": "http://unitsofmeasure.org",
        "code": "mmol/L"
    },
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                    "code": "H",
                    "display": "High"
                }
            ]
        }
    ],
    "referenceRange": [
        {
            "low": {
                "value": 96,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            },
            "high": {
                "value": 106,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            }
        }
    ]
}},{"name":"Observation Kalium","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "laboratory",
                    "display": "Laboratory"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "6298-4",
                "display": "Potassium [Moles/volume] in Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "specimen": {
        "reference": "Specimen/{{Specimen_Paket}}"
    },
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Paket}}"
        }
    ],
    "valueQuantity": {
        "value": 3.0,
        "unit": "mmol/L",
        "system": "http://unitsofmeasure.org",
        "code": "mmol/L"
    },
    "interpretation": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
                    "code": "L",
                    "display": "Low"
                }
            ]
        }
    ],
    "referenceRange": [
        {
            "low": {
                "value": 3.6,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            },
            "high": {
                "value": 5.2,
                "unit": "mmol/L",
                "system": "http://unitsofmeasure.org",
                "code": "mmol/L"
            }
        }
    ]
}},{"name":"DiagnosticReport Elektrolit","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
            "use": "official",
            "value": "5234342"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "CH",
                    "display": "Chemistry"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "55231-5",
                "display": "Electrolytes panel - Blood"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T07:15:00+00:00",
    "issued": "2023-06-04T07:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "result": [
          {
            "id": "1",
            "reference": "Observation/{{Observation_Natrium}}"
          },
          {
            "id": "2",
            "reference": "Observation/{{Observation_Chloride}}"
          },
          {
            "id": "3",
            "reference": "Observation/{{Observation_Kalium}}"
          }
    ],
    "specimen": [
        {
            "reference": "Specimen/{{Specimen_Paket}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Paket}}"
        }
    ],
    "conclusion": "Hipernatremia, Hiperkloremia, Hipokalemia"
}}]},{"id":"radiologi-x-ray-dada","group":"Radiologi","category":"Radiologi","kind":"","name":"X-Ray dada","source":"Postman Pelayanan Rawat Jalan","path":"10. Pemeriksaan Penunjang / Radiologi","summary":"Satu pemeriksaan utuh. Resource: Procedure, Observation, AllergyIntolerance, ServiceRequest, DiagnosticReport.","resources":[{"name":"Create - Status Puasa - Radiologi","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "not-done",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "792805006",
                "display": "Fasting"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T08:15:00+00:00",
        "end": "2023-06-04T08:15:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "note": [
        {
            "text": "Tidak puasa sebelum pemeriksaan radiologi"
        }
    ]
}},{"name":"Status Kehamilan","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "survey",
                    "display": "Survey"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "82810-3",
                "display": "Pregnancy status"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        }
    ],
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T08:15:00+00:00",
    "issued": "2023-06-04T08:15:00+00:00",
    "valueCodeableConcept": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "60001007",
                "display": "Not pregnant"
            }
        ]
    }
}},{"name":"Status Alergi terhadap Bahan Kontras","resourceType":"AllergyIntolerance","body":{
    "resourceType": "AllergyIntolerance",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/allergy/{{Org_id}}",
            "use": "official",
            "value": "P20240001"
        }
    ],
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-clinical",
                "code": "inactive",
                "display": "Inactive"
            }
        ]
    },
    "verificationStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/allergyintolerance-verification",
                "code": "confirmed",
                "display": "Confirmed"
            }
        ]
    },
    "category": [
        "medication"
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "91000928",
                "display": "Barium Sulfate"
            }
        ],
        "text": "Alergi Barium Sulfate"
    },
    "patient": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "recordedDate": "2023-06-04T08:15:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}"
    }
}},{"name":"Create - For SATUSEHAT","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Rad_SRID_CXR}}"
        },
        {
            "use": "usual",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "ACSN"
                    }
                ]
            },
            "system": "http://sys-ids.kemkes.go.id/acsn/{{Org_id}}",
            "value": "{{ACSN}}"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "363679005",
                    "display": "Imaging"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "24648-8",
                "display": "XR Chest PA upright"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "31243.NP001.AP005",
                "display": "Radiografi Thorax 1 proyeksi (AP/PA/Lateral/Top)"
            }
        ],
        "text": "Pemeriksaan CXR PA"
    },
    "orderDetail": [
        {
            "coding": [
                {
                    "system": "http://dicom.nema.org/resources/ontology/DCM",
                    "code": "DX"
                }
            ],
            "text": "Modality Code: DX"
        },
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/ae-title",
                    "display": "XR0001"
                }
            ]
        },
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/kfa",
                    "code": "91000928",
                    "display": "Barium Sulfate"
                }
            ]
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T08:15:00+00:00",
    "authoredOn": "2023-06-04T08:10:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/10012572188",
            "display": "Dokter Radiologist"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "supportingInfo": [
        {
            "reference": "Observation/{{Observation_Rad1}}"
        },
        {
            "reference": "Procedure/{{Procedure_Rad}}"
        },
        {
            "reference": "AllergyIntolerance/{{AllergyIntolerance_Rad}}"
        }
    ]
}},{"name":"Create - For MWL di dalam DICOM Router","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "{{Rad_SRID_CXR}}"
        },
        {
            "use": "usual",
            "type": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
                        "code": "ACSN"
                    }
                ]
            },
            "system": "http://sys-ids.kemkes.go.id/acsn/{{Org_id}}",
            "value": "{{ACSN}}"
        }
    ],
    "contained": [
        {
            "resourceType": "Patient",
           "id": "P00883356749",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/mrn/{{Org_id}}",
                    "value": "{{mrnPrivate}}"
                }
            ],
            "active": true,
            "name": [
                {
                    "use": "official",
                    "text": "{{Patient_Name}}"
                }
            ],
            "gender": "female",
            "birthDate": "1980-11-19"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "363679005",
                    "display": "Imaging"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "24648-8",
                "display": "XR Chest PA upright"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "31243.NP001.AP005",
                "display": "Radiografi Thorax 1 proyeksi (AP/PA/Lateral/Top)"
            }
        ],
        "text": "Pemeriksaan CXR PA"
    },
    "orderDetail": [
        {
            "coding": [
                {
                    "system": "http://dicom.nema.org/resources/ontology/DCM",
                    "code": "DX"
                }
            ],
            "text": "Modality Code: DX"
        },
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/ae-title",
                    "display": "XR0001"
                }
            ]
        },
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/kfa",
                    "code": "91000928",
                    "display": "Barium Sulfate"
                }
            ]
        }
    ],
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T08:15:00+00:00",
    "authoredOn": "2023-06-04T08:10:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/10012572188",
            "display": "Dokter Radiologist"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "supportingInfo": [
        {
            "reference": "Observation/{{Observation_Rad1}}"
        },
        {
            "reference": "Procedure/{{Procedure_Rad}}"
        },
        {
            "reference": "AllergyIntolerance/{{AllergyIntolerance_Rad}}"
        }
    ]
}},{"name":"CXR","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
            "value": "O111111"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "imaging",
                    "display": "Imaging"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "24648-8",
                "display": "XR Chest PA upright"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T08:15:00+00:00",
    "issued": "2023-06-04T08:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/10012572188",
            "display": "Dokter Radiologist"
        }
    ],
    "valueString": "Left upper and middle lung zones show reticulonodular opacities.\nThe left apical lung zone shows a cavitary lesion( active TB).\nLeft apical pleural thickening\nMild mediastinum widening is noted\nNormal heart size.\nFree costophrenic angles.",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Rad}}"
        }
    ],
    "derivedFrom": [
        {
            "reference": "ImagingStudy/{{ImagingStudy_id}}"
        }
    ]
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/rad",
            "use": "official",
            "value": "52343522"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
                    "code": "RAD",
                    "display": "Radiology"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "24648-8",
                "display": "XR Chest PA upright"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T08:15:00+00:00",
    "issued": "2023-06-04T08:15:00+00:00",
    "performer": [
        {
            "reference": "Practitioner/10012572188",
            "display": "Dokter Radiologist"
        },
        {
            "reference": "Organization/{{Org_id}}"
        }
    ],
    "imagingStudy": [
        {
            "reference": "ImagingStudy/{{ImagingStudy_id}}"
        }
    ],
    "result": [
        {
            "reference": "Observation/{{Observation_Rad}}"
        }
    ],
    "basedOn": [
        {
            "reference": "ServiceRequest/{{ServiceRequest_Rad}}"
        }
    ],
    "conclusion": "Tidak ada kelainan dari gejala DB"
}}]},{"id":"penilaian-klinis-rasional-klinis","group":"Diagnosis","category":"Penilaian klinis","kind":"","name":"Rasional Klinis","source":"Postman Pelayanan Rawat Jalan","path":"11. Rasional Klinis","summary":"Satu pemeriksaan utuh. Resource: ClinicalImpression.","resources":[{"name":"Rasional Klinis","resourceType":"ClinicalImpression","body":{
    "resourceType": "ClinicalImpression",
    "status": "completed",
    "code": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000056",
                "display": "Rasional Klinis"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T08:30:00+00:00",
    "date": "2023-06-04T08:30:00+00:00",
    "assessor": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "investigation": [
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "271336007",
                        "display": "Examination / signs"
                    }
                ]
            },
            "item": [
                {
                    "reference": "Observation/{{Observation_Kuantitatif}}",
                    "display": "Hasil Pemeriksaan Penunjang Laboratorium"
                }
            ]
        }
    ],
    "summary": "Pasien datang dengan keluhan utama demam menggigil disertai sakit kepala. Hasil pemeriksaan penunjang mengarah pada kemungkinan pasien menderita Demam Berdarah"
}}]},{"id":"diagnosis-diagnosis","group":"Diagnosis","category":"Diagnosis","kind":"","name":"Diagnosis","source":"Postman Pelayanan Rawat Jalan","path":"12. Diagnosis","summary":"Satu pemeriksaan utuh. Resource: Condition, Resource.","resources":[{"name":"Primary Dengue","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "encounter-diagnosis",
                    "display": "Encounter Diagnosis"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-10",
                "code": "A91",
                "display": "Dengue haemorrhagic fever"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "20927009",
                "display": "Dengue hemorrhagic fever"
            }
        ],
        "text":"Diagnosis primer Demam Berdarah (DHF)"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-06-04T08:30:00+00:00",
    "recordedDate": "2023-06-04T08:30:00+00:00",
    "stage": [
        {
            "assessment": [
                {
                    "reference": "ClinicalImpression/{{Rasional_Klinis}}"
                }
            ]
        }
    ]
}},{"name":"Secondary DM Tipe-2","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "encounter-diagnosis",
                    "display": "Encounter Diagnosis"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-10",
                "code": "E11.9",
                "display": "Type 2 diabetes mellitus, Type 2 diabetes mellitus"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "44054006",
                "display": "Diabetes mellitus type 2"
            }
        ],
        "text": "Diagnosis Sekunder Diabetes Mellitus tipe 2"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-06-04T08:30:00+00:00",
    "recordedDate": "2023-06-04T08:30:00+00:00",
    "stage": [
        {
            "assessment": [
                {
                    "reference": "ClinicalImpression/{{Rasional_Klinis}}"
                }
            ]
        }
    ]
}}]},{"id":"penilaian-klinis-penilaian-risiko","group":"Diagnosis","category":"Penilaian klinis","kind":"","name":"Penilaian Risiko","source":"Postman Pelayanan Rawat Jalan","path":"13. Penilaian Risiko","summary":"Satu pemeriksaan utuh. Resource: RiskAssessment, Resource.","resources":[{"name":"Penilaian Risiko","resourceType":"RiskAssessment","body":{
    "resourceType": "RiskAssessment",
    "status": "final",
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "709510001",
                "display": "Assessment of risk for disease"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "condition": {
        "reference": "Condition/{{Diagnosis_Primer}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Condition_KeluhanUtama}}"
        }
    ],
    "prediction": [
        {
            "outcome": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "409678004",
                        "display": "Dengue hemorrhagic fever, grade III"
                    }
                ]
            },
            "probabilityDecimal": 0.2
        }
    ],
    "mitigation": "Perlu diberikan infus untuk mencegah DB semakin parah"
}}]},{"id":"tindakan-diagnostik-ekg","group":"Tindakan","category":"Tindakan","kind":"","name":"Diagnostik - EKG","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Diagnostik - EKG","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, Procedure, Observation.","resources":[{"name":"EKG","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "101010"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "TK000028",
                    "display": "Diagnostic procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "89.52",
                "display": "Electrocardiogram"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "10925.PC002",
                "display": "EKG (Elektrokardiografi), Dewasa"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T09:30:00+00:00",
    "authoredOn": "2023-06-04T09:30:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ]
}},{"name":"EKG","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_EKG}}"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur Diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "89.52",
                "display": "Electrocardiogram"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "29303009",
                "display": "Electrocardiographic procedure"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "end": "2023-06-04T09:30:00+00:00",
        "start": "2023-06-04T09:30:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "usedCode": [
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/kfa",
                    "code": "33999999",
                    "display": "Alat EKG merk X"
                }
            ]
        }
    ]
}},{"name":"EKG","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_EKG}}"
        }
    ],
    "partOf": [
        {
            "reference": "Procedure/{{Procedure_EKG}}"
        }
    ],
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "procedure",
                    "display": "Procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "34534-8",
                "display": "12 lead EKG panel"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        }
    ],
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T09:30:00+00:00",
    "issued": "2023-06-04T09:30:00+00:00",
    "component": [
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "426783006",
                        "display": "Electrocardiogram: sinus rhythm"
                    }
                ]
            },
            "valueBoolean": false
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "164889003",
                        "display": "Electrocardiographic atrial fibrillation"
                    }
                ]
            },
            "valueBoolean": true
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "76388001",
                        "display": "ST segment elevation"
                    }
                ]
            },
            "valueBoolean": true
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "26141007",
                        "display": "ST segment depression"
                    }
                ]
            },
            "valueBoolean": true
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "59931005",
                        "display": "Inverted T wave"
                    }
                ]
            },
            "valueBoolean": true
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "164873001",
                        "display": "Electrocardiographic left ventricle hypertrophy"
                    }
                ]
            },
            "valueBoolean": true
        }
    ],
    "valueString": "Hasil pemeriksaan EKG menunjukkan adanya gangguan pada jantung"
}}]},{"id":"tindakan-diagnostik-ekokardiografi","group":"Tindakan","category":"Tindakan","kind":"","name":"Diagnostik - Ekokardiografi","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Diagnostik - Ekokardiografi","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, Procedure, Observation.","resources":[{"name":"Ekokardiografi","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "101010"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "TK000028",
                    "display": "Diagnostic procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "37.28",
                "display": "Intracardial echocardiography"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "11869",
                "display": "Intra Cardiac Echocardiography"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T09:30:00+00:00",
    "authoredOn": "2023-06-04T09:30:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ]
}},{"name":"Ekokardiografi","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_Eko}}"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur Diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "37.28",
                "display": "Intracardial echocardiography"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "40701008",
                "display": "Echocardiography"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "end": "2023-06-04T09:30:00+00:00",
        "start": "2023-06-04T09:30:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "usedCode": [
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/kfa",
                    "code": "33999999",
                    "display": "Alat Ekokardiografi merk X"
                }
            ]
        }
    ]
}},{"name":"Ekokardiografi","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "status": "final",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_Eko}}"
        }
    ],
    "partOf": [
        {
            "reference": "Procedure/{{Procedure_Eko}}"
        }
    ],
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/observation-category",
                    "code": "procedure",
                    "display": "Procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "40701008",
                "display": "Echocardiography"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        }
    ],
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T09:30:00+00:00",
    "issued": "2023-06-04T09:30:00+00:00",
    "component": [
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "70822001",
                        "display": "Cardiac ejection fraction, function"
                    }
                ]
            },
            "valueQuantity": {
                "value": 40,
                "unit": "%",
                "system": "http://unitsofmeasure.org",
                "code": "%"
            }
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                        "code": "OC000132",
                        "display": "Left Ventricular Hypertrophy (LVH) Konsentrik"
                    }
                ]
            },
            "valueBoolean": true
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                        "code": "OC000134",
                        "display": "Left Ventricular Hypertrophy (LVH) Eksentrik"
                    }
                ]
            },
            "valueBoolean": false
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "18024-0",
                        "display": "Left atrial Diameter anterior-posterior systole by US.M-mode"
                    }
                ]
            },
            "valueQuantity": {
                "value": 45,
                "unit": "mm",
                "system": "http://unitsofmeasure.org",
                "code": "mm"
            }
        },
        {
            "code": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "3545003",
                        "display": "Diastolic dysfunction"
                    }
                ]
            },
            "valueBoolean": true
        }
    ],
    "valueString": "Hasil pemeriksaan Ekokardiografi menunjukkan adanya gangguan pada jantung"
}}]},{"id":"tindakan-terapetik-nebulisasi","group":"Tindakan","category":"Tindakan","kind":"","name":"Terapetik - Nebulisasi","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Terapetik - Nebulisasi","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, Procedure.","resources":[{"name":"Nebulisasi","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "101010"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "277132007",
                    "display": "Therapeutic procedure"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "93.94",
                "display": "Respiratory medication administered by nebulizer"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "14614.RB002",
                "display": "Terapi Inhalasi (Nebulizer)"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T09:30:00+00:00",
    "authoredOn": "2023-06-04T09:30:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "note": [
        {
            "text": "Pasien melakukan konseling terkait masalah penyakitnya"
        }
    ]
}},{"name":"Nebulisasi","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_Nebu}}"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "277132007",
                "display": "Therapeutic procedure"
            }
        ],
        "text": "Therapeutic procedure"
    },
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "93.94",
                "display": "Respiratory medication administered by nebulizer"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "56251003",
                "display": "Nebulizer therapy"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}",
        "display": "Tindakan Nebulisasi {{Patient_Name}} pada Selasa tanggal 31 Agustus 2023"
    },
    "performedPeriod": {
        "end": "2023-06-04T09:30:00+00:00",
        "start": "2023-06-04T09:30:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A15.0",
                    "display": "Tuberculosis of lung, confirmed by sputum microscopy with or without culture"
                }
            ]
        }
    ],
    "bodySite": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "74101002",
                    "display": "Both lungs"
                }
            ]
        }
    ],
    "usedCode": [
        {
            "coding": [
                {
                    "system": "http://sys-ids.kemkes.go.id/kfa",
                    "code": "33999999",
                    "display": "Alat Nebulasi merk X"
                }
            ]
        }
    ],
    "note": [
        {
            "text": "Nebulisasi untuk melegakan sesak napas"
        }
    ]
}}]},{"id":"tindakan-konseling","group":"Tindakan","category":"Tindakan","kind":"","name":"Konseling","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Konseling","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, Procedure.","resources":[{"name":"Konseling","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "101010"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "409063005",
                    "display": "Counseling"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "94.4",
                "display": "Other psychotherapy and counselling"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "12017.PC013",
                "display": "Konseling Individu"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T09:30:00+00:00",
    "authoredOn": "2023-06-04T09:30:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "note": [
        {
            "text": "Pasien melakukan konseling terkait masalah penyakitnya"
        }
    ]
}},{"name":"Konseling","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "basedOn": [
        {
            "reference": "ServiceRequest/{{SR_Konseling}}"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "409063005",
                "display": "Counseling"
            }
        ]
    },
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "94.4",
                "display": "Other psychotherapy and counselling"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "445142003",
                "display": "Counseling about disease"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T09:30:00+00:00",
        "end": "2023-06-04T09:30:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "note": [
        {
            "text": "Konseling keresahan pasien karena diagnosis DB"
        }
    ]
}}]},{"id":"tindakan-laporan-operasi","group":"Tindakan","category":"Tindakan","kind":"","name":"Laporan Operasi","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Laporan Operasi","summary":"Satu pemeriksaan utuh. Resource: Composition, Condition, Procedure.","resources":[{"name":"Laporan Operasi","resourceType":"Composition","body":{
  "resourceType": "Composition",
  "status": "final",
  "type": {
    "coding": [
      {
        "system": "http://loinc.org",
        "code": "11504-8",
        "display": "Surgical operation note"
      }
    ]
  },
  "title": "Laporan Operasi Laparoscopic Appendectomy",
  "date": "2024-03-15T01:00:00+00:00",
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "author": [
    {
      "reference": "Practitioner/{{Practitioner_id}}"
    }
  ],
  "attester": [
    {
      "mode": "legal",
      "time": "2024-03-15T01:00:00+00:00",
      "party": {
        "reference": "Practitioner/{{Practitioner_id}}"
      }
    }
  ],
  "custodian": {
    "reference": "Organization/{{Org_id}}"
  },
  "event": [
    {
      "code": [
        {
          "coding": [
            {
              "system": "http://snomed.info/sct",
              "code": "6025007",
              "display": "Laparoscopic appendectomy"
            }
          ]
        }
      ],
      "period": {
        "start": "2024-03-15T01:00:00+00:00",
        "end": "2024-03-15T01:30:00+00:00"
      }
    }
  ],
  "section": [
    {
      "title": "Allergies and Intolerances Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "48765-2",
            "display": "Allergies and adverse reactions Document"
          }
        ]
      },
      "entry": [
        {
          "reference": "AllergyIntolerance/{{AllergyIntolerance_id}}"
        }
      ]
    },
    {
      "title": "Anesthesia Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59774-0",
            "display": "Anesthesia"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Conscious sedation with propofol 200 mg IV</div>"
      }
    },
    {
      "title": "Complications Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "55109-3",
            "display": "Complications Document"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Asthmatic symptoms while under general anesthesia</div>"
      },
      "entry": [
        {
          "reference": "Condition/{{Condition_komplikasi_id}}"
        }
      ]
    },
    {
      "title": "Preoperative Diagnosis Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "10219-4",
            "display": "Surgical operation note preoperative diagnosis Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Appendicitis</div>"
      }
    },
    {
      "title": "Operative Note Surgical Procedure Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "10223-6",
            "display": "Surgical operation note surgical procedure Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Laparoscopic Appendectomy</div>"
      }
    },
    {
      "title": "Planned Procedure Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59772-4",
            "display": "Planned procedure"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Colonoscopy</div>"
      }
    },
    {
      "title": "Procedure Indications Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59768-2",
            "display": "Procedure indications [Interpretation] Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The procedure is performed for screening in a low risk</div>"
      }
    },
    {
      "title": "Procedure Description Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "29554-3",
            "display": "Procedure Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The patient was brought to the operating room, placed in the supine position, and general anesthesia was induced. A detailed technical narrative of a laparoscopic appendectomy from initial incision to placement of any dressings follows.</div>"
      }
    },
    {
      "title": "Procedure Estimated Blood Loss Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59770-8",
            "display": "Procedure estimated blood loss Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Minimal</div>"
      }
    },
    {
      "title": "Procedure Findings Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59776-5",
            "display": "Procedure findings Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">A 6 mm sessile polyp was found in the ascending colon and removed by snare, no cautery. Bleeding was controlled. </div>"
      },
      "entry": [
        {
          "reference": "Condition/{{Condition_finding_id}}"
        }
      ]
    },
    {
      "title": "Procedure Specimens Taken Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59773-2",
            "display": "Procedure specimens taken Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Ascending colon polyp</div>"
      }
    },
    {
      "title": "Operative Note Fluids Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "10216-0",
            "display": "Operative Note Fluids"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">250 ML Ringers Lactate</div>"
      }
    },
    {
      "title": "Surgical Drains Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "11537-8",
            "display": "Surgical Drains"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Penrose drain placed</div>"
      }
    },
    {
      "title": "Procedure Implants Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59771-6",
            "display": "Procedure implants Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">No implants were placed</div>"
      }
    },
    {
      "title": "Procedure Disposition Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "59775-7",
            "display": "Procedure disposition Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The patient was taken to the Endoscopy Recovery Unit in stable condition.</div>"
      }
    },
    {
      "title": "Postoperative Diagnosis Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "10218-6",
            "display": "Surgical operation note postoperative diagnosis Narrative"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Appendicitis with periappendiceal abscess</div>"
      }
    },
    {
      "title": "Plan of Treatment Section",
      "code": {
        "coding": [
          {
            "system": "http://loinc.org",
            "code": "18776-5",
            "display": "Plan of care note"
          }
        ]
      },
      "text": {
        "status": "generated",
        "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Planned Activity Colonoscopy in the Period 07/07/2024</div>"
      }
    }
  ]
}},{"name":"Komplikasi Bronchospasm","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "encounter-diagnosis",
                    "display": "Encounter Diagnosis"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-10",
                "code": "J98.0",
                "display": "Diseases of bronchus, not elsewhere classified"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "4386001",
                "display": "Bronchospasm"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-07-04T08:40:00+00:00",
    "recordedDate": "2023-07-04T08:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    }
}},{"name":"Temuan Polip 6mm","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "encounter-diagnosis",
                    "display": "Encounter Diagnosis"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-10",
                "code": "K63.5",
                "display": "Polyp of colon"
            },
            {
                "system": "http://snomed.info/sct",
                "code": "68496003",
                "display": "Polyp of colon"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "onsetDateTime": "2023-07-04T08:40:00+00:00",
    "recordedDate": "2023-07-04T08:40:00+00:00",
    "recorder": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "note": [
        {
            "text": "Polip sesil 6 mm di kolon asenden diangkat dengan menggunakan snare, tanpa kauterisasi. "
        }
    ]
}},{"name":"Appendectomy","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "TK000028",
                "display": "Diagnostic procedure"
            }
        ],
        "text": "Prosedur Diagnostik"
    },
    "code": {
        "coding": [
            {
                "system": "http://hl7.org/fhir/sid/icd-9-cm",
                "code": "47.01",
                "display": "Laparascopic appendectomy"
            },
            {
                "system": "http://snomed.info/sct",
              "code": "6025007",
              "display": "Laparoscopic appendectomy"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-07-04T09:45:00+00:00",
        "end": "2023-07-04T13:00:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ]
}}]},{"id":"tindakan-laporan-tindakan","group":"Tindakan","category":"Tindakan","kind":"","name":"Laporan Tindakan","source":"Postman Pelayanan Rawat Jalan","path":"14. Tindakan/Prosedur Medis / Laporan Tindakan","summary":"Satu pemeriksaan utuh. Resource: Composition.","resources":[{"name":"Laporan Tindakan","resourceType":"Composition","body":{
    "resourceType": "Composition",
    "status": "final",
    "type": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "28570-0",
                "display": "Procedure note"
            }
        ]
    },
    "title": "Laporan Tindakan",
    "date": "2025-12-10T09:00:00+00:00",
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "author": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        }
    ],
    "attester": [
        {
            "mode": "legal",
            "time": "2025-12-10T09:10:14Z",
            "party": {
                "reference": "Practitioner/{{Practitioner_id}}"
            }
        }
    ],
    "custodian": {
        "reference": "Organization/{{Org_id}}"
    },
    "event": [
        {
            "code": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "73761001",
                            "display": "Colonoscopy"
                        }
                    ]
                }
            ],
            "period": {
                "start": "2024-03-15T01:00:00+00:00",
                "end": "2024-03-15T01:30:00+00:00"
            }
        }
    ],
    "section": [
        {
            "title": "Allergies and Intolerances Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "48765-2",
                        "display": "Allergies and adverse reactions Document"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "AllergyIntolerance/{{AllergyIntolerance_id}}"
                }
            ]
        },
        {
            "title": "Anesthesia Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59774-0",
                        "display": "Anesthesia"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Conscious sedation with propofol 200 mg IV</div>"
            }
        },
        {
            "title": "Assessment Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "51848-0",
                        "display": "Evaluation note"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Obesity, Uncontrolled,  brittle Type II diabetic, Shortness of breath, mild wheezing, Pressure ulder on left knee </div>"
            }
        },
        {
            "title": "Assessment and Plan Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "51847-2",
                        "display": "Evaluation + Plan note"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Recurrent GI bleed of unknown etiology; hypotension perhaps secondary to this but as likely secondary to polypharmacy, Acute on chronic anemia secondary to #1.Azotemia, acute renal failure with volume loss secondary tom#1 Hyperkalemia secondary to #3 and on ACE and K+ supplement. Other chronic diagnoses as noted above, currently stable.</div>"
            }
        },
        {
            "title": "Procedure Description Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "29554-3",
                        "display": "Procedure Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The patient was brought to the operating room, placed in the supine position, and general anesthesia was induced. A detailed technical narrative of a laparoscopic appendectomy from initial incision to placement of any dressings follows.</div>"
            }
        },
        {
            "title": "Procedure Indications Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59768-2",
                        "display": "Procedure indications [Interpretation] Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The procedure is performed for screening in a low risk</div>"
            }
        },
        {
            "title": "Planned Procedure Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59772-4",
                        "display": "Planned procedure"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Colonoscopy </div>"
            }
        },
        {
            "title": "Procedure Disposition Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59775-7",
                        "display": "Procedure disposition Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">The patient was taken to the Endoscopy Recovery Unit in stable condition.</div>"
            }
        },
        {
            "title": "Procedure Estimated Blood Loss Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59770-8",
                        "display": "Procedure estimated blood loss Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Minimal</div>"
            }
        },
        {
            "title": "Procedure Findings Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59776-5",
                        "display": "Procedure findings Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">A 6 mm sessile polyp was found in the ascending colon and removed by snare, no cautery. Bleeding was controlled. Moderate diverticulosis and hemorrhoids were incidentally noted.</div>"
            },
            "entry": [
                {
                    "reference": "Condition/{{Condition_finding_id}}"
                }
            ]
        },
        {
            "title": "Procedure Implants Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59771-6",
                        "display": "Procedure implants Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">No implants were placed</div>"
            }
        },
        {
            "title": "Procedure Specimens Taken Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59773-2",
                        "display": "Procedure specimens taken Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Ascending colon polyp</div>"
            }
        },
        {
            "title": "Postprocedure Diagnosis Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "59769-0",
                        "display": "Postprocedure diagnosis Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Sigmoid diverticulosis, moderate, Internal hemorrhoids, Colon polyp, 6mm, ascending colon </div>"
            }
        },
        {
            "title": "Chief Complaint and Reason for Visit Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "46239-0",
                        "display": "Chief complaint+Reason for visit Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Cramping, bloating, and constipation </div>"
            }
        },
        {
            "title": "Chief Complaint Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10154-3",
                        "display": "Chief complaint Narrative - Reported"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Dark Stools </div>"
            }
        },
        {
            "title": "Complications Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "55109-3",
                        "display": "Complications Document"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">Asthmatic symptoms while under general anesthesia.</div>"
            }
        },
        {
            "title": "Family History Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10157-6",
                        "display": "History of family member diseases Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Ayah memiliki penyakit Myocardial Infarction(cause of Death) pada usia 57 tahun </div>"
            }
        },
        {
            "title": "Past Medical History Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "11348-0",
                        "display": "History of Past illness Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Asthma saat masih anak-anak </div>"
            },
            "entry": [
                {
                    "reference": "Condition/{{RiwayatPenyakitTerdahulu_id}}"
                }
            ]
        },
        {
            "title": "History of Present Illness Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10164-2",
                        "display": "History of Present illness Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">\n                <p>This patient was only recently discharged for a recurrent GI bleed as\n                                described below. </p>\n                <p>He presented to the ER today c/o a dark stool yesterday but a normal\n                                brown stool today. On exam he was hypotensive in the 80?s resolved\n                                after .... .... .... </p>\n                <p>Lab at discharge: Glucose 112, BUN 16, creatinine 1.1, electrolytes\n                                normal. H. pylori antibody pending. Admission hematocrit 16%,\n                                discharge hematocrit 29%. WBC 7300, platelet count 256,000.\n                                Urinalysis normal. Urine culture: No growth. INR 1.1, PTT 40. </p>\n                <p>He was transfused with 6 units of packed red blood cells with ....\n                                .... .... </p>\n                <p>GI evaluation 12 September: Colonoscopy showed single red clot in\n                                .... ........ </p>\n            </div>"
            },
            "entry": [
                {
                    "reference": "Condition/{{RiwayatPenyakitSekarang_id}}"
                }
            ]
        },
        {
            "title": "Medical (General) History Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "11329-0",
                        "display": "History general Narrative - Reported"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">\n                <p>Stomach cramps</p>\n            </div>"
            }
        },
        {
            "title": "Medication Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10160-0",
                        "display": "History of Medication use Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Paracetamol 120 mg/5 mL Sirup (CASETAMOL) </div>"
            },
            "entry": [
                {
                    "reference": "MedicationStatement/{{MedicationStatement_id2}}"
                }
            ]
        },
        {
            "title": "Physical Exam Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "29545-1",
                        "display": "Physical findings Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Normal to inspection and palpation, without tenderness </div>"
            }
        },
        {
            "title": "Plan of Treatment Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "18776-5",
                        "display": "Plan of care note"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Colonoscopy </div>"
            }
        },
        {
            "title": "Procedures Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "47519-4",
                        "display": "History of Procedures Document"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Appendectomy (Procedure)</div>"
            },
            "entry": [
                {
                    "reference": "Procedure/{{Procedure_Appendectomy_id}}"
                }
            ]
        },
        {
            "title": "Reason for Visit Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "29299-5",
                        "display": "Reason for visit"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\">\n                <p>Tenderness of lower abdomen</p>\n            </div>"
            }
        },
        {
            "title": "Review of Systems Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10187-3",
                        "display": "Review of systems"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> Patient denies recent history of fever or malaise. Positive for weakness and shortness of breath. Several episodes of abdominal tenderness. No recent headaches. Positive for osteoarthritis in hips, knees and hands. </div>"
            }
        },
        {
            "title": "Social History Section",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "29762-2",
                        "display": "Social history Narrative"
                    }
                ]
            },
            "text": {
                "status": "generated",
                "div": "<div xmlns=\"http://www.w3.org/1999/xhtml\"> 1 pack tobacco per day </div>"
            }
        }
    ]
}}]},{"id":"tatalaksana-peresepan-obat","group":"Obat","category":"Tatalaksana","kind":"","name":"Peresepan Obat","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication Terpisah / Peresepan Obat","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest.","resources":[{"name":"Medication","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "123456789"
       }
   ],
   "code": {
       "coding": [
           {
               "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93001019",
               "display": "Rifampicin 150 mg / Isoniazid 75 mg / Pyrazinamide 400 mg / Ethambutol 275 mg Tablet Salut Selaput (KIMIA FARMA)"
           }
       ]
   },
   "status": "active",
   "manufacturer": {
       "reference": "Organization/900001"
   },
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS023",
               "display": "Kaplet Salut Selaput"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000330",
                       "display": "Rifampin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 150,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000328",
                       "display": "Isoniazid"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 75,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000329",
                       "display": "Pyrazinamide"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 400,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000288",
                       "display": "Ethambutol"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 275,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "NC",
                       "display": "Non-compound"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "community",
                    "display": "Community"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_ForRequest}}",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "courseOfTherapyType": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-course-of-therapy",
                "code": "continuous",
                "display": "Continuing long term therapy"
            }
        ]
    },
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418577003",
                            "display": "Take at regular intervals. Complete the prescribed course unless otherwise directed"
                        }
                    ]
                }
            ],
            "patientInstruction": "4 tablet perhari, diminum setiap hari tanpa jeda sampai prose pengobatan berakhir",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 4,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-22T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 120,
            "unit": "TAB",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "TAB"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}}]},{"id":"tatalaksana-pengkajian-resep","group":"Obat","category":"Tatalaksana","kind":"","name":"Pengkajian Resep","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication Terpisah / Pengkajian Resep","summary":"Satu pemeriksaan utuh. Resource: QuestionnaireResponse.","resources":[{"name":"QuestionnaireResponse - Pengkajian Resep","resourceType":"QuestionnaireResponse","body":{
    "resourceType": "QuestionnaireResponse",
    "questionnaire": "https://fhir.kemkes.go.id/Questionnaire/Q0007",
    "status": "completed",
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authored": "2023-06-04T10:00:00+00:00",
    "author": {
        "reference": "Practitioner/N10000003",
        "display": "Apoteker Miller"
    },
    "source": {
        "reference": "Patient/{{Patient_id}}"
    },
    "item": [
        {
            "linkId": "1",
            "text": "Persyaratan Administrasi",
            "item": [
                {
                    "linkId": "1.1",
                    "text": "Apakah nama, umur, jenis kelamin, berat badan dan tinggi badan pasien sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.2",
                    "text": "Apakah nama, nomor ijin, alamat dan paraf dokter sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.3",
                    "text": "Apakah tanggal resep sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.4",
                    "text": "Apakah ruangan/unit asal resep sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                }
            ]
        },
        {
            "linkId": "2",
            "text": "Persyaratan Farmasetik",
            "item": [
                {
                    "linkId": "2.1",
                    "text": "Apakah nama obat, bentuk dan kekuatan sediaan sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "2.2",
                    "text": "Apakah dosis dan jumlah obat sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "2.3",
                    "text": "Apakah stabilitas obat sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "2.4",
                    "text": "Apakah aturan dan cara penggunaan obat sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                }
            ]
        },
        {
            "linkId": "3",
            "text": "Persyaratan Klinis",
            "item": [
                {
                    "linkId": "3.1",
                    "text": "Apakah ketepatan indikasi, dosis, dan waktu penggunaan obat sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "3.2",
                    "text": "Apakah terdapat duplikasi pengobatan?",
                    "answer": [
                        {
                            "valueBoolean": false
                        }
                    ]
                },
                {
                    "linkId": "3.3",
                    "text": "Apakah terdapat alergi dan reaksi obat yang tidak dikehendaki (ROTD)?",
                    "answer": [
                        {
                            "valueBoolean": false
                        }
                    ]
                },
                {
                    "linkId": "3.4",
                    "text": "Apakah terdapat kontraindikasi pengobatan?",
                    "answer": [
                        {
                            "valueBoolean": false
                        }
                    ]
                },
                {
                    "linkId": "3.5",
                    "text": "Apakah terdapat dampak interaksi obat?",
                    "answer": [
                        {
                            "valueBoolean": false
                        }
                    ]
                }
            ]
        },
        {
            "linkId": "4",
            "text": "Resep yang dilakukan pengkajian resep",
            "answer": [
                {
                    "valueReference": {
                       "reference": "MedicationRequest/{{MedicationRequest_id1}}"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-pengeluaran-obat","group":"Obat","category":"Tatalaksana","kind":"","name":"Pengeluaran Obat","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication Terpisah / Pengeluaran Obat","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationDispense.","resources":[{"name":"Medication","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "123456789"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93001019",
               "display": "Rifampicin 150 mg / Isoniazid 75 mg / Pyrazinamide 400 mg / Ethambutol 275 mg Tablet Salut Selaput (KIMIA FARMA)"
            }
        ]
    },
    "status": "active",
    "manufacturer": {
        "reference": "Organization/900001"
    },
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS023",
                "display": "Kaplet Salut Selaput"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000330",
                        "display": "Rifampin"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 150,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000328",
                        "display": "Isoniazid"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 75,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000329",
                        "display": "Pyrazinamide"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 400,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000288",
                        "display": "Ethambutol"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 275,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "community",
                "display": "Community"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_ForDispense}}",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{MedicationRequest_id1}}"
        }
    ],
    "quantity": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "TAB",
        "value": 120
    },
    "daysSupply": {
        "value": 30,
        "unit": "Day",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418577003",
                            "display": "Take at regular intervals. Complete the prescribed course unless otherwise directed"
                        }
                    ]
                }
            ],
            "patientInstruction": "4 tablet perhari, diminum setiap hari tanpa jeda sampai prose pengobatan berakhir",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 4,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-peresepan-obat-2","group":"Obat","category":"Tatalaksana","kind":"","name":"Peresepan Obat","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication di-contained / Peresepan Obat","summary":"Satu pemeriksaan utuh. Resource: MedicationRequest.","resources":[{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93000374",
                        "display": "Ringer Lactate (NATURA LABORATORIA PRIMA, 500 mL)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/90000001"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS035",
                        "display": "Infus"
                    }
                ]
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000568",
                                "display": "Calcium Chloride, Dihydration"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.1,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000171",
                                "display": "Sodium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 1.55,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000265",
                                "display": "Sodium Lactate"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 3,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000198",
                                "display": "Potassium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.15,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "#123456789",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-06-04T10:00:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "courseOfTherapyType": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-course-of-therapy",
                "code": "acute",
                "display": "Short course (acute) therapy"
            }
        ]
    },
    "dosageInstruction": [
        {
            "sequence": 1,
            "patientInstruction": "1 botol per 8 jam",
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 8,
                    "periodUnit": "h"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "P",
                        "display": "Parenteral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "Bottle - unit of product usage",
                        "system": "http://snomed.info/sct",
                        "code": "419672006"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 8,
            "unit": "hour",
            "system": "http://unitsofmeasure.org",
            "code": "h"
        },
        "validityPeriod": {
            "start": "2023-06-04T10:00:00+00:00",
            "end": "2023-06-05T10:00:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "unit": "Bottle - unit of product usage",
            "system": "http://snomed.info/sct",
            "code": "419672006"
        },
        "expectedSupplyDuration": {
            "value": 8,
            "unit": "hour",
            "system": "http://unitsofmeasure.org",
            "code": "h"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}}]},{"id":"tatalaksana-pengkajian-resep-2","group":"Obat","category":"Tatalaksana","kind":"","name":"Pengkajian Resep","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication di-contained / Pengkajian Resep","summary":"Satu pemeriksaan utuh. Resource: QuestionnaireResponse.","resources":[{"name":"QuestionnaireResponse - Pengkajian Resep","resourceType":"QuestionnaireResponse","body":{
    "resourceType": "QuestionnaireResponse",
    "questionnaire": "https://fhir.kemkes.go.id/Questionnaire/Q0007",
    "status": "completed",
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authored": "2023-06-04T10:00:00+00:00",
    "author": {
        "reference": "Practitioner/N10000003",
        "display": "Apoteker Miller"
    },
    "source": {
        "reference": "Patient/{{Patient_id}}"
    },
    "item": [
        {
            "linkId": "1",
            "text": "Persyaratan Administrasi",
            "item": [
                {
                    "linkId": "1.1",
                    "text": "Apakah nama, umur, jenis kelamin, berat badan dan tinggi badan pasien sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.2",
                    "text": "Apakah nama, nomor ijin, alamat dan paraf dokter sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.3",
                    "text": "Apakah tanggal resep sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "1.4",
                    "text": "Apakah ruangan/unit asal resep sudah sesuai?",
                    "answer": [
                        {
                            "valueCoding": {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                "code": "OV000052",
                                "display": "Sesuai"
                            }
                        }
                    ]
                },
                {
                    "linkId": "2",
                    "text": "Persyaratan Farmasetik",
                    "item": [
                        {
                            "linkId": "2.1",
                            "text": "Apakah nama obat, bentuk dan kekuatan sediaan sudah sesuai?",
                            "answer": [
                                {
                                    "valueCoding": {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                        "code": "OV000052",
                                        "display": "Sesuai"
                                    }
                                }
                            ]
                        },
                        {
                            "linkId": "2.2",
                            "text": "Apakah dosis dan jumlah obat sudah sesuai?",
                            "answer": [
                                {
                                    "valueCoding": {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                        "code": "OV000052",
                                        "display": "Sesuai"
                                    }
                                }
                            ]
                        },
                        {
                            "linkId": "2.3",
                            "text": "Apakah stabilitas obat sudah sesuai?",
                            "answer": [
                                {
                                    "valueCoding": {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                        "code": "OV000052",
                                        "display": "Sesuai"
                                    }
                                }
                            ]
                        },
                        {
                            "linkId": "2.4",
                            "text": "Apakah aturan dan cara penggunaan obat sudah sesuai?",
                            "answer": [
                                {
                                    "valueCoding": {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                        "code": "OV000052",
                                        "display": "Sesuai"
                                    }
                                }
                            ]
                        }
                    ]
                },
                {
                    "linkId": "3",
                    "text": "Persyaratan Klinis",
                    "item": [
                        {
                            "linkId": "3.1",
                            "text": "Apakah ketepatan indikasi, dosis, dan waktu penggunaan obat sudah sesuai?",
                            "answer": [
                                {
                                    "valueCoding": {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/clinical-term",
                                        "code": "OV000052",
                                        "display": "Sesuai"
                                    }
                                }
                            ]
                        },
                        {
                            "linkId": "3.2",
                            "text": "Apakah terdapat duplikasi pengobatan?",
                            "answer": [
                                {
                                    "valueBoolean": false
                                }
                            ]
                        },
                        {
                            "linkId": "3.3",
                            "text": "Apakah terdapat alergi dan reaksi obat yang tidak dikehendaki (ROTD)?",
                            "answer": [
                                {
                                    "valueBoolean": false
                                }
                            ]
                        },
                        {
                            "linkId": "3.4",
                            "text": "Apakah terdapat kontraindikasi pengobatan?",
                            "answer": [
                                {
                                    "valueBoolean": false
                                }
                            ]
                        },
                        {
                            "linkId": "3.5",
                            "text": "Apakah terdapat dampak interaksi obat?",
                            "answer": [
                                {
                                    "valueBoolean": false
                                }
                            ]
                        }
                    ]
                },
                {
                    "linkId": "4",
                    "text": "Resep yang dilakukan pengkajian resep",
                    "answer": [
                        {
                            "valueReference": {
                                "reference": "MedicationRequest/{{MedicationRequest_id2}}"
                            }
                        }
                    ]
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-pengeluaran-obat-2","group":"Obat","category":"Tatalaksana","kind":"","name":"Pengeluaran Obat","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication di-contained / Pengeluaran Obat","summary":"Satu pemeriksaan utuh. Resource: MedicationDispense.","resources":[{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93000374",
                        "display": "Ringer Lactate (NATURA LABORATORIA PRIMA, 500 mL)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/90000001"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS035",
                        "display": "Infus"
                    }
                ]
            },
            "batch": {
                "lotNumber": "1625042A",
                "expirationDate": "2025-07-28"
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000568",
                                "display": "Calcium Chloride, Dihydration"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.1,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000171",
                                "display": "Sodium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 1.55,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000265",
                                "display": "Sodium Lactate"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 3,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000198",
                                "display": "Potassium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.15,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "#123456789",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{MedicationRequest_id2}}"
        }
    ],
    "quantity": {
        "value": 1,
        "unit": "Bottle - unit of product usage",
        "system": "http://snomed.info/sct",
        "code": "419672006"
    },
    "daysSupply": {
        "value": 8,
        "unit": "hour",
        "system": "http://unitsofmeasure.org",
        "code": "h"
    },
    "whenPrepared": "2023-06-04T10:00:00+00:00",
    "whenHandedOver": "2023-06-04T10:00:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "patientInstruction": "1 botol per 8 jam",
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 8,
                    "periodUnit": "h"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "P",
                        "display": "Parenteral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-pemberian-obat","group":"Obat","category":"Tatalaksana","kind":"","name":"Pemberian Obat","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Pengiriman Data Terkait Obat / Medication di-contained / Pemberian Obat","summary":"Satu pemeriksaan utuh. Resource: MedicationAdministration.","resources":[{"name":"MedicationAdministration","resourceType":"MedicationAdministration","body":{
    "resourceType": "MedicationAdministration",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93000374",
                        "display": "Ringer Lactate (NATURA LABORATORIA PRIMA, 500 mL)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/90000001"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS035",
                        "display": "Infus"
                    }
                ]
            },
            "batch": {
                "lotNumber": "1625042A",
                "expirationDate": "2025-07-28"
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000568",
                                "display": "Calcium Chloride, Dihydration"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.1,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000171",
                                "display": "Sodium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 1.55,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000265",
                                "display": "Sodium Lactate"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 3,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                },
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000198",
                                "display": "Potassium Chloride"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 0.15,
                            "system": "http://unitsofmeasure.org",
                            "code": "g"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "Bottle - unit of product usage",
                            "system": "http://snomed.info/sct",
                            "code": "419672006"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medication-admin-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "#123456789"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectivePeriod": {
        "start": "2023-06-04T10:00:00+00:00",
        "end": "2023-06-04T10:00:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}"
            }
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/reason-medication-given",
                    "code": "b",
                    "display": "Given as Ordered"
                }
            ]
        }
    ],
    "request": {
        "reference": "MedicationRequest/{{MedicationRequest_id1}}"
    },
    "dosage": {
        "site": {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "66480008",
                    "display": "Structure of left forearm"
                }
            ]
        },
        "route": {
            "coding": [
                {
                    "system": "http://www.whocc.no/atc",
                    "code": "P",
                    "display": "Parenteral"
                }
            ]
        },
        "dose": {
            "value": 1,
            "unit": "Bottle - unit of product usage",
            "system": "http://snomed.info/sct",
            "code": "419672006"
        }
    }
}}]},{"id":"tatalaksana-d-t-d","group":"Obat","category":"Tatalaksana","kind":"","name":"d.t.d","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 01. Obat racikan salep per dosis (d.t.d)","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (Request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        }
    ],
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS030",
               "display": "Krim"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000517",
                       "display": "Clobetasol"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 0.75,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000290",
                       "display": "Bacitracin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 500,
                   "system": "http://unitsofmeasure.org",
                   "code": "[IU]"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000291",
                       "display": "Polymyxin B"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 100000,
                   "system": "http://unitsofmeasure.org",
                   "code": "[IU]"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "SD",
                       "display": "Gives of such doses"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b01_ForRequest}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "420162004",
                            "display": "To be spread thinly"
                        }
                    ]
                }
            ],
            "patientInstruction": "Dioleskan tipis-tipis 1-3 kali sehari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "frequencyMax": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "ointment",
                        "display": "Ointment"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "code": "SCOOP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "unit": "scoop",
                        "value": 1
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2023-09-01T03:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "system": "http://terminology.kemkes.go.id/CodeSystem/smallest-logistic-unit",
            "unit": "Pot",
            "code": "MRD000006"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (Dispense)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        }
    ],
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS030",
               "display": "Krim"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000517",
                       "display": "Clobetasol"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 0.75,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000290",
                       "display": "Bacitracin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 500,
                   "system": "http://unitsofmeasure.org",
                   "code": "[IU]"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000291",
                       "display": "Polymyxin B"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 100000,
                   "system": "http://unitsofmeasure.org",
                   "code": "[IU]"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       }
   ],
   "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "SD",
                       "display": "Gives of such doses"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b01_ForDispense}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b01_Request}}"
        }
    ],
    "quantity": {
        "value": 1,
        "system": "http://terminology.kemkes.go.id/CodeSystem/smallest-logistic-unit",
        "unit": "Pot",
        "code": "MRD000006"
    },
    "daysSupply": {
        "value": 30,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "420162004",
                            "display": "To be spread thinly"
                        }
                    ]
                }
            ],
            "patientInstruction": "Dioleskan tipis-tipis 1-3 kali sehari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "frequencyMax": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "code": "SCOOP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "unit": "scoop",
                        "value": 1
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-luar-sekali-pakai-dipakai-malam-hari","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat luar sekali pakai, dipakai malam hari","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 02. Obat luar sekali pakai, dipakai malam hari","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567899"
       }
   ],
   "code": {
       "coding": [
           {
               "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93006729",
               "display": "Permethrin 5% Krim (NUSCAB, 30 g)"
           }
       ]
   },
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS030",
               "display": "Krim"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000325",
                       "display": "Permethrin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 50,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 10,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "SD",
                       "display": "Gives of such doses"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b02_ForRequest}}",
        "display": "{{Medication_3b02_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "Digunakan diseluruh tubuh. Setelah 10 jam, krim permetrin dibersihkan dengan sabun",
            "timing": {
                "repeat": {
                    "count": 1,
                    "when": [
                        "EVE"
                    ]
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "ointment",
                        "display": "ointment"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "OINT",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "OINT"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-22T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "system": "http://snomed.info/sct",
            "unit": "Tube - unit of product usage",
            "code": "418530008"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "123456780"
       }
   ],
   "code": {
       "coding": [
           {
               "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93006729",
               "display": "Permethrin 5% Krim (NUSCAB, 30 g)"
           }
       ]
   },
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS030",
               "display": "Krim"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000325",
                       "display": "Permethrin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 50,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 10,
                   "system": "http://unitsofmeasure.org",
                   "code": "g"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "SD",
                       "display": "Gives of such doses"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b02_ForDispense}}",
        "display": "{{Medication_3b02_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b02_Request}}"
        }
    ],
    "quantity": {
        "value": 1,
        "system": "http://snomed.info/sct",
        "unit": "Tube - unit of product usage",
        "code": "418530008"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "Digunakan diseluruh tubuh. Setelah 10 jam, krim permetrin dibersihkan dengan sabun",
            "timing": {
                "repeat": {
                    "count": 1,
                    "when": [
                        "EVE"
                    ]
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "OINT",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "OINT"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-racikan-minum-dengan-peresepan-d-t-d","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat racikan minum dengan peresepan d.t.d","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 03. Obat racikan minum dengan peresepan d.t.d","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS019",
               "display": "Kapsul"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000260",
                       "display": "Gabapentin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 200,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000150",
                       "display": "Methylprednisolone"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 4,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000107",
                       "display": "Ibuprofen"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 50,
                   "system": "http://unitsofmeasure.org",
                   "code": "mg"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "SD",
                       "display": "Gives of such doses"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b03_ForRequest}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "311504000",
                            "display": "With or after food"
                        }
                    ]
                }
            ],
            "patientInstruction": "3 kali sehari 1 kapsul",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "CAP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "CAP"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-23T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 30,
            "unit": "CAP",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "CAP"
        },
        "expectedSupplyDuration": {
            "value": 10,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS019",
                "display": "Kapsul"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000260",
                        "display": "Gabapentin"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 200,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "CAP"
                }
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000150",
                        "display": "Methylprednisolone"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 4,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "CAP"
                }
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000107",
                        "display": "Ibuprofen"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 50,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "CAP"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "SD",
                        "display": "Gives of such doses"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b03_ForDispense}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b03_Request}}"
        }
    ],
    "quantity": {
        "value": 30,
        "unit": "CAP",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "CAP"
    },
    "daysSupply": {
        "value": 10,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "311504000",
                            "display": "With or after food"
                        }
                    ]
                }
            ],
            "patientInstruction": "3 kali sehari 1 kapsul",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "CAP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "CAP"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-racikan-pembagian-tablet-non-dtd-yang-dimasukkan-ke-dalam-kapsul","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat racikan pembagian tablet (non-dtd) yang dimasukkan ke dalam kapsul","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 04. Obat racikan pembagian tablet (non-dtd) yang dimasukkan ke dalam kapsul","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS019",
               "display": "Kapsul"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93000515",
                       "display": "Diazepam 5 mg Tablet (MERSIFARMA TIRMAKU MERCUSANA)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 15,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93000149",
                       "display": "Methylprednisolone 8 mg Tablet (DEXA MEDICA)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 15,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93009103",
                       "display": "Ibuprofen 200 mg Tablet Salut Selaput (LEXAPROFEN 200)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 4,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "EP",
                       "display": "Divide into equal parts"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b04_ForRequest}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418693002",
                            "display": "Swallowed whole, not chewed"
                        }
                    ]
                }
            ],
            "patientInstruction": "3 kali sehari 1 kapsul ",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "CAP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "CAP"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-23T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 30,
            "unit": "CAP",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "CAP"
        },
        "expectedSupplyDuration": {
            "value": 10,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS019",
               "display": "Kapsul"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93000515",
                       "display": "Diazepam 5 mg Tablet (MERSIFARMA TIRMAKU MERCUSANA)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 15,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93000149",
                       "display": "Methylprednisolone 8 mg Tablet (DEXA MEDICA)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 15,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       },
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "93009103",
                       "display": "Ibuprofen 200 mg Tablet Salut Selaput (LEXAPROFEN 200)"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 4,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "TAB"
               },
               "denominator": {
                   "value": 30,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "CAP"
               }
           }
       }
   ],
      "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "EP",
                       "display": "Divide into equal parts"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b04_ForDispense}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b04_Request}}"
        }
    ],
    "quantity": {
        "value": 30,
        "unit": "CAP",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "CAP"
    },
    "daysSupply": {
        "value": 10,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418693002",
                            "display": "Swallowed whole, not chewed"
                        }
                    ]
                }
            ],
            "patientInstruction": "3 kali sehari 1 kapsul ",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "CAP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "CAP"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-racikan-minum-pulveres-puyer-dengan-peresepan-d-t-d","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat racikan minum pulveres (puyer) dengan peresepan d.t.d","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 05. Obat racikan minum pulveres (puyer) dengan peresepan d.t.d","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS047",
                "display": "Serbuk Oral"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000523",
                        "display": "Chlorpheniramine"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 2,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "POWD"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "SD",
                        "display": "Gives of such doses"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b05_ForRequest}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "417995008",
                            "display": "Dissolve or mix with water before taking"
                        }
                    ]
                }
            ],
            "patientInstruction": "2 kali sehari",
            "timing": {
                "repeat": {
                    "frequency": 2,
                    "period": 1,
                    "periodUnit": "d"
                },
                "code": {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-GTSAbbreviation",
                            "code": "BID",
                            "display": "BID"
                        }
                    ]
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "POWD",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "POWD"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-23T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 10,
            "unit": "POWD",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "POWD"
        },
        "expectedSupplyDuration": {
            "value": 5,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS047",
                "display": "Serbuk Oral"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000523",
                        "display": "Chlorpheniramine"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 2,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "POWD"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "SD",
                        "display": "Gives of such doses"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b05_ForDispense}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b05_Request}}"
        }
    ],
    "quantity": {
        "value": 10,
        "unit": "POWD",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "POWD"
    },
    "daysSupply": {
        "value": 5,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "417995008",
                            "display": "Dissolve or mix with water before taking"
                        }
                    ]
                }
            ],
            "patientInstruction": "2 kali sehari",
            "timing": {
                "repeat": {
                    "frequency": 2,
                    "period": 1,
                    "periodUnit": "d"
                },
                "code": {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-GTSAbbreviation",
                            "code": "BID",
                            "display": "BID"
                        }
                    ]
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "POWD",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "POWD"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-insulin-injeksi-short-acting-sebelum-makan","group":"Obat","category":"Tatalaksana","kind":"","name":"Insulin injeksi short acting sebelum makan","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 06. Insulin injeksi short acting sebelum makan","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001149",
                "display": "Insulin Human Analog (Rapid Acting) 100 IU/mL Injeksi (APIDRA, 3 mL)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS034",
                "display": "Larutan Injeksi"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000185",
                        "display": "Insulin, Regular, Human"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 100,
                    "system": "http://unitsofmeasure.org",
                    "code": "[IU]"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://unitsofmeasure.org",
                    "code": "mL"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b06_ForRequest}}",
        "display": "{{Medication_3b06_ForRequest}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "311501008",
                            "display": "Half to one hour before food"
                        }
                    ]
                }
            ],
            "patientInstruction": "suntik 3 kali sehari 10 Unit sebelum makan",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "AC"
                    ]
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "inj.subcutaneous",
                        "display": "Injection Subcutaneous"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 10,
                        "unit": "IU",
                        "system": "http://unitsofmeasure.org",
                        "code": "[IU]"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-23T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "unit": "Prefilled syringe",
            "code": "MRD000008",
            "system": "http://terminology.kemkes.go.id/CodeSystem/smallest-logistic-unit"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001149",
                "display": "Insulin Human Analog (Rapid Acting) 100 IU/mL Injeksi (APIDRA, 3 mL)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS034",
                "display": "Larutan Injeksi"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000185",
                        "display": "Insulin, Regular, Human"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 100,
                    "system": "http://unitsofmeasure.org",
                    "code": "[IU]"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://unitsofmeasure.org",
                    "code": "mL"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b06_ForDispense}}",
        "display": "{{Medication_3b06_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b06_Request}}"
        }
    ],
    "quantity": {
        "value": 1,
        "unit": "Prefilled syringe",
        "code": "MRD000008",
        "system": "http://terminology.kemkes.go.id/CodeSystem/smallest-logistic-unit"
    },
    "daysSupply": {
        "value": 30,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "311501008",
                            "display": "Half to one hour before food"
                        }
                    ]
                }
            ],
            "patientInstruction": "suntik 3 kali sehari 10 Unit sebelum makan",
            "timing": {
                "repeat": {
                    "frequency": 3,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "AC"
                    ]
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 10,
                        "unit": "IU",
                        "system": "http://unitsofmeasure.org",
                        "code": "[IU]"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-penurunan-dosis-progresif","group":"Obat","category":"Tatalaksana","kind":"","name":"penurunan dosis progresif","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 07. Obat steroid tapering down (penurunan dosis progresif)","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001348",
                "display": "Prednisone 5 mg Tablet (HOLI PHARMA)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS066",
                "display": "Tablet"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000294",
                        "display": "Prednisone"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 5,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b07_ForRequest}}",
        "display": "{{Medication_3b07_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "4 tablet setiap hari untuk 7 hari mulai tanggal 14 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 4,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        },
        {
            "sequence": 2,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "2 tablet setiap hari untuk 7 hari mulai tanggal 22 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 2,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        },
        {
            "sequence": 3,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tablet setiap hari untuk 7 hari mulai tanggal 30 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-07-23T14:27:00+00:00",
            "end": "2024-07-24T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 51,
            "unit": "TAB",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "TAB"
        },
        "expectedSupplyDuration": {
            "value": 21,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001348",
                "display": "Prednisone 5 mg Tablet (HOLI PHARMA)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS066",
                "display": "Tablet"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000294",
                        "display": "Prednisone"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 5,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b07_ForDispense}}",
        "display": "{{Medication_3b07_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b07_Request}}"
        }
    ],
    "quantity": {
        "value": 51,
        "unit": "TAB",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "TAB"
    },
    "daysSupply": {
        "value": 21,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "4 tablet setiap hari untuk 7 hari mulai tanggal 14 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 4,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        },
        {
            "sequence": 2,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "2 tablet setiap hari untuk 7 hari mulai tanggal 22 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 2,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        },
        {
            "sequence": 3,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tablet setiap hari untuk 7 hari mulai tanggal 30 Juni 2023",
            "timing": {
                "repeat": {
                    "boundsPeriod": {
                        "start": "2023-08-31T03:27:00+00:00",
                        "end": "2024-07-29T14:27:00+00:00"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-dosis-tunggal","group":"Obat","category":"Tatalaksana","kind":"","name":"dosis tunggal","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 08. Obat single dose (dosis tunggal)","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93003600",
                "display": "Azithromycin 500 mg Tablet Salut Selaput (ZITHRAX)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS023",
                "display": "Kaplet Salut Selaput"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000235",
                        "display": "Azithromycin"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 500,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b08_ForRequest}}",
        "display": "{{Medication_3b08_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-07-23T14:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "419303009",
                            "display": "With plenty of water"
                        }
                    ]
                }
            ],
            "patientInstruction": "Azitromisin 1 g single dose",
            "timing": {
                "repeat": {
                    "count": 1
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 2,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-07-23T14:27:00+00:00",
            "end": "2023-07-24T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 2,
            "unit": "TAB",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "TAB"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93003600",
                "display": "Azithromycin 500 mg Tablet Salut Selaput (ZITHRAX)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS023",
                "display": "Kaplet Salut Selaput"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000235",
                        "display": "Azithromycin"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 500,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "TAB"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b08_ForDispense}}",
        "display": "{{Medication_3b08_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b08_Request}}"
        }
    ],
    "quantity": {
        "value": 2,
        "unit": "TAB",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "TAB"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "419303009",
                            "display": "With plenty of water"
                        }
                    ]
                }
            ],
            "patientInstruction": "Azitromisin 1 g single dose",
            "timing": {
                "repeat": {
                    "count": 1
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 2,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-tetes-mata","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat tetes mata","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 09. Obat tetes mata","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
   "code": {
       "coding": [
           {
               "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93000299",
               "display": "Latanoprost 0,005% Tetes Mata (FERRON PAR PHARMACEUTICALS)"
           }
       ]
   },
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS084",
               "display": "Tetes Mata"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000197",
                       "display": "Latanoprost"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 50,
                   "system": "http://unitsofmeasure.org",
                   "code": "ug"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://unitsofmeasure.org",
                   "code": "mL"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "NC",
                       "display": "Non-compound"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b09_ForRequest}}",
        "display": "{{Medication_3b09_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-08-31T03:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "428579001",
                            "display": "Use with caution"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tetes setiap mata 1 kali sehari di malam hari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "NIGHT"
                    ]
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "ocular",
                        "display": "Ocular"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "Ophthalmic Drops",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "OPDROP"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-08-31T03:27:00+00:00",
            "end": "2024-07-24T03:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "unit": "Bottle - unit of product usage",
            "code": "419672006",
            "system": "http://snomed.info/sct"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93000299",
                "display": "Latanoprost 0,005% Tetes Mata (FERRON PAR PHARMACEUTICALS)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS084",
                "display": "Tetes Mata"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000197",
                        "display": "Latanoprost"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 50,
                    "system": "http://unitsofmeasure.org",
                    "code": "ug"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://unitsofmeasure.org",
                    "code": "mL"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b09_ForDispense}}",
        "display": "{{Medication_3b09_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b09_Request}}"
        }
    ],
    "quantity": {
        "value": 1,
        "unit": "Bottle - unit of product usage",
        "code": "419672006",
        "system": "http://snomed.info/sct"
    },
    "daysSupply": {
        "value": 30,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "428579001",
                            "display": "Use with caution"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tetes setiap mata 1 kali sehari di malam hari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "NIGHT"
                    ]
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "Ophthalmic Drops",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "OPDROP"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-tablet-anti-jamur-mukosa-kelamin","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat tablet anti jamur mukosa kelamin","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 10. Obat tablet anti jamur mukosa kelamin","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
   "resourceType": "Medication",
   "meta": {
       "profile": [
           "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
       ]
   },
   "identifier": [
       {
           "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
           "use": "official",
           "value": "1234567890"
       }
   ],
   "code": {
       "coding": [
           {
               "system": "http://sys-ids.kemkes.go.id/kfa",
               "code": "93001179",
               "display": "Nystatin 100.000 IU Tablet Vaginal (PHAPROS)"
           }
       ]
   },
   "status": "active",
   "form": {
       "coding": [
           {
               "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
               "code": "BS080",
               "display": "Tablet Vaginal"
           }
       ]
   },
   "ingredient": [
       {
           "itemCodeableConcept": {
               "coding": [
                   {
                       "system": "http://sys-ids.kemkes.go.id/kfa",
                       "code": "91000284",
                       "display": "Nystatin"
                   }
               ]
           },
           "isActive": true,
           "strength": {
               "numerator": {
                   "value": 100000,
                   "system": "http://unitsofmeasure.org",
                   "code": "[IU]"
               },
               "denominator": {
                   "value": 1,
                   "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                   "code": "VAGTAB"
               }
           }
       }
   ],
   "extension": [
       {
           "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
           "valueCodeableConcept": {
               "coding": [
                   {
                       "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                       "code": "NC",
                       "display": "Non-compound"
                   }
               ]
           }
       }
   ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b10_ForRequest}}",
        "display": "{{Medication_3b10_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-07-23T14:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418577003",
                            "display": "Take at regular intervals. Complete the prescribed course unless otherwise directed"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tablet vagina setiap hari selama 7 hari di malam hari",
            "timing": {
                "repeat": {
                    "boundsDuration": {
                        "value": 7,
                        "unit": "days",
                        "system": "http://unitsofmeasure.org",
                        "code": "d"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "NIGHT"
                    ]
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "V",
                        "display": "Vaginal"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "VAGTAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "VAGTAB"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-07-23T14:27:00+00:00",
            "end": "2023-07-24T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 7,
            "unit": "VAGTAB",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "VAGTAB"
        },
        "expectedSupplyDuration": {
            "value": 7,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001179",
                "display": "Nystatin 100.000 IU Tablet Vaginal (PHAPROS)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS080",
                "display": "Tablet Vaginal"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000284",
                        "display": "Nystatin"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 100000,
                    "system": "http://unitsofmeasure.org",
                    "code": "[IU]"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "VAGTAB"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b10_ForDispense}}",
        "display": "{{Medication_3b10_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b10_Request}}"
        }
    ],
    "quantity": {
        "value": 7,
        "unit": "VAGTAB",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "VAGTAB"
    },
    "daysSupply": {
        "value": 7,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "418577003",
                            "display": "Take at regular intervals. Complete the prescribed course unless otherwise directed"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 tablet vagina setiap hari selama 7 hari di malam hari",
            "timing": {
                "repeat": {
                    "boundsDuration": {
                        "value": 7,
                        "unit": "days",
                        "system": "http://unitsofmeasure.org",
                        "code": "d"
                    },
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d",
                    "when": [
                        "NIGHT"
                    ]
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "VAGTAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "VAGTAB"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-pencahar-semprot-dari-dubur","group":"Obat","category":"Tatalaksana","kind":"","name":"pencahar semprot dari dubur","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 11. Obat suppositoria (pencahar semprot dari dubur)","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93000684",
                "display": "Bisacodyl 10 mg Suppositoria (STOLAX)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS059",
                "display": "Supositoria"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000373",
                        "display": "Bisacodyl"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 10,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "SUPP"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b11_ForRequest}}",
        "display": "{{Medication_3b11_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-07-23T14:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "420003005",
                            "display": "Do not take more than . . . in 24 hours"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 kali sehari melalui rektal",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "R",
                        "display": "Rectal"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "SUPP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "SUPP"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-07-23T14:27:00+00:00",
            "end": "2023-07-24T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 4,
            "unit": "SUPP",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "SUPP"
        },
        "expectedSupplyDuration": {
            "value": 4,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93000684",
                "display": "Bisacodyl 10 mg Suppositoria (STOLAX)"
            }
        ]
    },
    "status": "active",
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS059",
                "display": "Supositoria"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000373",
                        "display": "Bisacodyl"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 10,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 1,
                    "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                    "code": "SUPP"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b11_ForDispense}}",
        "display": "{{Medication_3b11_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b11_Request}}"
        }
    ],
    "quantity": {
        "value": 4,
        "unit": "SUPP",
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "SUPP"
    },
    "daysSupply": {
        "value": 4,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "420003005",
                            "display": "Do not take more than . . . in 24 hours"
                        }
                    ]
                }
            ],
            "patientInstruction": "1 kali sehari melalui rektal",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "SUPP",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "SUPP"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-sirup-dikonsumsi-bila-demam","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat sirup dikonsumsi bila demam","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Variasi Jenis Obat / 12. Obat sirup dikonsumsi bila demam","summary":"Satu pemeriksaan utuh. Resource: Medication, MedicationRequest, MedicationDispense.","resources":[{"name":"Medication - Create (request)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001926",
                "display": "Paracetamol 120 mg/5 mL Sirup (CASETAMOL)"
            }
        ]
    },
    "status": "active",
    "manufacturer": {
        "reference": "Organization/900001"
    },
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS055",
                "display": "Sirup"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000101",
                        "display": "Paracetamol"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 120,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 5,
                    "system": "http://unitsofmeasure.org",
                    "code": "mL"
                }
            }
        }
    ],
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationRequest","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "Medication/{{Medication_3b12_ForRequest}}",
        "display": "{{Medication_3b12_ForRequest_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-07-23T14:27:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}",
            "display": "{{DiagnosisPrimer_Text}}"
        }
    ],
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "Parasetamol 5 ml diminum 4-6 jam sekali bila demam",
            "asNeededCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "386661006",
                        "display": "Fever"
                    }
                ],
                "text": "demam"
            },
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 4,
                    "periodMax": 6,
                    "periodUnit": "h"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 5,
                        "unit": "mL",
                        "system": "http://unitsofmeasure.org",
                        "code": "mL"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 1,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "validityPeriod": {
            "start": "2023-07-23T14:27:00+00:00",
            "end": "2023-07-24T14:27:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 1,
            "unit": "Bottle - unit of product usage",
            "system": "http://snomed.info/sct",
            "code": "419672006"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "days",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Medication - Create (dispense)","resourceType":"Medication","body":{
    "resourceType": "Medication",
    "meta": {
        "profile": [
            "https://fhir.kemkes.go.id/r4/StructureDefinition/Medication"
        ]
    },
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
            "use": "official",
            "value": "1234567890"
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://sys-ids.kemkes.go.id/kfa",
                "code": "93001926",
                "display": "Paracetamol 120 mg/5 mL Sirup (CASETAMOL)"
            }
        ]
    },
    "status": "active",
    "manufacturer": {
        "reference": "Organization/900001"
    },
    "form": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                "code": "BS055",
                "display": "Sirup"
            }
        ]
    },
    "ingredient": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "91000101",
                        "display": "Paracetamol"
                    }
                ]
            },
            "isActive": true,
            "strength": {
                "numerator": {
                    "value": 120,
                    "system": "http://unitsofmeasure.org",
                    "code": "mg"
                },
                "denominator": {
                    "value": 5,
                    "system": "http://unitsofmeasure.org",
                    "code": "mL"
                }
            }
        }
    ],
    "batch": {
        "lotNumber": "1625042A",
        "expirationDate": "2025-07-22T14:27:00+00:00"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
            "valueCodeableConcept": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                        "code": "NC",
                        "display": "Non-compound"
                    }
                ]
            }
        }
    ]
}},{"name":"MedicationDispense","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "Medication/{{Medication_3b12_ForDispense}}",
        "display": "{{Medication_3b12_ForDispense_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/N10000003",
                "display": "Apoteker Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/{{Location_farmasi_id}}",
        "display": "{{Location_farmasi_Name}}"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{Medication_3b12_Request}}"
        }
    ],
    "quantity": {
        "value": 1,
        "unit": "Bottle - unit of product usage",
        "system": "http://snomed.info/sct",
        "code": "419672006"
    },
    "daysSupply": {
        "value": 30,
        "unit": "days",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2023-08-31T03:27:00+00:00",
    "whenHandedOver": "2023-08-31T03:27:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "additionalInstruction": [
                {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "421769005",
                            "display": "Follow directions"
                        }
                    ]
                }
            ],
            "patientInstruction": "Parasetamol 5 ml diminum 4-6 jam sekali bila demam",
            "asNeededCodeableConcept": {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "386661006",
                        "display": "Fever"
                    }
                ],
                "text": "demam"
            },
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 4,
                    "periodMax": 6,
                    "periodUnit": "h"
                }
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 5,
                        "unit": "mL",
                        "system": "http://unitsofmeasure.org",
                        "code": "mL"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-obat-kronis","group":"Obat","category":"Tatalaksana","kind":"","name":"Obat Kronis","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Obat / Obat Kronis","summary":"Satu pemeriksaan utuh. Resource: MedicationRequest, MedicationDispense.","resources":[{"name":"Peresepan Obat","resourceType":"MedicationRequest","body":{
    "resourceType": "MedicationRequest",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93002126",
                        "display": "Amlodipine Besilate 5 mg Tablet (DEXA MEDICA)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/{{Org_id}}"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS066",
                        "display": "Tablet"
                    }
                ]
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000397",
                                "display": "AMLODIPINE"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 5,
                            "system": "http://unitsofmeasure.org",
                            "code": "mg"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "TAB",
                            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                            "code": "TAB"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        }
    ],
    "status": "completed",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-category",
                    "code": "outpatient",
                    "display": "Outpatient"
                }
            ]
        }
    ],
    "priority": "routine",
    "medicationReference": {
        "reference": "#123456789",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2024-03-15T03:20:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "reasonReference": [
        {
            "reference": "Condition/{{Condition_DiagnosisAwal}}"
        }
    ],
    "courseOfTherapyType": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/medicationrequest-course-of-therapy",
                "code": "continuous",
                "display": "Continuous long term therapy"
            }
        ]
    },
    "dosageInstruction": [
        {
            "sequence": 1,
            "patientInstruction": "1 tablet per hari, diminum setiap hari tanpa jeda selama 30 hari",
            "additionalInstruction": [
                {
                    "text": "Diminum setiap hari"
                }
            ],
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ],
    "dispenseRequest": {
        "dispenseInterval": {
            "value": 8,
            "unit": "hour",
            "system": "http://unitsofmeasure.org",
            "code": "h"
        },
        "validityPeriod": {
            "start": "2024-03-15T03:20:00+00:00",
            "end": "2024-03-16T03:20:00+00:00"
        },
        "numberOfRepeatsAllowed": 0,
        "quantity": {
            "value": 30,
            "unit": "TAB",
            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
            "code": "TAB"
        },
        "expectedSupplyDuration": {
            "value": 30,
            "unit": "day",
            "system": "http://unitsofmeasure.org",
            "code": "d"
        },
        "performer": {
            "reference": "Organization/{{Org_id}}"
        }
    }
}},{"name":"Pengeluaran Obat hari ke 1-7","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93002126",
                        "display": "Amlodipine Besilate 5 mg Tablet (DEXA MEDICA)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/{{Org_id}}"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS066",
                        "display": "Tablet"
                    }
                ]
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000397",
                                "display": "AMLODIPINE"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 5,
                            "system": "http://unitsofmeasure.org",
                            "code": "mg"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "TAB",
                            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                            "code": "TAB"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/claim-dispense-type",
            "value": "7-hari-inacbg"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "#123456789",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "John Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/52e135eb-1956-4871-ba13-e833e662484d",
        "display": "Apotek RS SATUSEHAT"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{MedicationRequest_id}}"
        }
    ],
    "quantity": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "TAB",
        "value": 7
    },
    "daysSupply": {
        "value": 7,
        "unit": "Day",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2024-03-15T03:24:00+00:00",
    "whenHandedOver": "2024-03-22T03:30:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "text": "1 tablet per hari",
            "additionalInstruction": [
                {
                    "text": "Diminum setiap hari"
                }
            ],
            "patientInstruction": "1 tablet perhari, diminum setiap hari tanpa jeda selama 7 hari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ]
}},{"name":"Pengeluaran Obat hari ke 8-30","resourceType":"MedicationDispense","body":{
    "resourceType": "MedicationDispense",
    "contained": [
        {
            "resourceType": "Medication",
            "identifier": [
                {
                    "system": "http://sys-ids.kemkes.go.id/medication/{{Org_id}}",
                    "use": "official",
                    "value": "123456789"
                }
            ],
            "id": "123456789",
            "code": {
                "coding": [
                    {
                        "system": "http://sys-ids.kemkes.go.id/kfa",
                        "code": "93002126",
                        "display": "Amlodipine Besilate 5 mg Tablet (DEXA MEDICA)"
                    }
                ]
            },
            "status": "active",
            "manufacturer": {
                "reference": "Organization/{{Org_id}}"
            },
            "form": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id/CodeSystem/medication-form",
                        "code": "BS066",
                        "display": "Tablet"
                    }
                ]
            },
            "ingredient": [
                {
                    "itemCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://sys-ids.kemkes.go.id/kfa",
                                "code": "91000397",
                                "display": "AMLODIPINE"
                            }
                        ]
                    },
                    "isActive": true,
                    "strength": {
                        "numerator": {
                            "value": 5,
                            "system": "http://unitsofmeasure.org",
                            "code": "mg"
                        },
                        "denominator": {
                            "value": 1,
                            "unit": "TAB",
                            "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                            "code": "TAB"
                        }
                    }
                }
            ],
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/MedicationType",
                    "valueCodeableConcept": {
                        "coding": [
                            {
                                "system": "http://terminology.kemkes.go.id/CodeSystem/medication-type",
                                "code": "NC",
                                "display": "Non-compound"
                            }
                        ]
                    }
                }
            ]
        }
    ],
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/prescription/{{Org_id}}",
            "use": "official",
            "value": "123456788"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/prescription-item/{{Org_id}}",
            "use": "official",
            "value": "123456788-1"
        },
        {
            "system": "http://sys-ids.kemkes.go.id/claim-dispense-type",
            "value": "23-hari-apotek-online"
        }
    ],
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/fhir/CodeSystem/medicationdispense-category",
                "code": "outpatient",
                "display": "Outpatient"
            }
        ]
    },
    "medicationReference": {
        "reference": "#123456789",
        "display": "{{Medication_Name}}"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "context": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "John Miller"
            }
        }
    ],
    "location": {
        "reference": "Location/52e135eb-1956-4871-ba13-e833e662484d",
        "display": "Apotek RS SATUSEHAT"
    },
    "authorizingPrescription": [
        {
            "reference": "MedicationRequest/{{MedicationRequest_id}}"
        }
    ],
    "quantity": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
        "code": "TAB",
        "value": 23
    },
    "daysSupply": {
        "value": 23,
        "unit": "Day",
        "system": "http://unitsofmeasure.org",
        "code": "d"
    },
    "whenPrepared": "2024-03-15T03:24:00+00:00",
    "whenHandedOver": "2024-03-15T03:30:00+00:00",
    "dosageInstruction": [
        {
            "sequence": 1,
            "text": "1 tablet per hari",
            "additionalInstruction": [
                {
                    "text": "Diminum setiap hari"
                }
            ],
            "patientInstruction": "1 tablet perhari, diminum setiap hari tanpa jeda selama 23 hari",
            "timing": {
                "repeat": {
                    "frequency": 1,
                    "period": 1,
                    "periodUnit": "d"
                }
            },
            "route": {
                "coding": [
                    {
                        "system": "http://www.whocc.no/atc",
                        "code": "O",
                        "display": "Oral"
                    }
                ]
            },
            "doseAndRate": [
                {
                    "type": {
                        "coding": [
                            {
                                "system": "http://terminology.hl7.org/CodeSystem/dose-rate-type",
                                "code": "ordered",
                                "display": "Ordered"
                            }
                        ]
                    },
                    "doseQuantity": {
                        "value": 1,
                        "unit": "TAB",
                        "system": "http://terminology.hl7.org/CodeSystem/v3-orderableDrugForm",
                        "code": "TAB"
                    }
                }
            ]
        }
    ]
}}]},{"id":"tatalaksana-diet","group":"Diet dan gizi","category":"Tatalaksana","kind":"","name":"Diet","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Diet","summary":"Satu pemeriksaan utuh. Resource: NutritionOrder.","resources":[{"name":"Diet","resourceType":"NutritionOrder","body":{
    "resourceType": "NutritionOrder",
    "status": "active",
    "intent": "proposal",
    "patient": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "dateTime": "2023-06-04T10:24:00+00:00",
    "orderer": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "excludeFoodModifier": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "1296980001",
                    "display": "Soft drink"
                }
            ]
        }
    ],
    "oralDiet": {
        "type": [
            {
                "coding": [
                    {
                        "system": "http://snomed.info/sct",
                        "code": "113148007",
                        "display": "Fluid intake encouragement"
                    }
                ]
            }
        ],
        "nutrient": [
            {
                "modifier": {
                    "coding": [
                        {
                            "system": "http://snomed.info/sct",
                            "code": "444695006",
                            "display": "Mineral water"
                        }
                    ]
                },
                "amount": {
                    "value": 2,
                    "unit": "L",
                    "system": "http://unitsofmeasure.org",
                    "code": "L"
                }
            }
        ]
    }
}}]},{"id":"tatalaksana-edukasi","group":"Tindakan","category":"Tatalaksana","kind":"","name":"Edukasi","source":"Postman Pelayanan Rawat Jalan","path":"15. Tatalaksana / Edukasi","summary":"Satu pemeriksaan utuh. Resource: Procedure.","resources":[{"name":"Edukasi","resourceType":"Procedure","body":{
    "resourceType": "Procedure",
    "status": "completed",
    "category": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "409073007",
                "display": "Education"
            }
        ]
    },
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "61310001",
                "display": "Nutrition education"
            },
            {
                "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
                "code": "10913",
                "display": "Edukasi Kesehatan Individu"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performedPeriod": {
        "start": "2023-06-04T10:24:00+00:00",
        "end": "2023-06-04T10:24:00+00:00"
    },
    "performer": [
        {
            "actor": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ]
}}]},{"id":"alat-kesehatan-pengiriman-alkes","group":"Alat kesehatan","category":"Alat kesehatan","kind":"","name":"Pengiriman Alkes","source":"Postman Pelayanan Rawat Jalan","path":"16. Alat Kesehatan / Pengiriman Alkes","summary":"Satu pemeriksaan utuh. Resource: Device, DeviceRequest, DeviceDispense, DeviceUseStatement, SupplyRequest, SupplyDelivery.","resources":[{"name":"Alkes","resourceType":"Device","body":{
  "resourceType": "Device",
  "identifier": [
    {
      "system": "https://sys-ids.kemkes.go.id/device/{{Org_id}}",
      "value": "NP-2025-0001"
    }
  ],
  "status": "active",
  "manufacturer": "PT Alkes Sejahtera",
  "deviceName": [
    {
      "name": "Nebulizer Portable",
      "type": "user-friendly-name"
    }
  ],
  "type": {
    "coding": [
      {
        "system": "http://sys-ids.kemkes.go.id/kfa",
        "code": "33155664",
        "display": "Portable Nebulizer Compressor (CA-Ml, FLO, Miko)"
      }
    ],
    "text": "Portable Nebulizer"
  },
  "lotNumber": "LOT-88991",
  "serialNumber": "SN-ALKES-778811",
  "owner": {
    "reference": "Organization/{{Org_id}}"
  }
}},{"name":"Permintaan Alkes","resourceType":"DeviceRequest","body":{
    "resourceType": "DeviceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/devicerequest/{{Org_id}}",
            "value": "DR0000001"
        }
    ],
    "status": "active",
    "intent": "order",
    "priority": "routine",
    "codeReference": {
        "reference": "Device/{{Device_id}}",
        "display": "Nebulizer Portable"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-06-04T08:10:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "performer": {
        "reference": "Organization/{{Org_id}}"
    },
    "reasonCode": [
        {
            "text": "Pasien mengalami kesulitan bernapas"
        }
    ]
}},{"name":"Pengeluaran Alkes","resourceType":"DeviceDispense","body":{
    "resourceType": "DeviceDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/devicedispense/{{Org_id}}",
            "value": "DD-2025-0001"
        }
    ],
    "status": "completed",
    "basedOn": [
        {
            "reference": "DeviceRequest/{{DeviceRequest_id}}",
            "display": "Permintaan Nebulizer"
        }
    ],
    "device": {
        "reference": "Device/{{Device_id}}",
        "display": "Nebulizer Portable"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "receiver": {
        "reference": "Patient/{{Patient_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "whenPrepared": "2023-06-04T08:10:00+00:00",
    "whenHandedOver": "2023-06-04T08:30:00+00:00",
    "destination": {
        "reference": "Location/{{Location_id}}"
    },
    "note": [
        {
            "text": "Alkes diserahkan dalam kondisi baik dan berfungsi normal."
        }
    ]
}},{"name":"Penggunaan Alkes","resourceType":"DeviceUseStatement","body":{
    "resourceType": "DeviceUseStatement",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/deviceusestatement/{{Org_id}}",
            "value": "DUS-2025-0001"
        }
    ],
    "status": "active",
    "device": {
        "reference": "Device/{{Device_id}}",
        "display": "Nebulizer Portable"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "timingPeriod": {
        "start": "2023-06-04T08:40:00+00:00",
        "end": "2023-06-04T09:40:00+00:00"
    },
    "recordedOn": "2025-01-10T10:00:00+00:00",
    "source": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "195967001",
                    "display": "Asthma"
                }
            ],
            "text": "Terapi nebulisasi pada pasien asma"
        }
    ],
    "note": [
        {
            "text": "Digunakan 2 kali sehari selama 7 hari."
        }
    ]
}}]},{"id":"alat-kesehatan-pasien-membutuhkan-alkes","group":"Alat kesehatan","category":"Alat kesehatan","kind":"","name":"Pasien Membutuhkan Alkes","source":"Postman Pelayanan Rawat Jalan","path":"16. Alat Kesehatan / Variasi Pengiriman Alkes / Pasien Membutuhkan Alkes","summary":"Satu pemeriksaan utuh. Resource: Device, DeviceRequest, DeviceDispense.","resources":[{"name":"Alkes","resourceType":"Device","body":{
  "resourceType": "Device",
  "identifier": [
    {
      "system": "https://sys-ids.kemkes.go.id/device/{{Org_id}}",
      "value": "NP-2025-0001"
    }
  ],
  "status": "active",
  "manufacturer": "PT Alkes Sejahtera",
  "deviceName": [
    {
      "name": "Nebulizer Portable",
      "type": "user-friendly-name"
    }
  ],
  "type": {
    "coding": [
      {
        "system": "http://sys-ids.kemkes.go.id/kfa",
        "code": "33155664",
        "display": "Portable Nebulizer Compressor (CA-Ml, FLO, Miko)"
      }
    ],
    "text": "Portable Nebulizer"
  },
  "lotNumber": "LOT-88991",
  "serialNumber": "SN-ALKES-778811",
  "owner": {
    "reference": "Organization/{{Org_id}}"
  }
}},{"name":"Permintaan Alkes","resourceType":"DeviceRequest","body":{
    "resourceType": "DeviceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/devicerequest/{{Org_id}}",
            "value": "DR0000001"
        }
    ],
    "status": "active",
    "intent": "order",
    "priority": "routine",
    "codeReference": {
        "reference": "Device/{{Device_id}}",
        "display": "Nebulizer Portable"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "authoredOn": "2023-06-04T08:10:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "performer": {
        "reference": "Organization/{{Org_id}}"
    },
    "reasonCode": [
        {
            "text": "Pasien mengalami kesulitan bernapas"
        }
    ]
}},{"name":"Pengeluaran Alkes","resourceType":"DeviceDispense","body":{
    "resourceType": "DeviceDispense",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/devicedispense/{{Org_id}}",
            "value": "DD-2025-0001"
        }
    ],
    "status": "completed",
    "basedOn": [
        {
            "reference": "DeviceRequest/{{DeviceRequest_id}}",
            "display": "Permintaan Nebulizer"
        }
    ],
    "device": {
        "reference": "Device/{{Device_id}}",
        "display": "Nebulizer Portable"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "receiver": {
        "reference": "Patient/{{Patient_id}}"
    },
    "performer": [
        {
            "actor": {
                "reference": "Organization/{{Org_id}}"
            }
        }
    ],
    "whenPrepared": "2023-06-04T08:10:00+00:00",
    "whenHandedOver": "2023-06-04T08:30:00+00:00",
    "destination": {
        "reference": "Location/{{Location_id}}"
    },
    "note": [
        {
            "text": "Alkes diserahkan dalam kondisi baik dan berfungsi normal."
        }
    ]
}}]},{"id":"alat-kesehatan-fasyankes-kehabisan-stok-alkes","group":"Alat kesehatan","category":"Alat kesehatan","kind":"","name":"Fasyankes Kehabisan Stok Alkes","source":"Postman Pelayanan Rawat Jalan","path":"16. Alat Kesehatan / Variasi Pengiriman Alkes / Fasyankes Kehabisan Stok Alkes","summary":"Satu pemeriksaan utuh. Resource: Device, SupplyRequest, SupplyDelivery.","resources":[{"name":"Alkes","resourceType":"Device","body":{
  "resourceType": "Device",
  "identifier": [
    {
      "system": "https://sys-ids.kemkes.go.id/device/{{Org_id}}",
      "value": "NP-2025-0001"
    }
  ],
  "status": "active",
  "manufacturer": "PT Alkes Sejahtera",
  "deviceName": [
    {
      "name": "Nebulizer Portable",
      "type": "user-friendly-name"
    }
  ],
  "type": {
    "coding": [
      {
        "system": "http://sys-ids.kemkes.go.id/kfa",
        "code": "33155664",
        "display": "Portable Nebulizer Compressor (CA-Ml, FLO, Miko)"
      }
    ],
    "text": "Portable Nebulizer"
  },
  "lotNumber": "LOT-88991",
  "serialNumber": "SN-ALKES-778811",
  "owner": {
    "reference": "Organization/{{Org_id}}"
  }
}}]},{"id":"alat-kesehatan-supply-langsung-dikirim-ke-pasien","group":"Alat kesehatan","category":"Alat kesehatan","kind":"","name":"Supply Langsung Dikirim ke Pasien","source":"Postman Pelayanan Rawat Jalan","path":"16. Alat Kesehatan / Variasi Pengiriman Alkes / Supply Langsung Dikirim ke Pasien","summary":"Satu pemeriksaan utuh. Resource: Device, SupplyRequest, Location, SupplyDelivery.","resources":[{"name":"Alkes","resourceType":"Device","body":{
  "resourceType": "Device",
  "identifier": [
    {
      "system": "https://sys-ids.kemkes.go.id/device/{{Org_id}}",
      "value": "K-2025-0001"
    }
  ],
  "status": "active",
  "manufacturer": "PT BARA SEHAT JAYA",
  "deviceName": [
    {
      "name": "Kateter",
      "type": "user-friendly-name"
    }
  ],
  "type": {
    "coding": [
      {
        "system": "http://sys-ids.kemkes.go.id/kfa",
        "code": "33022397",
        "display": "Foley catheter 2 way FR 16 silicone (BARA, CH-16)"
      }
    ],
    "text": "Kateter"
  },
  "lotNumber": "LOT-87791",
  "serialNumber": "SN-ALKES-778814",
  "owner": {
    "reference": "Organization/{{Org_id}}"
  }
}},{"name":"Permintaan Stok","resourceType":"SupplyRequest","body":{
    "resourceType": "SupplyRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/supplyrequest/{{Org_id_Faskes}}",
            "value": "SR0000001"
        }
    ],
    "status": "active",
    "itemReference": {
        "reference": "Device/{{Device_id}}",
        "display": "Kateter"
    },
    "quantity": {
        "value": 30,
        "unit": "unit"
    },
    "authoredOn": "2025-08-27T09:30:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "reasonCode": [
        {
            "text": "Pasien membutuhkan kateter untuk perawatan di rumah"
        }
    ],
    "deliverTo": {
    "reference": "Patient/{{Patient_id}}"
  }
}},{"name":"Location - Alamat Pasien","resourceType":"Location","body":{
    "resourceType": "Location",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/location/{{Org_id}}",
            "value": "LOC-PATIENT-001"
        }
    ],
    "status": "active",
    "name": "Alamat Pasien {{Patient_id}}",
    "mode": "kind",
    "address": {
        "use": "home",
        "type": "physical",
        "line": [
            "Jl. Contoh No. 123",
            "RT 01/RW 02"
        ],
        "city": "Yogyakarta",
        "district": "Kecamatan Umbulharjo",
        "state": "DI Yogyakarta",
        "postalCode": "55161",
        "country": "ID"
    },
    "position": {
        "longitude": -6.23115426275766,
        "latitude": 109.83239885393944,
        "altitude": 0
    }
}}]},{"id":"penilaian-klinis-prognosis","group":"Diagnosis","category":"Penilaian klinis","kind":"","name":"Prognosis","source":"Postman Pelayanan Rawat Jalan","path":"17. Prognosis","summary":"Satu pemeriksaan utuh. Resource: ClinicalImpression.","resources":[{"name":"Prognosis Baik","resourceType":"ClinicalImpression","body":{
    "resourceType": "ClinicalImpression",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/clinicalimpression/{{Org_id}}",
            "use": "official",
            "value": "{{Prognosis_id}}"
        }
    ],
    "status": "completed",
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "20481000",
                "display": "Determination of prognosis"
            }
        ]
    },
    "description": "{{Patient_Name}} terdiagnosa DB, dan adanya DM-2",
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2023-06-04T10:24:00+00:00",
    "date": "2023-06-04T10:24:00+00:00",
    "assessor": {
        "reference": "Practitioner/{{Practitioner_id}}"
    },
    "problem": [
        {
            "reference": "Condition/{{Diagnosis_Primer}}"
        }
    ],
    "investigation": [
        {
            "code": {
                "text": "Pemeriksaan Trombosit"
            },
            "item": [
                {
                    "reference": "Observation/{{Observation_Kuantitatif}}",
                    "display": "Hasil Pemeriksaan Penunjang Laboratorium"
                }
            ]
        }
    ],
    "summary": "Prognosis terhadap Demam Berdarah Dengue",
    "finding": [
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://hl7.org/fhir/sid/icd-10",
                        "code": "A91",
                        "display": "Dengue haemorrhagic fever"
                    }
                ]
            },
            "itemReference": {
                "reference": "Condition/{{Diagnosis_Primer}}"
            }
        },
        {
            "itemCodeableConcept": {
                "coding": [
                    {
                        "system": "http://hl7.org/fhir/sid/icd-10",
                        "code": "E11.9",
                        "display": "Type 2 diabetes mellitus, Type 2 diabetes mellitus"
                    }
                ]
            },
            "itemReference": {
                "reference": "Condition/{{Diagnosis_Sekunder}}"
            }
        }
    ],
    "prognosisCodeableConcept": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "170968001",
                    "display": "Prognosis good"
                }
            ]
        }
    ]
}}]},{"id":"rencana-tindak-lanjut-rencana-tindak-lanjut-dan-instruksi-tindak-lanjut","group":"Rencana perawatan","category":"Rencana tindak lanjut","kind":"","name":"Rencana Tindak Lanjut dan Instruksi Tindak Lanjut","source":"Postman Pelayanan Rawat Jalan","path":"18. Rencana Tindak Lanjut dan Instruksi Tindak Lanjut","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest.","resources":[{"name":"Kontrol kembali","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "00001"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "3457005",
                    "display": "Patient referral"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "185389009",
                "display": "Follow-up visit"
            }
        ],
        "text": "Kontrol pasca istirahat 1 minggu"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T10:24:00+00:00",
    "authoredOn": "2023-06-04T10:24:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "locationReference": [
        {
            "reference": "Location/{{Location_Poli}}",
            "display": "{{Location_Poli_Name}}"
        }
    ],
    "patientInstruction": "Kontrol setelah 1 minggu istirahat di rumah. Dalam keadaan darurat dapat menghubungi hotline Fasyankes di nomor 14045"
}},{"name":"Surat Perintah Rawat Inap","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "status": "active",
    "intent": "order",
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.kemkes.go.id",
                    "code": "inpatient-admission",
                    "display": "Admisi Rawat Inap"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://terminology.kemkes.go.id",
                "code": "spri",
                "display": "Surat Perintah Rawat Inap"
            }
        ],
        "text": "Surat Perintah Rawat Inap"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "Nama Pasien"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "performer": [
        {
            "reference": "Practitioner/{{Practitioner_id}}",
            "display": "{{Practitioner_Name}}"
        }
    ],
    "authoredOn": "2025-12-10T09:00:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "Dokter Penanggung Jawab"
    },
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "J18.9",
                    "display": "Pneumonia, unspecified organism"
                }
            ],
            "text": "Pneumonia"
        }
    ],
    "reasonReference": [
        {
            "reference": "Condition/{{Condition_id}}"
        }
    ],
    "orderDetail": [
        {
            "text": "Rawat inap untuk evaluasi dan terapi lanjutan"
        }
    ],
    "occurrencePeriod": {
        "start": "2025-12-10T10:00:00+00:00"
    },
    "note": [
        {
            "text": "Pasien membutuhkan observasi intensif, oksigen, dan antibiotik intravena."
        }
    ],
    "supportingInfo": [
        {
            "reference": "Observation/{{TekananDarahSistolik_id}}",
            "display": "Tekanan Darah Sistolik tinggi"
        },
        {
            "reference": "Observation/{{TekananDarahDiastolik_id}}",
            "display": "Tekanan Darah Diastolik tinggi"
        },
        {
            "reference": "Observation/{{Lab_id}}",
            "display": "Laboratorium mendukung kecurigaan infeksi"
        }
    ]
}}]},{"id":"kondisi-pulang-kondisi-saat-meninggalkan-fasyankes","group":"Resume dan rujukan","category":"Kondisi pulang","kind":"","name":"Kondisi Saat Meninggalkan Fasyankes","source":"Postman Pelayanan Rawat Jalan","path":"19. Kondisi Saat Meninggalkan Fasyankes","summary":"Satu pemeriksaan utuh. Resource: Condition.","resources":[{"name":"Stabil","resourceType":"Condition","body":{
    "resourceType": "Condition",
    "clinicalStatus": {
        "coding": [
            {
                "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
                "code": "active",
                "display": "Active"
            }
        ]
    },
    "category": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/condition-category",
                    "code": "problem-list-item",
                    "display": "Problem List Item"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "359746009",
                "display": "Patient's condition stable"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    }
}}]},{"id":"kunjungan-cara-keluar-dari-rumah-sakit","group":"Kunjungan","category":"Kunjungan","kind":"","name":"Cara Keluar dari Rumah Sakit","source":"Postman Pelayanan Rawat Jalan","path":"20. Cara Keluar dari Rumah Sakit","summary":"Satu pemeriksaan utuh. Resource: Encounter.","resources":[{"name":"Update (Pulang dan Kontrol Kembali)","resourceType":"Encounter","body":{
    "resourceType": "Encounter",
    "id": "{{Encounter_id}}",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/encounter/{{Org_id}}",
            "value": "{{Registration_ID}}"
        }
    ],
    "status": "finished",
    "class": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        "code": "AMB",
        "display": "ambulatory"
    },
    "serviceType": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "419192003",
                "display": "Internal medicine"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "participant": [
        {
            "type": [
                {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                            "code": "ATND",
                            "display": "attender"
                        }
                    ]
                }
            ],
            "individual": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "period": {
        "start": "2023-06-04T05:24:47+00:00",
        "end": "2023-06-04T10:24:47+00:00"
    },
    "length": {
        "value": 300,
        "unit": "min",
        "system": "http://unitsofmeasure.org",
        "code": "min"
    },
    "location": [
        {
            "location": {
                "reference": "Location/{{Location_Poli}}",
                "display": "{{Location_Poli_Name}}"
            },
            "period": {
                "start": "2023-06-04T05:24:47+00:00",
                "end": "2023-06-04T10:24:47+00:00"
            },
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/ServiceClass",
                    "extension": [
                        {
                            "url": "value",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationServiceClass-Outpatient",
                                        "code": "reguler",
                                        "display": "Kelas Reguler"
                                    }
                                ]
                            }
                        },
                        {
                            "url": "upgradeClassIndicator",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationUpgradeClass",
                                        "code": "kelas-tetap",
                                        "display": "Kelas Tetap Perawatan"
                                    }
                                ]
                            }
                        }
                    ]
                }
            ]
        }
    ],
    "diagnosis": [
        {
            "condition": {
                "reference": "Condition/{{Diagnosis_Primer}}",
                "display": "{{DiagnosisPrimer_Text}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "DD",
                        "display": "Discharge diagnosis"
                    }
                ]
            },
            "rank": 1
        },
        {
            "condition": {
                "reference": "Condition/{{Diagnosis_Sekunder}}",
                "display": "{{DiagnosisSekunder_Text}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "DD",
                        "display": "Discharge diagnosis"
                    }
                ]
            },
            "rank": 2
        },
        {
            "condition": {
                "reference": "Condition/{{Condition_KeluhanUtama}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "CC",
                        "display": "Chief Complaint"
                    }
                ]
            }
        }
    ],
    "statusHistory": [
        {
            "status": "arrived",
            "period": {
                "start": "2023-06-04T05:24:47+00:00",
                "end": "2023-06-04T05:25:00+00:00"
            }
        },
        {
            "status": "in-progress",
            "period": {
                "start": "2023-06-04T05:25:00+00:00",
                "end": "2023-06-04T10:24:47+00:00"
            }
        },
        {
            "status": "finished",
            "period": {
                "start": "2023-06-04T10:24:47+00:00",
                "end": "2023-06-04T10:24:47+00:00"
            }
        }
    ],
    "hospitalization": {
        "dischargeDisposition": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/discharge-disposition",
                    "code": "home",
                    "display": "Home"
                }
            ],
            "text": "Anjuran dokter untuk pulang dan kontrol kembali 1 minggu setelah istirahat"
        }
    },
    "serviceProvider": {
        "reference": "Organization/{{Org_id}}"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToFacility",
            "valueCode": "returning"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToSpecialty",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToEpisode",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/HealthcareService",
            "valueReference": {
                "reference": "HealthcareService/{{HealthcareService_id}}"
            }
        }
    ]
}}]},{"id":"resume-medis-resume-medis","group":"Resume dan rujukan","category":"Resume medis","kind":"","name":"Resume Medis","source":"Postman Pelayanan Rawat Jalan","path":"21. Resume Medis","summary":"Satu pemeriksaan utuh. Resource: Composition.","resources":[{"name":"Resume Medis","resourceType":"Composition","body":{
    "resourceType": "Composition",
    "identifier": {
        "system": "http://sys-ids.kemkes.go.id/composition/{{Org_id}}",
        "value": "P20240001"
    },
    "status": "final",
    "category": [
        {
            "coding": [
                {
                    "system": "http://loinc.org",
                    "code": "LP173421-1",
                    "display": "Report"
                }
            ]
        }
    ],
    "type": {
        "coding": [
            {
                "system": "http://loinc.org",
                "code": "88645-7",
                "display": "Outpatient hospital Discharge summary"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "date": "2023-06-04T10:24:47+00:00",
    "title": "Resume Medis Pasien Rawat Jalan {{Patient_Name}} pada tanggal 4 Juni 2023",
    "author": [
        {
            "reference": "Practitioner/{{Practitioner_id}}"
        }
    ],
    "custodian": {
        "reference": "Organization/{{Org_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "section": [
        {
            "title": "Anamnesis",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000003",
                        "display": "Anamnesis"
                    }
                ]
            },
            "section": [
                {
                    "title": "Keluhan Utama",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "10154-3",
                                "display": "Chief complaint Narrative - Reported"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Condition/{{Condition_KeluhanUtama}}"
                        }
                    ]
                },
                {
                    "title": "Keluhan Penyerta",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "11450-4",
                                "display": "Problem list - Reported"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Condition/{{Condition_KeluhanPenyerta}}"
                        }
                    ]
                },
                {
                    "title": "Riwayat Penyakit Pribadi Terdahulu",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "11348-0",
                                "display": "History of Past illness Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Condition/{{Condition_RiwayatPenyakitPribadiTerdahulu}}"
                        }
                    ]
                },
                {
                    "title": "Riwayat Penyakit Pribadi Sekarang",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "10164-2",
                                "display": "History of Present illness Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Condition/{{Condition_RiwayatPenyakitPribadiSekarang}}"
                        }
                    ]
                },
                {
                    "title": "Riwayat Penyakit Keluarga",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "10157-6",
                                "display": "History of family member diseases Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "FamilyMemberHistory/{{FamilyMemberHistory_RiwayatPenyakitKeluarga}}"
                        }
                    ]
                },
                {
                    "title": "Riwayat Alergi",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "48765-2",
                                "display": "Allergies"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "AllergyIntolerance/{{AllergyIntolerance_Lingkungan}}"
                        },
                        {
                            "reference": "AllergyIntolerance/{{AllergyIntolerance_Makanan}}"
                        },
                        {
                            "reference": "AllergyIntolerance/{{AllergyIntolerance_Obat}}"
                        }
                    ]
                },
                {
                    "title": "Riwayat Pengobatan",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "10160-0",
                                "display": "History of Medication use Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "MedicationStatement/{{MedicationStatement_id2}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Pemeriksaan Fisik",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000007",
                        "display": "Pemeriksaan Fisik"
                    }
                ]
            },
            "section": [
                {
                    "title": "Tanda Vital",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "8716-3",
                                "display": "Vital signs"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Observation/{{Observation_TDSistolik}}"
                        },
                        {
                            "reference": "Observation/{{Observation_TDDiastolik}}"
                        },
                        {
                            "reference": "Observation/{{Observation_SuhuTubuh}}"
                        },
                        {
                            "reference": "Observation/{{Observation_DenyutJantung}}"
                        },
                        {
                            "reference": "Observation/{{Observation_Pernapasan}}"
                        },
                        {
                            "reference": "Observation/{{Observation_Kesadaran}}"
                        },
                        {
                            "reference": "Observation/{{Antrop_BB}}"
                        },
                        {
                            "reference": "Observation/{{Antrop_TB}}"
                        },
                        {
                            "reference": "Observation/{{Antrop_Luas}}"
                        }
                    ]
                },
                {
                    "title": "Pemeriksaan Fisik Head to Toe",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "10187-3",
                                "display": "Review of systems Narrative - Reported"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "Observation/{{PemeriksaanFisik_Mata}}"
                        },
                        {
                            "reference": "Observation/{{PemeriksaanFisik_Telinga}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Pemeriksaan Fungsional",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "47420-5",
                        "display": "Functional status assessment note"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "Observation/{{StatusPsikologis}}"
                }
            ]
        },
        {
            "title": "Perencanaan Perawatan",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "18776-5",
                        "display": "Plan of care note"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "ClinicalImpression/{{RiwayatPerjalananPenyakit}}"
                },
                {
                    "reference": "Goal/{{Goal_TujuanPerawatan}}"
                },
                {
                    "reference": "CarePlan/{{CarePlan_RencanaRawat}}"
                },
                {
                    "reference": "CarePlan/{{CarePlan_Instruksi}}"
                }
            ]
        },
        {
            "title": "Pemeriksaan Penunjang",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000009",
                        "display": "Hasil Pemeriksaan Penunjang"
                    }
                ]
            },
            "section": [
                {
                    "title": "Hasil Pemeriksaan Laboratorium",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "11502-2",
                                "display": "Laboratory report"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "ServiceRequest/{{ServiceRequest_Kuantitatif}}"
                        },
                        {
                            "reference": "Procedure/{{Procedure_StatusPuasa_Kuantitatif}}"
                        },
                        {
                            "reference": "Specimen/{{Specimen_Kuantitatif}}"
                        },
                        {
                            "reference": "Observation/{{Observation_Kuantitatif}}"
                        },
                        {
                            "reference": "DiagnosticReport/{{DiagnosticReport_Kuantitatif}}"
                        }
                    ]
                },
                {
                    "title": "Hasil Pemeriksaan Radiologi",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "18782-3",
                                "display": "Radiology Study observation (narrative)"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "ServiceRequest/{{ServiceRequest_Rad}}"
                        },
                        {
                            "reference": "Procedure/{{Procedure_Rad}}"
                        },
                        {
                            "reference": "Observation/{{Observation_Rad1}}"
                        },
                        {
                            "reference": "AllergyIntolerance/{{AllergyIntolerance_Rad}}"
                        },
                        {
                            "reference": "ImagingStudy/{{ImagingStudy_id}}"
                        },
                        {
                            "reference": "Observation/{{Observation_Rad}}"
                        },
                        {
                            "reference": "DiagnosticReport/{{DiagnosticReport_Rad}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Diagnosis",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000004",
                        "display": "Diagnosis"
                    }
                ]
            },
            "section": [
                {
                    "title": "Diagnosis Akhir",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "78375-3",
                                "display": "Discharge diagnosis Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "ClinicalImpression/{{Rasional_Klinis}}"
                        },
                        {
                            "reference": "Condition/{{Diagnosis_Primer}}"
                        },
                        {
                            "reference": "Condition/{{Diagnosis_Sekunder}}"
                        },
                        {
                            "reference": "RiskAssessment/{{Penilaian_Risiko}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Tindakan/Prosedur Medis",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000005",
                        "display": "Tindakan/Prosedur Medis"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "Procedure/{{Procedure_EKG}}"
                },
                {
                    "reference": "Observation/{{Observation_EKG}}"
                },
                {
                    "reference": "Procedure/{{Procedure_Nebu}}"
                }
            ]
        },
        {
            "title": "Farmasi",
            "code": {
                "coding": [
                    {
                        "system": "http://terminology.kemkes.go.id",
                        "code": "TK000013",
                        "display": "Obat"
                    }
                ]
            },
            "section": [
                {
                    "title": "Obat Saat Kunjungan",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "42346-7",
                                "display": "Medications on admission (narrative)"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "MedicationRequest/{{MedicationRequest_id2}}"
                        },
                        {
                            "reference": "MedicationDispense/{{MedicationDispense_id2}}"
                        },
                        {
                            "reference": "MedicationAdministration/{{MedicationAdministration_id2}}"
                        }
                    ]
                },
                {
                    "title": "Obat Pulang",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "75311-1",
                                "display": "Discharge medications Narrative"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "MedicationRequest/{{MedicationRequest_id1}}"
                        },
                        {
                            "reference": "MedicationDispense/{{MedicationDispense_id1}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Diet",
            "section": [
                {
                    "title": "Rekomendasi Diet",
                    "code": {
                        "coding": [
                            {
                                "system": "http://loinc.org",
                                "code": "42344-2",
                                "display": "Discharge diet (narrative)"
                            }
                        ]
                    },
                    "entry": [
                        {
                            "reference": "NutritionOrder/{{NutritionOrder_Diet}}"
                        }
                    ]
                }
            ]
        },
        {
            "title": "Edukasi",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "34895-3",
                        "display": "Education note"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "Procedure/{{Procedure_Edukasi}}"
                }
            ]
        },
        {
            "title": "Kondisi Saat Meninggalkan Rumah Sakit",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "10184-0",
                        "display": "Hospital discharge physical findings Narrative"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "ClinicalImpression/{{Prognosis_Pulang}}"
                },
                {
                    "reference": "Condition/{{KondisiMeninggalkanRS}}"
                }
            ]
        },
        {
            "title": "Rencana Tindak Lanjut",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8653-8",
                        "display": "Hospital Discharge instructions"
                    }
                ]
            },
            "entry": [
                {
                    "reference": "ServiceRequest/{{ServiceRequest_Kontrol}}"
                }
            ]
        },
        {
            "title": "Perjalanan Kunjungan Pasien",
            "code": {
                "coding": [
                    {
                        "system": "http://loinc.org",
                        "code": "8648-8",
                        "display": "Hospital course Narrative"
                    }
                ]
            },
            "text": {
                "status": "additional",
                "div": "Pasien {{Patient_Name}} masuk rumah sakit pada tanggal 4 Juni 2023 dengan keluhan utama yang sudah dirasakan selama 2 hari sebelum kunjungan. Selama anamnesis, pasien mengeluhkan selama 2 hari sebelum kunjungan. Riwayat penyakit terdahulu menunjukkan bahwa pasien sudah mengalami gejala selama 3 tahun dan tidak rutin berobat. Riwayat penyakit saat ini menunjukkan keluhan dimulai 2 hari sebelum kunjungan dengan intensitas sedang yang meningkat selama 2 jam terakhir. Pasien memiliki riwayat penyakit keluarga terkait keluhannya. Pasien juga memiliki riwayat alergi terhadap dan melaporkan mengonsumsi obat dua kali sehari selama 2 minggu terakhir. Hasil pemeriksaan fisik, menunjukkan hasil dalam batas normal. Pemeriksaan fungsional dan sosial juga dilakukan. Pasien kemudian menjalani pemeriksaan penunjang laboratorium dan radiologi. Pasien juga menjalani prosedur diagnostik dan terapetik. Pasien terkonfirmasi dengan {{DiagnosisKeluar}}. Pasien diberi obat pada saat saat kunjungan dan obat untuk dibawa pulang. Pasien pulang dengan prognosis baik dan keadaan stabil. Pasien direncanakan untuk melakukan kontrol kembali."
            }
        }
    ]
}}]},{"id":"rujukan-rujukan","group":"Resume dan rujukan","category":"Rujukan","kind":"","name":"Rujukan","source":"Postman Pelayanan Rawat Jalan","path":"Variasi RTL dan Cara Keluar / Rujukan","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, Encounter.","resources":[{"name":"Rujukan ke Rawat Inap di Faskes Lain dengan Ambulans","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
            "value": "000012345"
        }
    ],
    "status": "active",
    "intent": "original-order",
    "priority": "routine",
    "category": [
        {
            "coding": [
                {
                    "system": "http://snomed.info/sct",
                    "code": "3457005",
                    "display": "Patient referral"
                }
            ]
        }
    ],
    "code": {
        "coding": [
            {
                "system": "http://snomed.info/sct",
                "code": "737481003",
                "display": "Inpatient care management"
            }
        ]
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
        "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2023-06-04T10:24:00+00:00",
    "requester": {
        "reference": "Practitioner/{{Practitioner_id}}",
        "display": "{{Practitioner_Name}}"
    },
    "performer": [
        {
            "reference": "Practitioner/N10000005",
            "display": "Fatma"
        }
    ],
    "reasonCode": [
        {
            "coding": [
                {
                    "system": "http://hl7.org/fhir/sid/icd-10",
                    "code": "A91",
                    "display": "Dengue haemorrhagic fever"
                }
            ]
        }
    ],
    "locationCode": [
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-RoleCode",
                    "code": "HOSP",
                    "display": "Hospital"
                }
            ]
        },
        {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/v3-RoleCode",
                    "code": "AMB",
                    "display": "Ambulance"
                }
            ]
        }
    ],
    "patientInstruction": "Rujukan ke Rawat Inap RSUP Fatmawati. Dalam keadaan darurat dapat menghubungi hotline Fasyankes di nomor 14045"
}},{"name":"Update (Rujukan Eksternal)","resourceType":"Encounter","body":{
    "resourceType": "Encounter",
    "id": "{{Encounter_id}}",
    "identifier": [
        {
            "system": "http://sys-ids.kemkes.go.id/encounter/{{Org_id}}",
            "value": "{{Registration_ID}}"
        }
    ],
    "status": "finished",
    "class": {
        "system": "http://terminology.hl7.org/CodeSystem/v3-ActCode",
        "code": "AMB",
        "display": "ambulatory"
    },
    "subject": {
        "reference": "Patient/{{Patient_id}}",
        "display": "{{Patient_Name}}"
    },
    "participant": [
        {
            "type": [
                {
                    "coding": [
                        {
                            "system": "http://terminology.hl7.org/CodeSystem/v3-ParticipationType",
                            "code": "ATND",
                            "display": "attender"
                        }
                    ]
                }
            ],
            "individual": {
                "reference": "Practitioner/{{Practitioner_id}}",
                "display": "{{Practitioner_Name}}"
            }
        }
    ],
    "period": {
        "start": "2023-06-04T05:24:47+00:00",
        "end": "2023-06-04T10:24:47+00:00"
    },
    "location": [
        {
            "location": {
                "reference": "Location/{{Location_Poli}}",
                "display": "{{Location_Poli_Name}}"
            },
            "period": {
                "start": "2023-06-04T05:24:47+00:00",
                "end": "2023-06-04T10:24:47+00:00"
            },
            "extension": [
                {
                    "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/ServiceClass",
                    "extension": [
                        {
                            "url": "value",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationServiceClass-Outpatient",
                                        "code": "reguler",
                                        "display": "Kelas Reguler"
                                    }
                                ]
                            }
                        },
                        {
                            "url": "upgradeClassIndicator",
                            "valueCodeableConcept": {
                                "coding": [
                                    {
                                        "system": "http://terminology.kemkes.go.id/CodeSystem/locationUpgradeClass",
                                        "code": "kelas-tetap",
                                        "display": "Kelas Tetap Perawatan"
                                    }
                                ]
                            }
                        }
                    ]
                }
            ]
        }
    ],
    "diagnosis": [
        {
            "condition": {
                "reference": "Condition/{{Diagnosis_Primer}}",
                "display": "{{DiagnosisPrimer_Text}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "DD",
                        "display": "Discharge diagnosis"
                    }
                ]
            },
            "rank": 1
        },
        {
            "condition": {
                "reference": "Condition/{{Diagnosis_Sekunder}}",
                "display": "{{DiagnosisSekunder_Text}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "DD",
                        "display": "Discharge diagnosis"
                    }
                ]
            },
            "rank": 2
        },
        {
            "condition": {
                "reference": "Condition/{{Condition_KeluhanUtama}}"
            },
            "use": {
                "coding": [
                    {
                        "system": "http://terminology.hl7.org/CodeSystem/diagnosis-role",
                        "code": "CC",
                        "display": "Chief Complaint"
                    }
                ]
            }
        }
    ],
    "statusHistory": [
        {
            "status": "arrived",
            "period": {
                "start": "2023-06-04T05:24:47+00:00",
                "end": "2023-06-04T05:25:00+00:00"
            }
        },
        {
            "status": "in-progress",
            "period": {
                "start": "2023-06-04T05:25:00+00:00",
                "end": "2023-06-04T10:24:00+00:00"
            }
        },
        {
            "status": "finished",
            "period": {
                "start": "2023-06-04T10:24:00+00:00",
                "end": "2023-06-04T10:24:47+00:00"
            }
        }
    ],
    "hospitalization": {
        "dischargeDisposition": {
            "coding": [
                {
                    "system": "http://terminology.hl7.org/CodeSystem/discharge-disposition",
                    "code": "oth",
                    "display": "other-hcf"
                }
            ],
            "text": "Rujukan ke RSUP Fatmawati dengan nomor rujukan {{No_Rujukan_Pasien}}"
        }
    },
    "serviceProvider": {
        "reference": "Organization/{{Org_id}}"
    },
    "extension": [
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToFacility",
            "valueCode": "returning"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToSpecialty",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/EncounterToEpisode",
            "valueCode": "new"
        },
        {
            "url": "https://fhir.kemkes.go.id/r4/StructureDefinition/HealthcareService",
            "valueReference": {
                "reference": "HealthcareService/{{HealthcareService_id}}"
            }
        }
    ]
}}]},{"id":"radiologi-x-ray-dada-2-proyeksi","group":"Radiologi","category":"Radiologi","kind":"Pemeriksaan imaging","name":"X-Ray dada 2 proyeksi","source":"Pola generator RME","path":"fhir_resources contoh S25.7 / ","summary":"Satu pemeriksaan utuh. Resource: ServiceRequest, ImagingStudy, Observation, DiagnosticReport.","resources":[{"name":"ServiceRequest XR Chest 2 Views","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
        "value": "REG-399-S25.7-RAD-CXR"
      },
      {
        "use": "usual",
        "type": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
              "code": "ACSN",
              "display": "Accession ID"
            }
          ]
        },
        "system": "http://sys-ids.kemkes.go.id/acsn/{{Org_id}}",
        "value": "{{ACSN}}-CXR"
      }
    ],
    "status": "completed",
    "intent": "original-order",
    "priority": "routine",
    "category": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "363679005",
            "display": "Imaging"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "36643-5",
          "display": "XR Chest 2 Views"
        },
        {
          "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
          "code": "31243.NP002.AP003",
          "display": "Radiografi Thorax, 2 proyeksi, AP/PA & Lateral"
        }
      ],
      "text": "Foto toraks PA dan lateral."
    },
    "orderDetail": [
      {
        "coding": [
          {
            "system": "http://dicom.nema.org/resources/ontology/DCM",
            "code": "DX",
            "display": "DX"
          }
        ],
        "text": "Modality Code: DX"
      },
      {
        "coding": [
          {
            "system": "http://sys-ids.kemkes.go.id/ae-title",
            "display": "XR0001"
          }
        ]
      }
    ],
    "subject": {
      "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2026-09-01T02:52:00+00:00",
    "authoredOn": "2026-09-01T02:52:00+00:00",
    "requester": {
      "reference": "Practitioner/{{Practitioner_ID}}",
      "display": "{{Practitioner_name}}"
    },
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Radiologi_ID}}",
        "display": "{{Practitioner_Radiologi_name}}"
      }
    ],
    "reasonCode": [
      {
        "coding": [
          {
            "system": "http://hl7.org/fhir/sid/icd-10",
            "code": "S25.7",
            "display": "Injury of multiple blood vessels of thorax"
          }
        ],
        "text": "Foto di tempat tidur pada dua sumber darah di dada"
      }
    ],
    "note": [
      {
        "text": "Pemeriksaan diminta karena foto toraks PA dan lateral."
      }
    ]
  }},{"name":"ImagingStudy","resourceType":"ImagingStudy","body":{
    "resourceType": "ImagingStudy",
    "status": "available",
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "started": "2026-09-01T03:14:00+00:00",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CXR}}"
      }
    ],
    "identifier": [
      {
        "use": "usual",
        "type": {
          "coding": [
            {
              "system": "http://terminology.hl7.org/CodeSystem/v2-0203",
              "code": "ACSN",
              "display": "Accession ID"
            }
          ]
        },
        "system": "http://sys-ids.kemkes.go.id/acsn/{{Org_id}}",
        "value": "{{ACSN}}-CXR"
      },
      {
        "system": "urn:dicom:uid",
        "value": "urn:oid:2.25.REG-399-S25.7.CXR"
      }
    ],
    "modality": [
      {
        "system": "http://dicom.nema.org/resources/ontology/DCM",
        "code": "DX",
        "display": "DX"
      }
    ],
    "numberOfSeries": 1,
    "numberOfInstances": 1,
    "description": "Hasil penilaian klinis: XR Chest PA and lateral.",
    "note": [
      {
        "text": "Foto toraks PA dan lateral."
      }
    ]
  }},{"name":"Observation XR Chest 2 Views","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-RAD-CXR"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CXR}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "imaging",
            "display": "Imaging"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "36643-5",
          "display": "XR Chest 2 Views"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:22:00+00:00",
    "issued": "2026-09-01T03:22:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Radiologi_ID}}",
        "display": "{{Practitioner_Radiologi_name}}"
      }
    ],
    "valueString": "Hemotoraks kanan dan hematoma parasternal kiri. Dua regio, sesuai arteri interkostal kanan dan arteri torakalis interna kiri. Bukan satu nama pembuluh saja.",
    "derivedFrom": [
      {
        "reference": "ImagingStudy/{{ImagingStudy_CXR}}"
      }
    ],
    "note": [
      {
        "text": "Hemotoraks kanan dan hematoma parasternal kiri. Dua regio, sesuai arteri interkostal kanan dan arteri torakalis interna kiri. Bukan satu nama pembuluh saja."
      }
    ]
  }},{"name":"DiagnosticReport XR Chest 2 Views","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/rad",
        "use": "official",
        "value": "RAD-CXR"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CXR}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
            "code": "RAD",
            "display": "Radiology"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "36643-5",
          "display": "XR Chest 2 Views"
        }
      ],
      "text": "XR Chest 2 Views"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:28:00+00:00",
    "issued": "2026-09-01T03:28:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Radiologi_ID}}",
        "display": "{{Practitioner_Radiologi_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "imagingStudy": [
      {
        "reference": "ImagingStudy/{{ImagingStudy_CXR}}"
      }
    ],
    "result": [
      {
        "reference": "Observation/{{Observation_CXR}}"
      }
    ],
    "conclusion": "Hasil sesuai nilai pada Observation.",
    "note": [
      {
        "text": "Hemotoraks kanan dan hematoma parasternal kiri. Dua regio, sesuai arteri interkostal kanan dan arteri torakalis interna kiri. Bukan satu nama pembuluh saja."
      }
    ]
  }}]},{"id":"laboratorium-darah-lengkap","group":"Laboratorium","category":"Laboratorium","kind":"Paket pemeriksaan","name":"Darah lengkap","source":"Pola generator RME","path":"fhir_resources contoh S25.7 / ","summary":"Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: Specimen, ServiceRequest, Observation, DiagnosticReport.","resources":[{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
        "value": "REG-399-S25.7-SP-EDTA",
        "assigner": {
          "reference": "Organization/{{Org_id}}"
        }
      }
    ],
    "status": "available",
    "type": {
      "coding": [
        {
          "system": "http://snomed.info/sct",
          "code": "122555007",
          "display": "Venous blood specimen"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "receivedTime": "2026-09-01T03:14:00+00:00",
    "request": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "collection": {
      "collector": {
        "reference": "Practitioner/{{Practitioner_Perawat_ID}}",
        "display": "{{Practitioner_Perawat_name}}"
      },
      "collectedDateTime": "2026-09-01T03:04:00+00:00",
      "quantity": {
        "value": 10,
        "unit": "mL",
        "system": "http://unitsofmeasure.org",
        "code": "mL",
        "display": "mL"
      },
      "method": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "82078001",
            "display": "Collection of blood specimen for laboratory"
          }
        ]
      },
      "fastingStatusCodeableConcept": {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
            "code": "NF",
            "display": "The patient indicated they did not fast prior to the procedure."
          }
        ]
      },
      "bodySite": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "280388002",
            "display": "Elbow skin crease"
          }
        ]
      }
    },
    "processing": [
      {
        "procedure": {
          "coding": [
            {
              "system": "http://snomed.info/sct",
              "code": "9265001",
              "display": "Specimen processing"
            }
          ]
        },
        "timeDateTime": "2026-09-01T03:12:00+00:00"
      }
    ],
    "condition": [
      {
        "text": "EDTA untuk darah lengkap."
      }
    ],
    "note": [
      {
        "text": "Catatan contoh."
      }
    ]
  }},{"name":"ServiceRequest CBC panel - Blood by Automated count","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
        "value": "REG-399-S25.7-SR-CBC"
      }
    ],
    "status": "completed",
    "intent": "original-order",
    "priority": "routine",
    "category": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "108252007",
            "display": "Laboratory procedure"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "58410-2",
          "display": "CBC panel - Blood by Automated count"
        },
        {
          "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
          "code": "30599",
          "display": "HEMATOLOGI LENGKAP TANPA LED (HB,  LEUKO,  TROMBO,  JUMLAH ERI,  HT,  MCV,  MCH,  MCHC,  HITUNG JENIS LEUKOSIT)"
        }
      ],
      "text": "CBC panel - Blood by Automated count"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2026-09-01T02:32:00+00:00",
    "authoredOn": "2026-09-01T02:32:00+00:00",
    "requester": {
      "reference": "Practitioner/{{Practitioner_ID}}",
      "display": "{{Practitioner_name}}"
    },
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      }
    ],
    "reasonCode": [
      {
        "coding": [
          {
            "system": "http://hl7.org/fhir/sid/icd-10",
            "code": "S25.7",
            "display": "Injury of multiple blood vessels of thorax"
          }
        ],
        "text": "Darah lengkap serial pada dua sumber perdarahan"
      }
    ],
    "note": [
      {
        "text": "Pemeriksaan diminta karena panel darah lengkap."
      }
    ]
  }},{"name":"Observation Hemoglobin [Mass/volume] in Blood","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-CBCHB"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "718-7",
          "display": "Hemoglobin [Mass/volume] in Blood"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 9.8,
      "unit": "g/dL",
      "system": "http://unitsofmeasure.org",
      "code": "g/dL"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Hemoglobin 9.8 g/dL."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "L",
            "display": "Low"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 12.0,
          "unit": "g/dL",
          "system": "http://unitsofmeasure.org",
          "code": "g/dL"
        },
        "high": {
          "value": 16.0,
          "unit": "g/dL",
          "system": "http://unitsofmeasure.org",
          "code": "g/dL"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"Observation Hematocrit [Volume Fraction] of Blood by Automated count","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-CBCHCT"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "4544-3",
          "display": "Hematocrit [Volume Fraction] of Blood by Automated count"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 30,
      "unit": "%",
      "system": "http://unitsofmeasure.org",
      "code": "%"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Hematokrit 30%."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "L",
            "display": "Low"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 36,
          "unit": "%",
          "system": "http://unitsofmeasure.org",
          "code": "%"
        },
        "high": {
          "value": 46,
          "unit": "%",
          "system": "http://unitsofmeasure.org",
          "code": "%"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"Observation Leukocytes [#/volume] in Blood by Automated count","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-CBCWBC"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "6690-2",
          "display": "Leukocytes [#/volume] in Blood by Automated count"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 14.2,
      "unit": "10*3/uL",
      "system": "http://unitsofmeasure.org",
      "code": "10*3/uL"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Leukosit 14.2 ribu/uL."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "H",
            "display": "High"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 4.0,
          "unit": "10*3/uL",
          "system": "http://unitsofmeasure.org",
          "code": "10*3/uL"
        },
        "high": {
          "value": 10.0,
          "unit": "10*3/uL",
          "system": "http://unitsofmeasure.org",
          "code": "10*3/uL"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"Observation Platelets [#/volume] in Blood by Automated count","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-CBCPLT"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "777-3",
          "display": "Platelets [#/volume] in Blood by Automated count"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 150,
      "unit": "10*3/uL",
      "system": "http://unitsofmeasure.org",
      "code": "10*3/uL"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Trombosit 150 ribu/uL."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "N",
            "display": "Normal"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 150,
          "unit": "10*3/uL",
          "system": "http://unitsofmeasure.org",
          "code": "10*3/uL"
        },
        "high": {
          "value": 400,
          "unit": "10*3/uL",
          "system": "http://unitsofmeasure.org",
          "code": "10*3/uL"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"DiagnosticReport CBC panel - Blood by Automated count","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
        "use": "official",
        "value": "LAB-CBC"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_CBC}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
            "code": "HM",
            "display": "Hematology"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "58410-2",
          "display": "CBC panel - Blood by Automated count"
        }
      ],
      "text": "CBC panel - Blood by Automated count"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:44:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "result": [
      {
        "id": "1",
        "reference": "Observation/{{Observation_CBCHB}}"
      },
      {
        "id": "2",
        "reference": "Observation/{{Observation_CBCHCT}}"
      },
      {
        "id": "3",
        "reference": "Observation/{{Observation_CBCWBC}}"
      },
      {
        "id": "4",
        "reference": "Observation/{{Observation_CBCPLT}}"
      }
    ],
    "conclusion": "Hasil sesuai nilai pada Observation.",
    "note": [
      {
        "text": "Hemoglobin 9,8 g/dL. Syok yang belum penuh masih menunjukkan darah yang belum selesai dikuasai."
      }
    ],
    "specimen": [
      {
        "reference": "Specimen/{{Specimen_EDTA}}"
      }
    ]
  }}]},{"id":"laboratorium-pt-dan-aptt","group":"Laboratorium","category":"Laboratorium","kind":"Paket pemeriksaan","name":"PT dan aPTT","source":"Pola generator RME","path":"fhir_resources contoh S25.7 / ","summary":"Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: Specimen, ServiceRequest, Observation, DiagnosticReport.","resources":[{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
        "value": "REG-399-S25.7-SP-CITRAT",
        "assigner": {
          "reference": "Organization/{{Org_id}}"
        }
      }
    ],
    "status": "available",
    "type": {
      "coding": [
        {
          "system": "http://snomed.info/sct",
          "code": "119297000",
          "display": "Blood specimen"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "receivedTime": "2026-09-01T03:14:00+00:00",
    "request": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_COAG}}"
      }
    ],
    "collection": {
      "collector": {
        "reference": "Practitioner/{{Practitioner_Perawat_ID}}",
        "display": "{{Practitioner_Perawat_name}}"
      },
      "collectedDateTime": "2026-09-01T03:04:00+00:00",
      "quantity": {
        "value": 10,
        "unit": "mL",
        "system": "http://unitsofmeasure.org",
        "code": "mL",
        "display": "mL"
      },
      "method": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "82078001",
            "display": "Collection of blood specimen for laboratory"
          }
        ]
      },
      "fastingStatusCodeableConcept": {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
            "code": "NF",
            "display": "The patient indicated they did not fast prior to the procedure."
          }
        ]
      },
      "bodySite": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "280388002",
            "display": "Elbow skin crease"
          }
        ]
      }
    },
    "processing": [
      {
        "procedure": {
          "coding": [
            {
              "system": "http://snomed.info/sct",
              "code": "9265001",
              "display": "Specimen processing"
            }
          ]
        },
        "timeDateTime": "2026-09-01T03:12:00+00:00"
      }
    ],
    "condition": [
      {
        "text": "Sitrat untuk PT dan aPTT."
      }
    ],
    "note": [
      {
        "text": "Catatan contoh."
      }
    ]
  }},{"name":"ServiceRequest PT and aPTT panel - Platelet poor plasma by Coagulation assay","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
        "value": "REG-399-S25.7-SR-COAG"
      }
    ],
    "status": "completed",
    "intent": "original-order",
    "priority": "routine",
    "category": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "108252007",
            "display": "Laboratory procedure"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "34529-8",
          "display": "PT and aPTT panel - Platelet poor plasma by Coagulation assay"
        },
        {
          "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
          "code": "30166",
          "display": "APTT/PTTK"
        }
      ],
      "text": "PT and aPTT panel - Platelet poor plasma by Coagulation assay"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2026-09-01T02:32:00+00:00",
    "authoredOn": "2026-09-01T02:32:00+00:00",
    "requester": {
      "reference": "Practitioner/{{Practitioner_ID}}",
      "display": "{{Practitioner_name}}"
    },
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      }
    ],
    "reasonCode": [
      {
        "coding": [
          {
            "system": "http://hl7.org/fhir/sid/icd-10",
            "code": "S25.7",
            "display": "Injury of multiple blood vessels of thorax"
          }
        ],
        "text": "Hemostasis dan fibrinogen pada perdarahan dari dua pembuluh"
      }
    ],
    "note": [
      {
        "text": "Pemeriksaan diminta karena panel PT aPTT."
      }
    ]
  }},{"name":"Observation Prothrombin time (PT)","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-PT"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_COAG}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "5902-2",
          "display": "Prothrombin time (PT)"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 12.2,
      "unit": "s",
      "system": "http://unitsofmeasure.org",
      "code": "s"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_CITRAT}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: PT 12.2 detik."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "N",
            "display": "Normal"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 11,
          "unit": "s",
          "system": "http://unitsofmeasure.org",
          "code": "s"
        },
        "high": {
          "value": 13.5,
          "unit": "s",
          "system": "http://unitsofmeasure.org",
          "code": "s"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"Observation aPTT in Platelet poor plasma by Coagulation assay","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-APTT"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_COAG}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "14979-9",
          "display": "aPTT in Platelet poor plasma by Coagulation assay"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 30,
      "unit": "s",
      "system": "http://unitsofmeasure.org",
      "code": "s"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_CITRAT}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: aPTT 30 detik."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "N",
            "display": "Normal"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 25,
          "unit": "s",
          "system": "http://unitsofmeasure.org",
          "code": "s"
        },
        "high": {
          "value": 35,
          "unit": "s",
          "system": "http://unitsofmeasure.org",
          "code": "s"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"DiagnosticReport PT and aPTT panel - Platelet poor plasma by Coagulation assay","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
        "use": "official",
        "value": "LAB-COAG"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_COAG}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
            "code": "HM",
            "display": "Hematology"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "34529-8",
          "display": "PT and aPTT panel - Platelet poor plasma by Coagulation assay"
        }
      ],
      "text": "PT and aPTT panel - Platelet poor plasma by Coagulation assay"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:44:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "result": [
      {
        "id": "1",
        "reference": "Observation/{{Observation_PT}}"
      },
      {
        "id": "2",
        "reference": "Observation/{{Observation_APTT}}"
      }
    ],
    "conclusion": "Hasil sesuai nilai pada Observation.",
    "note": [
      {
        "text": "Koagulasi dinilai."
      }
    ],
    "specimen": [
      {
        "reference": "Specimen/{{Specimen_CITRAT}}"
      }
    ]
  }}]},{"id":"laboratorium-fungsi-ginjal","group":"Laboratorium","category":"Laboratorium","kind":"Paket pemeriksaan","name":"Fungsi ginjal","source":"Pola generator RME","path":"fhir_resources contoh S25.7 / ","summary":"Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: Specimen, ServiceRequest, Observation, DiagnosticReport.","resources":[{"name":"Specimen","resourceType":"Specimen","body":{
    "resourceType": "Specimen",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/specimen/{{Org_id}}",
        "value": "REG-399-S25.7-SP-SERUM",
        "assigner": {
          "reference": "Organization/{{Org_id}}"
        }
      }
    ],
    "status": "available",
    "type": {
      "coding": [
        {
          "system": "http://snomed.info/sct",
          "code": "119364003",
          "display": "Serum specimen"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "receivedTime": "2026-09-01T03:14:00+00:00",
    "request": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_RENAL}}"
      }
    ],
    "collection": {
      "collector": {
        "reference": "Practitioner/{{Practitioner_Perawat_ID}}",
        "display": "{{Practitioner_Perawat_name}}"
      },
      "collectedDateTime": "2026-09-01T03:04:00+00:00",
      "quantity": {
        "value": 10,
        "unit": "mL",
        "system": "http://unitsofmeasure.org",
        "code": "mL",
        "display": "mL"
      },
      "method": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "82078001",
            "display": "Collection of blood specimen for laboratory"
          }
        ]
      },
      "fastingStatusCodeableConcept": {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0916",
            "code": "NF",
            "display": "The patient indicated they did not fast prior to the procedure."
          }
        ]
      },
      "bodySite": {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "280388002",
            "display": "Elbow skin crease"
          }
        ]
      }
    },
    "processing": [
      {
        "procedure": {
          "coding": [
            {
              "system": "http://snomed.info/sct",
              "code": "9265001",
              "display": "Specimen processing"
            }
          ]
        },
        "timeDateTime": "2026-09-01T03:12:00+00:00"
      }
    ],
    "condition": [
      {
        "text": "Serum kimia dari satu venipuncture."
      }
    ],
    "note": [
      {
        "text": "Catatan contoh."
      }
    ]
  }},{"name":"ServiceRequest Renal function 2000 panel - Serum or Plasma","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
        "value": "REG-399-S25.7-SR-RENAL"
      }
    ],
    "status": "completed",
    "intent": "original-order",
    "priority": "routine",
    "category": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "108252007",
            "display": "Laboratory procedure"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "24362-6",
          "display": "Renal function 2000 panel - Serum or Plasma"
        },
        {
          "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
          "code": "30691.SP027",
          "display": "Kreatinin, Darah"
        }
      ],
      "text": "Renal function 2000 panel - Serum or Plasma"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2026-09-01T02:32:00+00:00",
    "authoredOn": "2026-09-01T02:32:00+00:00",
    "requester": {
      "reference": "Practitioner/{{Practitioner_ID}}",
      "display": "{{Practitioner_name}}"
    },
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      }
    ],
    "reasonCode": [
      {
        "coding": [
          {
            "system": "http://hl7.org/fhir/sid/icd-10",
            "code": "S25.7",
            "display": "Injury of multiple blood vessels of thorax"
          }
        ],
        "text": "Kreatinin pada perdarahan dan kemungkinan kontras"
      }
    ],
    "note": [
      {
        "text": "Pemeriksaan diminta karena panel fungsi ginjal."
      }
    ]
  }},{"name":"Observation Creatinine [Mass/volume] in Serum or Plasma","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-CREAT"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_RENAL}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "2160-0",
          "display": "Creatinine [Mass/volume] in Serum or Plasma"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 1.2,
      "unit": "mg/dL",
      "system": "http://unitsofmeasure.org",
      "code": "mg/dL"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_SERUM}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Kreatinin 1.2 mg/dL."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "N",
            "display": "Normal"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 0.6,
          "unit": "mg/dL",
          "system": "http://unitsofmeasure.org",
          "code": "mg/dL"
        },
        "high": {
          "value": 1.2,
          "unit": "mg/dL",
          "system": "http://unitsofmeasure.org",
          "code": "mg/dL"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"Observation Urea nitrogen [Mass/volume] in Serum or Plasma","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-UREA"
      }
    ],
    "status": "final",
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_RENAL}}"
      }
    ],
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "3094-0",
          "display": "Urea nitrogen [Mass/volume] in Serum or Plasma"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueQuantity": {
      "value": 19,
      "unit": "mg/dL",
      "system": "http://unitsofmeasure.org",
      "code": "mg/dL"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_SERUM}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Ureum 19 mg/dL."
      }
    ],
    "interpretation": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v3-ObservationInterpretation",
            "code": "N",
            "display": "Normal"
          }
        ]
      }
    ],
    "referenceRange": [
      {
        "low": {
          "value": 7,
          "unit": "mg/dL",
          "system": "http://unitsofmeasure.org",
          "code": "mg/dL"
        },
        "high": {
          "value": 20,
          "unit": "mg/dL",
          "system": "http://unitsofmeasure.org",
          "code": "mg/dL"
        },
        "text": "Normal"
      }
    ]
  }},{"name":"DiagnosticReport Renal function 2000 panel - Serum or Plasma","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
        "use": "official",
        "value": "LAB-RENAL"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_RENAL}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
            "code": "CH",
            "display": "Chemistry"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "24362-6",
          "display": "Renal function 2000 panel - Serum or Plasma"
        }
      ],
      "text": "Renal function 2000 panel - Serum or Plasma"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:44:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "result": [
      {
        "id": "1",
        "reference": "Observation/{{Observation_CREAT}}"
      },
      {
        "id": "2",
        "reference": "Observation/{{Observation_UREA}}"
      }
    ],
    "conclusion": "Hasil sesuai nilai pada Observation.",
    "note": [
      {
        "text": "Fungsi ginjal dinilai."
      }
    ],
    "specimen": [
      {
        "reference": "Specimen/{{Specimen_SERUM}}"
      }
    ]
  }}]},{"id":"laboratorium-golongan-darah-abo-dan-rhesus","group":"Laboratorium","category":"Laboratorium","kind":"Paket pemeriksaan","name":"Golongan darah ABO dan Rhesus","source":"Pola generator RME","path":"fhir_resources contoh S25.7 / ","summary":"Paket. ServiceRequest dan DiagnosticReport memakai kode panel. Setiap hasil adalah Observation sendiri. Resource: ServiceRequest, Observation, DiagnosticReport.","resources":[{"name":"ServiceRequest ABO and Rh group panel - Blood","resourceType":"ServiceRequest","body":{
    "resourceType": "ServiceRequest",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/servicerequest/{{Org_id}}",
        "value": "REG-399-S25.7-SR-GOLDA"
      }
    ],
    "status": "completed",
    "intent": "original-order",
    "priority": "routine",
    "category": [
      {
        "coding": [
          {
            "system": "http://snomed.info/sct",
            "code": "108252007",
            "display": "Laboratory procedure"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "34530-6",
          "display": "ABO and Rh group panel - Blood"
        },
        {
          "system": "http://terminology.kemkes.go.id/CodeSystem/kptl",
          "code": "30573",
          "display": "GOLONGAN DARAH/GOL.DARAH (ABO) + RHESUS"
        }
      ],
      "text": "ABO and Rh group panel - Blood"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "occurrenceDateTime": "2026-09-01T02:32:00+00:00",
    "authoredOn": "2026-09-01T02:32:00+00:00",
    "requester": {
      "reference": "Practitioner/{{Practitioner_ID}}",
      "display": "{{Practitioner_name}}"
    },
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      }
    ],
    "reasonCode": [
      {
        "coding": [
          {
            "system": "http://hl7.org/fhir/sid/icd-10",
            "code": "S25.7",
            "display": "Injury of multiple blood vessels of thorax"
          }
        ],
        "text": "Menentukan golongan darah ABO dan Rhesus"
      }
    ],
    "note": [
      {
        "text": "Pemeriksaan diminta karena paket ABO dan Rhesus."
      }
    ]
  }},{"name":"Observation ABO group [Type] in Blood","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-LAB-ABO"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_GOLDA}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "883-9",
          "display": "ABO group [Type] in Blood"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueCodeableConcept": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "LA19708-9",
          "display": "Group O"
        }
      ],
      "text": "Group O"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Golongan darah ABO: O."
      }
    ]
  }},{"name":"Observation Rh [Type] in Blood","resourceType":"Observation","body":{
    "resourceType": "Observation",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/observation/{{Org_id}}",
        "value": "O-LAB-RHESUS"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_GOLDA}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/observation-category",
            "code": "laboratory",
            "display": "Laboratory"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "10331-7",
          "display": "Rh [Type] in Blood"
        }
      ]
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:04:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "valueCodeableConcept": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "LA6576-8",
          "display": "Positive"
        }
      ],
      "text": "Positive"
    },
    "specimen": {
      "reference": "Specimen/{{Specimen_EDTA}}"
    },
    "note": [
      {
        "text": "Hasil penilaian klinis: Rhesus positif."
      }
    ]
  }},{"name":"DiagnosticReport ABO and Rh group panel - Blood","resourceType":"DiagnosticReport","body":{
    "resourceType": "DiagnosticReport",
    "identifier": [
      {
        "system": "http://sys-ids.kemkes.go.id/diagnostic/{{Org_id}}/lab",
        "use": "official",
        "value": "LAB-GOLDA"
      }
    ],
    "basedOn": [
      {
        "reference": "ServiceRequest/{{ServiceRequest_GOLDA}}"
      }
    ],
    "status": "final",
    "category": [
      {
        "coding": [
          {
            "system": "http://terminology.hl7.org/CodeSystem/v2-0074",
            "code": "BLB",
            "display": "Blood Bank"
          }
        ]
      }
    ],
    "code": {
      "coding": [
        {
          "system": "http://loinc.org",
          "code": "34530-6",
          "display": "ABO and Rh group panel - Blood"
        }
      ],
      "text": "ABO and Rh group panel - Blood"
    },
    "subject": {
      "reference": "Patient/{{Patient_id}}",
      "display": "{{Patient_Name}}"
    },
    "encounter": {
      "reference": "Encounter/{{Encounter_id}}"
    },
    "effectiveDateTime": "2026-09-01T03:44:00+00:00",
    "issued": "2026-09-01T03:44:00+00:00",
    "performer": [
      {
        "reference": "Practitioner/{{Practitioner_Lab_ID}}",
        "display": "{{Practitioner_Lab_name}}"
      },
      {
        "reference": "Organization/{{Org_id}}"
      }
    ],
    "result": [
      {
        "id": "1",
        "reference": "Observation/{{Observation_ABO}}"
      },
      {
        "id": "2",
        "reference": "Observation/{{Observation_RHESUS}}"
      }
    ],
    "conclusion": "Hasil sesuai nilai pada Observation.",
    "note": [
      {
        "text": "Golongan darah O rhesus positif."
      }
    ],
    "specimen": [
      {
        "reference": "Specimen/{{Specimen_EDTA}}"
      }
    ]
  }}]},{"id":"varian-umum-keluhan-utama","group":"Anamnesis","category":"Varian umum","kind":"Template generator","name":"Keluhan utama","source":"Repository Mapping Variabel RME","path":"01-keluhan-utama.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Keluhan utama","resourceType":"Condition","body":{
  "resourceType": "Condition",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
        "code": "active",
        "display": "Active"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-ver-status",
        "code": "unconfirmed",
        "display": "Unconfirmed"
      }
    ]
  },
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.kemkes.go.id",
          "code": "chief-complaint",
          "display": "Chief Complaint"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "{{snomed_keluhan}}",
        "display": "{{preferred_term}}"
      }
    ],
    "text": "{{preferred_term}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "onsetDateTime": "{{tanggal_onset_keluhan}}",
  "recordedDate": "{{tanggal_kunjungan}}",
  "recorder": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "asserter": {
    "reference": "Patient/{{Patient_id}}"
  },
  "note": [
    {
      "text": "{{kalimat keluhan utama}}"
    }
  ]
}}]},{"id":"varian-umum-keluhan-penyerta","group":"Anamnesis","category":"Varian umum","kind":"Template generator","name":"Keluhan penyerta","source":"Repository Mapping Variabel RME","path":"02-keluhan-penyerta.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Keluhan penyerta","resourceType":"Condition","body":{
  "resourceType": "Condition",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
        "code": "active",
        "display": "Active"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-ver-status",
        "code": "unconfirmed",
        "display": "Unconfirmed"
      }
    ]
  },
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/condition-category",
          "code": "problem-list-item",
          "display": "Problem List Item"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "{{snomed_keluhan}}",
        "display": "{{preferred_term}}"
      }
    ],
    "text": "{{preferred_term}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "onsetDateTime": "{{tanggal_onset_keluhan}}",
  "recordedDate": "{{tanggal_kunjungan}}",
  "recorder": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "asserter": {
    "reference": "Patient/{{Patient_id}}"
  },
  "note": [
    {
      "text": "{{kalimat keluhan penyerta}}"
    }
  ]
}}]},{"id":"varian-umum-diagnosis-kunjungan","group":"Diagnosis","category":"Varian umum","kind":"Template generator","name":"Diagnosis kunjungan","source":"Repository Mapping Variabel RME","path":"03-diagnosis-kunjungan.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Diagnosis kunjungan","resourceType":"Condition","body":{
  "resourceType": "Condition",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
        "code": "active",
        "display": "Active"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-ver-status",
        "code": "confirmed",
        "display": "Confirmed"
      }
    ]
  },
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.hl7.org/CodeSystem/condition-category",
          "code": "encounter-diagnosis",
          "display": "Encounter Diagnosis"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://hl7.org/fhir/sid/icd-10",
        "code": "{{icd10}}",
        "display": "{{display_icd10}}"
      }
    ],
    "text": "{{display_icd10}}"
  },
  "severity": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "6736007",
        "display": "Moderate"
      }
    ],
    "text": "Moderate"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "onsetDateTime": "{{tanggal_kunjungan}}",
  "recordedDate": "{{tanggal_kunjungan}}",
  "recorder": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "asserter": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "note": [
    {
      "text": "{{kalimat diagnosis}}"
    }
  ]
}}]},{"id":"varian-umum-riwayat-penyakit","group":"Anamnesis","category":"Varian umum","kind":"Template generator","name":"Riwayat penyakit","source":"Repository Mapping Variabel RME","path":"04-riwayat-penyakit.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Riwayat penyakit","resourceType":"Condition","body":{
  "resourceType": "Condition",
  "clinicalStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-clinical",
        "code": "inactive",
        "display": "Inactive"
      }
    ]
  },
  "verificationStatus": {
    "coding": [
      {
        "system": "http://terminology.hl7.org/CodeSystem/condition-ver-status",
        "code": "unconfirmed",
        "display": "Unconfirmed"
      }
    ]
  },
  "category": [
    {
      "coding": [
        {
          "system": "http://terminology.kemkes.go.id",
          "code": "previous-condition",
          "display": "Previous Condition"
        }
      ]
    }
  ],
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "{{snomed_history_of}}",
        "display": "{{History of …}}"
      }
    ],
    "text": "{{History of …}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "recordedDate": "{{tanggal_kunjungan}}",
  "recorder": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "asserter": {
    "reference": "Patient/{{Patient_id}}"
  },
  "note": [
    {
      "text": "{{kalimat riwayat penyakit}}"
    }
  ]
}}]},{"id":"varian-umum-tindakan-kunjungan","group":"Tindakan","category":"Varian umum","kind":"Template generator","name":"Tindakan kunjungan","source":"Repository Mapping Variabel RME","path":"05-tindakan-kunjungan.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Tindakan kunjungan","resourceType":"Procedure","body":{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "387713003",
        "display": "Surgical procedure"
      }
    ],
    "text": "Surgical procedure"
  },
  "code": {
    "coding": [
      {
        "system": "http://hl7.org/fhir/sid/icd-9-cm",
        "code": "{{icd9}}",
        "display": "{{display_icd9}}"
      },
      {
        "system": "http://snomed.info/sct",
        "code": "{{snomed_tindakan}}",
        "display": "{{preferred_term}}"
      }
    ],
    "text": "{{kalimat tindakan}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "performedPeriod": {
    "start": "{{tanggal_kunjungan}}",
    "end": "{{tanggal_pulang}}"
  },
  "performer": [
    {
      "actor": {
        "reference": "Practitioner/{{Practitioner_id}}"
      }
    }
  ],
  "note": [
    {
      "text": "{{kalimat tindakan}}"
    }
  ]
}}]},{"id":"varian-umum-riwayat-tindakan","group":"Tindakan","category":"Varian umum","kind":"Template generator","name":"Riwayat tindakan","source":"Repository Mapping Variabel RME","path":"06-riwayat-tindakan.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Riwayat tindakan","resourceType":"Procedure","body":{
  "resourceType": "Procedure",
  "status": "completed",
  "category": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "416940007",
        "display": "Past history of procedure"
      }
    ],
    "text": "Past history of procedure"
  },
  "code": {
    "coding": [
      {
        "system": "http://snomed.info/sct",
        "code": "{{snomed_riwayat_tindakan}}",
        "display": "{{preferred_term}}"
      }
    ],
    "text": "{{preferred_term}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}",
    "display": "Prosedur dilakukan sebelum pasien datang ke faskes"
  },
  "note": [
    {
      "text": "{{kalimat riwayat tindakan}}"
    }
  ]
}}]},{"id":"varian-umum-alasan-permintaan","group":"Diagnosis","category":"Varian umum","kind":"Template generator","name":"Alasan permintaan","source":"Repository Mapping Variabel RME","path":"07-alasan-permintaan-icd10.json","summary":"Bentuk resource yang dipakai ulang. Placeholder diisi dari data kunjungan.","resources":[{"name":"Alasan permintaan","resourceType":"ServiceRequest","body":{
  "resourceType": "ServiceRequest",
  "status": "completed",
  "intent": "original-order",
  "priority": "routine",
  "code": {
    "coding": [
      {
        "system": "{{system_tindakan}}",
        "code": "{{kode_tindakan}}",
        "display": "{{display_tindakan}}"
      }
    ],
    "text": "{{nama pemeriksaan}}"
  },
  "subject": {
    "reference": "Patient/{{Patient_id}}"
  },
  "encounter": {
    "reference": "Encounter/{{Encounter_id}}"
  },
  "occurrenceDateTime": "{{tanggal_kunjungan}}",
  "authoredOn": "{{tanggal_kunjungan}}",
  "requester": {
    "reference": "Practitioner/{{Practitioner_id}}"
  },
  "reasonCode": [
    {
      "coding": [
        {
          "system": "http://hl7.org/fhir/sid/icd-10",
          "code": "{{icd10}}",
          "display": "{{display_icd10}}"
        }
      ],
      "text": "{{kalimat alasan klinis}}"
    }
  ],
  "note": [
    {
      "text": "{{kalimat alasan klinis}}"
    }
  ]
}}]},{"id":"laboratorium-hemoglobin","group":"Laboratorium","category":"Laboratorium","kind":"Panel tunggal","name":"Hemoglobin","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Pemeriksaan tunggal. ServiceRequest, Observation, dan DiagnosticReport memakai LOINC yang sama. Angka hasil adalah contoh. KPTL tarif hemoglobin tunggal tidak dikunci di sini.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Specimen","resourceType":"Specimen","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]},{"id":"pemeriksaan-penunjang-eeg","group":"Pemeriksaan penunjang","category":"Pemeriksaan penunjang","kind":"Diagnostik","name":"EEG","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Bukan laboratorium dan bukan radiologi. Permintaan memakai ICD-9-CM, SNOMED, dan KPTL. Temuan di Observation. Kesimpulan dan saran di DiagnosticReport.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Procedure","resourceType":"Procedure","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]},{"id":"radiologi-transcranial-doppler","group":"Radiologi","category":"Radiologi","kind":"Ultrasonografi","name":"Transcranial Doppler","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Klinis di reasonCode. Pulsatility index di Observation angka. Temuan naratif di Observation lain. Kesan di conclusion, usul di note.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Procedure","resourceType":"Procedure","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]},{"id":"radiologi-usg-ginekologi","group":"Radiologi","category":"Radiologi","kind":"Ultrasonografi","name":"USG ginekologi","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Hasil pemeriksaan di Observation.valueString. Kesan di DiagnosticReport.conclusion. Usulan di note.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Procedure","resourceType":"Procedure","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]},{"id":"skrining-m-chat","group":"Skrining","category":"Skrining","kind":"Kuesioner","name":"M-CHAT","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Skor di Observation. Interpretasi di conclusion. Anjuran di note. SNOMED yang ada adalah M-CHAT, sedangkan KPTL 14986 menyebut MCHATR/F. Tidak ada kode SNOMED khusus M-CHAT-R di terminology.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Procedure","resourceType":"Procedure","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]},{"id":"skrining-raven-spm","group":"Skrining","category":"Skrining","kind":"Psikometri","name":"Raven SPM","source":"Mapping yang sudah dibahas","path":"Diskusi mapping pemeriksaan","summary":"Skor mentah di Observation.valueInteger. Persentil dan interpretasi di conclusion karena tidak ada value set grade Raven di SATUSEHAT. Kategori laporan OTH.","resources":[{"name":"ServiceRequest","resourceType":"ServiceRequest","body":{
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
}},{"name":"Observation","resourceType":"Observation","body":{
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
}},{"name":"DiagnosticReport","resourceType":"DiagnosticReport","body":{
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
}}]}]};
import {
  ClinicalOutcomeMetric,
  ConsultationBooking,
  Department,
  DiagnosticStudy,
  Specialist,
} from '../types/hospital';

export const EMERGENCY_PHONE_RAW = '+12443447253';
export const EMERGENCY_PHONE_DISPLAY = '+1 244 344 7253';
export const INTERNATIONAL_DESK_PHONE_RAW = '+390264108200';
export const INTERNATIONAL_DESK_PHONE_DISPLAY = '+39 02 6410 8200';

export const HOSPITAL_IMAGES = {
  architectureUrl:
    '/src/assets/images/hero_hospital_architecture_1795614517472.jpg',
  surgicalSuiteUrl:
    '/src/assets/images/dept_surgical_suite_1795614518376.jpg',
  diagnosticMriUrl:
    '/src/assets/images/dept_diagnostic_mri_1795614518798.jpg',
};

export const CAPACITY_METRICS = [
  {
    value: 'Livello 3',
    label: 'Terapia Intensiva ICU',
    detail: '14 suite di isolamento su 18 disponibili',
  },
  {
    value: '8 Sale',
    label: 'Sale a Flusso Laminare',
    detail: 'Filtrazione sterile ISO Classe 5',
  },
  {
    value: '< 9 min',
    label: 'Triage Ictus e Traumi',
    detail: 'Accesso diretto ambulanza 24/7',
  },
  {
    value: '11 Lingue',
    label: 'Sportello Pazienti Esteri',
    detail: 'Fatturazione diretta assicurazioni UE e Svizzera',
  },
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'orthopaedics',
    name: 'Istituto di Ortopedia',
    category: 'surgical',
    categoryLabel: 'Istituto Chirurgico',
    accreditation: 'Accreditato JCI · Centro EndoCert',
    headOfDepartment: 'Prof. Antonio Bianchi, MD, FRCS',
    capabilityMetric: 'Sale Operatorie a Flusso Laminare',
    secondaryMetric: 'Artroplastica Robot-Assistita',
    summary:
      'Ricostruzione articolare terziaria, microchirurgia spinale complessa e ricostruzione legamentosa sportiva con navigazione ottica.',
    clinicalNarrative:
      'Il nostro Istituto di Ortopedia integra la modellazione cinematica TC 3D preoperatoria con sale operatorie ultra-pulite ISO Classe 5. Ogni candidato chirurgico segue un percorso multidisciplinare di recupero rapido studiato per ripristinare il carico autonomo entro 24 ore.',
    imageUrl: HOSPITAL_IMAGES.surgicalSuiteUrl,
    imageAlt:
      'Sala operatoria ibrida ortopedica a flusso laminare presso Istituto Clinico Aurelia',
    equipment: [
      'Piattaforme Robotiche per Artroplastica MAKO & ROSA',
      'Sale Operatorie a Flusso Laminare Orizzontale ISO Classe 5',
      'Navigazione Spinale Intraoperatoria 3D O-Arm',
      'Stereoradiografia Corporea a Bassa Dose EOS',
    ],
    preparationGuidelines: [
      'Completare emocromo basale, profilo coagulativo e screening nasale MRSA 72 ore prima.',
      'Caricare radiografie sotto carico o serie DICOM RM 1.5T/3T precedenti tramite il Portale Pazienti.',
      'Sospendere gli anticoagulanti orali esclusivamente su indicazione scritta dell’Ambulatorio Pre-Anestesia.',
    ],
    protocols: [
      {
        code: 'ORT-410',
        title: 'Artroprotesi Totale d’Anca Robotica (Approccio Anteriore)',
        duration: '95 min',
        stay: '3 Notti di Degenza',
        tariffRange: '€14.800 – €17.200',
        description:
          'Sostituzione protesica anteriore mini-invasiva a risparmio muscolare con allineamento 3D personalizzato e mobilizzazione precoce.',
      },
      {
        code: 'ORT-422',
        title: 'Microdiscectomia Lombare Mini-Invasiva',
        duration: '70 min',
        stay: '1–2 Notti di Degenza',
        tariffRange: '€8.900 – €10.500',
        description:
          'Decompressione tubulare ad alto ingrandimento per compressione radicolare con neuromonitoraggio intraoperatorio.',
      },
      {
        code: 'ORT-435',
        title: 'Ricostruzione Complessa di Revisione del Ginocchio',
        duration: '130 min',
        stay: '4–5 Notti di Degenza',
        tariffRange: '€18.400 – €21.000',
        description:
          'Artroplastica di revisione modulare in titanio con bilanciamento cinematico e fisioterapia dedicata in reparto.',
      },
    ],
  },
  {
    id: 'cardiothoracic',
    name: 'Centro Cardiotoracico e Vascolare',
    category: 'surgical',
    categoryLabel: 'Istituto Chirurgico',
    accreditation: 'Centro di Eccellenza ESC · ISO 9001',
    headOfDepartment: 'Dott.ssa Anna Fischer, MD, FESC',
    capabilityMetric: '2 Sale Ibride Endovascolari',
    secondaryMetric: 'Equipe PCI Primaria & Valvolare 24/7',
    summary:
      'Riparazione valvolare mini-invasiva, rivascolarizzazione coronarica e interventi strutturali transcatetere.',
    clinicalNarrative:
      'Attivo in due sale ibride di angiografia e cardiochirurgia, il Centro Cardiotoracico riunisce cardiochirurghi, cardiologi interventisti e cardioanestesisti dedicati per cure cardiache strutturali in un’unica sessione.',
    imageUrl: HOSPITAL_IMAGES.surgicalSuiteUrl,
    imageAlt: 'Sala ibrida di emodinamica e cardiochirurgia',
    equipment: [
      'Sala Ibrida Biplana per Angiografia e Fluoroscopia Valvolare',
      'Ecocardiografia Transesofagea 3D (TEE)',
      'Toracoscopia Valvolare Endoscopica Mini-Invasiva',
      'Supporto ECMO (Ossigenazione Extracorporea a Membrana)',
    ],
    preparationGuidelines: [
      'Digiuno da cibi solidi per 8 ore prima di procedure transcatetere o toraciche.',
      'Portare ecocardiogramma recente, coronarografia ed esami di funzionalità renale.',
      'Presa in carico riabilitativa cardiologica dedicata pianificata prima della dimissione al Giorno 5.',
    ],
    protocols: [
      {
        code: 'CAR-201',
        title: 'Impianto Valvolare Aortico Transcatetere (TAVI)',
        duration: '85 min',
        stay: '3 Notti Monitorate',
        tariffRange: '€24.500 – €28.000',
        description:
          'Sostituzione valvolare aortica transfemorale autoespandibile o su pallone in sedazione cosciente.',
      },
      {
        code: 'CAR-214',
        title: 'Riparazione Valvolare Mitralica Mini-Invasiva',
        duration: '160 min',
        stay: '5–6 Notti di Degenza',
        tariffRange: '€22.000 – €25.500',
        description:
          'Anuloplastica endoscopica in mini-toracotomia destra con conservazione dell’anatomia valvolare senza sternotomia.',
      },
    ],
  },
  {
    id: 'critical-care',
    name: 'Terapia Intensiva di Livello 3 & Rianimazione',
    category: 'critical-care',
    categoryLabel: 'Terapia Intensiva',
    accreditation: 'Conforme ESICM · Rapporto Infermieristico 1:1',
    headOfDepartment: 'Prof. Elias Fischer, MD, PhD',
    capabilityMetric: 'Terapia Intensiva Livello 3 · 18 Posti Isolamento',
    secondaryMetric: 'Copertura Rianimatori 24/7',
    summary:
      'Supporto vitale multiorgano continuo, monitoraggio neuro-cardiaco post-operatorio e stabilizzazione acuta dell’ictus.',
    clinicalNarrative:
      'Ogni postazione di terapia intensiva è una camera singola di isolamento a pressione negativa o positiva con telemetria emodinamica invasiva continua, ecografia bed-side e sale dedicate ai familiari.',
    imageUrl: HOSPITAL_IMAGES.architectureUrl,
    imageAlt: 'Padiglione di terapia intensiva Istituto Clinico Aurelia',
    equipment: [
      '18 Suite Singole di Terapia Intensiva con Filtrazione HEPA',
      'Telemetria Continua EEG e Pressione Intracranica',
      'Dialisi Continua CRRT al Letto e Supporto ECMO',
      'Laboratorio Rapido Integrato Emogasanalisi e Coagulazione',
    ],
    preparationGuidelines: [
      'Trasferimenti interospedalieri in ambulanza o elisoccorso coordinati 24/7 dalla Centrale Operativa Clinica.',
      'Colloqui clinici immediati con i familiari condotti due volte al giorno dal medico rianimatore.',
    ],
    protocols: [
      {
        code: 'ICU-101',
        title: 'Monitoraggio Post-Chirurgico ad Alta Intensità (24h)',
        duration: '24 ore',
        stay: 'Sub-Intensiva ICU',
        tariffRange: '€2.800 / 24h',
        description:
          'Assistenza infermieristica 1:1, tracciamento emodinamico arterioso invasivo e titolazione analgesica multimodale.',
      },
      {
        code: 'ICU-108',
        title: 'Stabilizzazione Neuro-Critica & Ictus Acuto',
        duration: '48–72 ore',
        stay: 'Isolamento Livello 3',
        tariffRange: '€3.600 / 24h',
        description:
          'Recupero rapido post-trombolisi/trombectomia con monitoraggio continuo della perfusione cerebrale.',
      },
    ],
  },
  {
    id: 'diagnostic-imaging',
    name: 'Diagnostica per Immagini e Interventistica',
    category: 'diagnostics',
    categoryLabel: 'Diagnostica',
    accreditation: 'EuroSafe Imaging 5 Stelle · ESR',
    headOfDepartment: 'Dott.ssa Elena Pischner, MD, EBIR',
    capabilityMetric: 'RM 3-Tesla Wide-Bore & TC Dual-Source',
    secondaryMetric: 'Refertazione Specialistica in Giornata',
    summary:
      'Imaging muscoloscheletrico, neurovascolare e preventivo total-body ad altissima risoluzione con protocolli TC sub-millisievert.',
    clinicalNarrative:
      'Progettata per eliminare la claustrofobia e i tempi di attesa, l’ala diagnostica unisce suite RM 3-Tesla fonoassorbenti con luce naturale e consulenza immediata tra radiologo e paziente.',
    imageUrl: HOSPITAL_IMAGES.diagnosticMriUrl,
    imageAlt:
      'Suite diagnostica di Risonanza Magnetica 3-Tesla con soffitto in rovere',
    equipment: [
      'RM Silenziosa 3-Tesla Wide-Bore da 70 cm',
      'TC Cardiaca Dual-Source Photon-Counting',
      'Scanner Oncologico Digitale PET-TC a Bassa Dose',
      'Ecografia Microvascolare con Mezzo di Contrasto',
    ],
    preparationGuidelines: [
      'Rimuovere tutti gli impianti metallici o verificare la certificazione RM-condizionata prima dell’arrivo.',
      'Creatininemia (eGFR) entro 30 giorni richiesta per protocolli con gadolinio o mezzo di contrasto iodato.',
      'Archivio DICOM ad alta risoluzione e referto radiologico firmato consegnati entro 4 ore.',
    ],
    protocols: [
      {
        code: 'IMG-301',
        title: 'RM Multiparametrica 3-Tesla Encefalo o Colonna',
        duration: '35 min',
        stay: 'Ambulatoriale',
        tariffRange: '€680',
        description:
          'Acquisizione 3D isotropica sub-millimetrica con trattografia e revisione con il radiologo consulente.',
      },
      {
        code: 'IMG-312',
        title: 'Angio-TC Coronarica & Calcium Score',
        duration: '20 min',
        stay: 'Ambulatoriale',
        tariffRange: '€790',
        description:
          'Mappatura coronarica non invasiva sincronizzata ECG a bassissima dose senza cateterismo.',
      },
      {
        code: 'IMG-325',
        title: 'Screening Preventivo Executive RM Total-Body',
        duration: '65 min',
        stay: 'Ambulatoriale',
        tariffRange: '€1.950',
        description:
          'Imaging di diffusione capo-pelvi senza radiazioni abbinato a pannello metabolico di laboratorio.',
      },
    ],
  },
];

export const SPECIALISTS: Specialist[] = [
  {
    id: 'bianchi',
    name: 'Prof. Antonio Bianchi',
    credentials: 'MD, FRCS (Orth), PhD',
    role: 'Direttore di Ortopedia e Ricostruzione Articolare',
    departmentId: 'orthopaedics',
    departmentName: 'Istituto di Ortopedia',
    subSpecialties: [
      'Artroplastica Robotica Anca e Ginocchio',
      'Protesi di Revisione Complesse',
      'Chirurgia Mini-Invasiva Anteriore dell’Anca',
    ],
    boardRegistration: 'OMCEO MI-48291 · GMC 6104829',
    languages: ['Italiano', 'Inglese', 'Francese'],
    availableToday: true,
    nextAvailableLabel: 'Disponibile Oggi · 15:30',
    availableSlots: [
      {
        date: '2026-11-25',
        label: 'Oggi, 25 Nov',
        times: ['15:30', '16:45', '17:30'],
      },
      {
        date: '2026-11-26',
        label: 'Gio, 26 Nov',
        times: ['09:15', '10:30', '14:00'],
      },
      {
        date: '2026-11-27',
        label: 'Ven, 27 Nov',
        times: ['08:45', '11:15', '16:00'],
      },
    ],
    consultationFee: '€320',
    annualProcedures: '480+ artroplastiche / anno',
    portraitUrl: '/src/assets/images/doctor_portrait_1_1795614519331.jpg',
    biography:
      'Già Senior Fellow in Ricostruzione dell’Adulto a Zurigo e Londra, il Prof. Bianchi dirige il programma di artroplastica robotica a Milano con il 99,4% di sopravvivenza implantare a 10 anni.',
    publications: [
      'Allineamento cinematico nell’artroplastica totale robotica di ginocchio: coorte europea a 5 anni (EFORT Journal, 2025)',
      'Approccio anteriore diretto all’anca e protocolli di dimissione precoce (Bone & Joint J, 2024)',
    ],
  },
  {
    id: 'anna-fischer',
    name: 'Dott.ssa Anna Fischer',
    credentials: 'MD, FESC, FETCS',
    role: 'Primario di Cardiochirurgia e Cardiopatie Strutturali',
    departmentId: 'cardiothoracic',
    departmentName: 'Centro Cardiotoracico e Vascolare',
    subSpecialties: [
      'Riparazione Endoscopica Valvola Mitrale',
      'Valvola Aortica Transcatetere (TAVI)',
      'Bypass Coronarico a Cuore Battente',
    ],
    boardRegistration: 'OMCEO MI-52904 · FMH-CH 88412',
    languages: ['Tedesco', 'Italiano', 'Inglese'],
    availableToday: true,
    nextAvailableLabel: 'Disponibile Oggi · 16:15',
    availableSlots: [
      {
        date: '2026-11-25',
        label: 'Oggi, 25 Nov',
        times: ['16:15', '17:45'],
      },
      {
        date: '2026-11-26',
        label: 'Gio, 26 Nov',
        times: ['09:00', '11:30', '15:00'],
      },
      {
        date: '2026-11-28',
        label: 'Sab, 28 Nov',
        times: ['10:00', '11:30'],
      },
    ],
    consultationFee: '€350',
    annualProcedures: '340+ interventi cardiaci / anno',
    portraitUrl: '/src/assets/images/doctor_portrait_2_1795614519460.jpg',
    biography:
      'Formata a Monaco e Zurigo, la Dott.ssa Fischer dirige la chirurgia valvolare mini-invasiva e presiede l’Heart Team multidisciplinare dell’Istituto Clinico Aurelia.',
    publications: [
      'Riparazione mitralica in mini-toracotomia destra vs sternotomia convenzionale negli ottuagenari (Eur Heart J, 2025)',
      'Esiti di TAVI ibrida e rivascolarizzazione coronarica off-pump (Ann Thorac Surg, 2024)',
    ],
  },
  {
    id: 'elias-fischer',
    name: 'Prof. Elias Fischer',
    credentials: 'MD, PhD, FEAN',
    role: 'Direttore di Neurologia e Terapia Intensiva Livello 3',
    departmentId: 'critical-care',
    departmentName: 'Terapia Intensiva di Livello 3 & Rianimazione',
    subSpecialties: [
      'Unità Ictus & Urgenze Cerebrovascolari',
      'Monitoraggio Neuro-Intensivo',
      'Recupero Post-Chirurgico Complesso',
    ],
    boardRegistration: 'OMCEO MI-39118 · EACCME 44910',
    languages: ['Tedesco', 'Inglese', 'Italiano'],
    availableToday: false,
    nextAvailableLabel: 'Gio, 26 Nov · 09:30',
    availableSlots: [
      {
        date: '2026-11-26',
        label: 'Gio, 26 Nov',
        times: ['09:30', '11:00', '14:30'],
      },
      {
        date: '2026-11-27',
        label: 'Ven, 27 Nov',
        times: ['09:00', '10:45', '15:15'],
      },
      {
        date: '2026-11-30',
        label: 'Lun, 30 Nov',
        times: ['08:30', '12:00'],
      },
    ],
    consultationFee: '€340',
    annualProcedures: '1.100+ ricoveri critici / anno',
    portraitUrl: '/src/assets/images/doctor_portrait_3_1795614520734.jpg',
    biography:
      'Professore di Neurorianimazione alla guida delle nostre 18 postazioni di Terapia Intensiva Livello 3 e del percorso trombectomia ictus attivo 24/7.',
    publications: [
      'Biomarcatori EEG continui nella neuroprognosi post-arresto cardiaco (Intensive Care Med, 2025)',
      'Riduzione dei tempi door-to-groin nei centri terziari privati per l’ictus (Lancet Neurology, 2024)',
    ],
  },
  {
    id: 'pischner',
    name: 'Dott.ssa Elena Pischner',
    credentials: 'MD, EBIR, EDiR',
    role: 'Primario di Radiologia Diagnostica e Interventistica',
    departmentId: 'diagnostic-imaging',
    departmentName: 'Diagnostica per Immagini e Interventistica',
    subSpecialties: [
      'Neuroradiologia 3-Tesla & RM Muscoloscheletrica',
      'TC Coronarica Photon-Counting',
      'Diagnostica Preventiva Total-Body',
    ],
    boardRegistration: 'OMCEO MI-57102 · ESR-EDiR 21904',
    languages: ['Italiano', 'Tedesco', 'Inglese', 'Spagnolo'],
    availableToday: true,
    nextAvailableLabel: 'Disponibile Oggi · 14:45',
    availableSlots: [
      {
        date: '2026-11-25',
        label: 'Oggi, 25 Nov',
        times: ['14:45', '16:00', '18:00'],
      },
      {
        date: '2026-11-26',
        label: 'Gio, 26 Nov',
        times: ['08:30', '10:15', '13:45'],
      },
      {
        date: '2026-11-27',
        label: 'Ven, 27 Nov',
        times: ['09:30', '11:45', '15:30'],
      },
    ],
    consultationFee: '€260',
    annualProcedures: '6.200+ referti specialistici / anno',
    portraitUrl: '/src/assets/images/doctor_portrait_4_1795614521797.jpg',
    biography:
      'Radiologa diagnostica e interventistica certificata European Board, specializzata in consulenze diagnostiche rapide 3-Tesla in giornata per pazienti chirurgici internazionali.',
    publications: [
      'TC photon-counting vs coronarografia invasiva nella valutazione pre-TAVI (Eur Radiol, 2025)',
      'Mappatura quantitativa 3T della cartilagine dopo preservazione biologica articolare (Skeletal Radiol, 2024)',
    ],
  },
];

export const CLINICAL_OUTCOMES: ClinicalOutcomeMetric[] = [
  {
    id: 'ssi-rate',
    metric: '0,18%',
    label: 'Tasso di Infezione del Sito Chirurgico',
    benchmark: 'Media UE: 1,40% (ECDC)',
    timeframe: 'Coorte Certificata 2025 (n = 3.420)',
    department: 'Sale di Ortopedia e Cardiochirurgia',
  },
  {
    id: 'cardiac-survival',
    metric: '99,3%',
    label: 'Sopravvivenza a 30 Giorni Post-Valvola',
    benchmark: 'EuroSCORE II aggiustato per rischio',
    timeframe: 'Audit Governance Clinica 2024–2025',
    department: 'Centro Cardiotoracico e Vascolare',
  },
  {
    id: 'mri-turnaround',
    metric: '3,4 ore',
    label: 'Tempo Mediano di Refertazione Radiologica',
    benchmark: '100% Doppia Lettura Paritaria',
    timeframe: 'Q1–Q3 2026 Ala Diagnostica',
    department: 'Diagnostica per Immagini e Interventistica',
  },
  {
    id: 'readmission',
    metric: '1,1%',
    label: 'Riammissioni Non Programmate a 30 Giorni',
    benchmark: 'Standard Accreditamento JCI < 4,0%',
    timeframe: 'Registro Chirurgico Degenza 2025',
    department: 'Governance Clinica Ospedaliera',
  },
];

export const INITIAL_CONSULTATIONS: ConsultationBooking[] = [
  {
    id: 'cons-initial-01',
    referenceCode: 'ICA-2026-8841',
    patientName: 'Matteo Visconti',
    patientEmail: 'm.visconti@example.eu',
    patientPhone: '+39 02 9475 2104',
    dateOfBirth: '1968-04-14',
    coverageType: 'Assicurazione Privata Europea',
    urgency: 'Visita Specialistica Ordinaria',
    departmentId: 'orthopaedics',
    departmentName: 'Istituto di Ortopedia',
    specialistId: 'bianchi',
    specialistName: 'Prof. Antonio Bianchi',
    specialistBoard: 'OMCEO MI-48291 · GMC 6104829',
    date: '2026-11-27',
    time: '11:15',
    clinicalNotes:
      'Valutazione labbro acetabolare anca destra e revisione artro-RM 3T prima della pianificazione protesica anteriore.',
    status: 'Valutazione Pre-Op',
    createdAt: '2026-11-20T09:15:00Z',
  },
];

export const DIAGNOSTIC_STUDIES: DiagnosticStudy[] = [
  {
    id: 'diag-01',
    studyCode: 'RAD-3T-2026-419',
    title: 'RM Cinematica 3-Tesla Anca Destra e Bacino',
    modality: 'RM Wide-Bore 3.0T',
    performedDate: '19 Nov 2026',
    reportingConsultant: 'Dott.ssa Elena Pischner, MD, EBIR',
    status: 'Verificato',
    summaryFinding:
      'Sfericità della testa femorale conservata con focale assottigliamento condrale antero-superiore (2,1 mm). Muscolatura periarticolare normale; candidato idoneo ad approccio anteriore a risparmio muscolare.',
    measurements: [
      {
        parameter: 'Angolo Alfa (Testa-Collo Femorale)',
        value: '54,2°',
        referenceRange: '< 55,0°',
        flag: 'Normale',
      },
      {
        parameter: 'Antiversione Acetabolare',
        value: '18,6°',
        referenceRange: '15,0° – 25,0°',
        flag: 'In Target',
      },
      {
        parameter: 'Creatinina Sierica (eGFR)',
        value: '84 mL/min',
        referenceRange: '> 60 mL/min',
        flag: 'Normale',
      },
    ],
  },
  {
    id: 'diag-02',
    studyCode: 'LAB-PRE-2026-902',
    title: 'Pannello Ematologico e Coagulativo Pre-Anestesia',
    modality: 'Patologia Clinica Automatizzata',
    performedDate: '21 Nov 2026',
    reportingConsultant: 'Prof. Elias Fischer, MD, PhD',
    status: 'Finalizzato',
    summaryFinding:
      'Emoglobina, conta piastrinica e profilo coagulativo entro le soglie chirurgiche ottimali. Idoneo ad anestesia loco-regionale o generale.',
    measurements: [
      {
        parameter: 'Emoglobina (Hb)',
        value: '14,6 g/dL',
        referenceRange: '13,5 – 17,5 g/dL',
        flag: 'Normale',
      },
      {
        parameter: 'INR (Rapporto Protrombinico)',
        value: '1,02',
        referenceRange: '0,85 – 1,15',
        flag: 'Normale',
      },
      {
        parameter: 'Proteina C Reattiva (hs-PCR)',
        value: '0,8 mg/L',
        referenceRange: '< 3,0 mg/L',
        flag: 'Normale',
      },
    ],
  },
];

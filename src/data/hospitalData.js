/* ============================================================
   SYNCHRO — CENTRAL HOSPITAL DEMO DATASET
   Apex Medical Center • Main Pavilion
   Connected Story across Patients, OTs, CSSD, Analytics, Reports
   ============================================================ */

export const DEMO_PATIENTS = [
  {
    id: 'P-1024',
    name: 'Elena Rostova',
    age: 54,
    gender: 'Female',
    diagnosis: 'Symptomatic Cholelithiasis & Acute Cholecystitis',
    consultant: 'Dr. K. Patel',
    consultantTitle: 'Chief of General & Laparoscopic Surgery',
    department: 'General Surgery',
    room: 'Ward 4B • Room 412',
    bed: 'Bed 02',
    admissionDate: '2026-08-11',
    procedure: 'Laparoscopic Cholecystectomy',
    workflowStatus: 'Pre-Op', // 'Admitted' | 'Pre-Op' | 'OT Ready' | 'In Surgery' | 'Discharged' | 'Critical'
    priority: 'High',
    insuranceProvider: 'Apex Global Health (Policy #AGH-99201)',
    
    // Detailed Modal Fields
    registrationNo: 'REG-882910',
    registrationDate: '2026-08-11 08:30 AM',
    bloodType: 'A Positive (A+)',
    contactPhone: '+1 (555) 014-9921',
    contactEmail: 'elena.rostova@example.com',
    emergencyContact: 'Vadim Rostova (Spouse) • +1 (555) 014-9922',
    address: '742 Evergreen Terrace, Suite 4B, Metro City',
    
    admissionType: 'Elective Surgical Inpatient',
    attendingNurse: 'Nurse Sup. H. Jenkins, RN',
    admissionNotes: 'Patient cleared for laparoscopic procedure following fasting protocol. NPO since 22:00 yesterday.',
    
    medicalHistory: 'Mild Hypertension (managed with Lisinopril), No known drug allergies (NKDA).',
    
    assignedOT: 'OT-02',
    scheduledTime: '11:30 AM',
    estDuration: '75 mins',
    assignedPack: 'CSSD-00428 (Laparoscopic Cholecystectomy Pack B)',
    
    consentStatus: 'Verified & Complete',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '100% (Ready for OT)'
    },
    
    insuranceDetails: {
      provider: 'Apex Global Health',
      policyNumber: 'AGH-99201-X',
      groupNumber: 'GRP-8812',
      copayStatus: 'Pre-Approved ($0 Balance)',
      coverageTier: 'Comprehensive Surgical Premium'
    },
    
    currentStage: 'Pre-Op Holding Core • Awaiting Dispatch to OT-02',
    
    recentEvents: [
      { time: '10:45 AM', title: 'Pre-Op Checklist Completed', desc: 'All 6 readiness gates cleared by Nurse Jenkins.', type: 'success' },
      { time: '10:15 AM', title: 'CSSD Pack Assigned', desc: 'Sterile Pack CSSD-00428 allocated from Sterile Bay 2.', type: 'info' },
      { time: '09:30 AM', title: 'Anesthesia Clearance Obtained', desc: 'Dr. S. Nair completed airway evaluation and IV sedation approval.', type: 'success' },
      { time: '08:30 AM', title: 'Admitted to Pre-Op Unit', desc: 'Vitals logged: BP 124/82, HR 72, SpO2 99%.', type: 'info' }
    ]
  },
  {
    id: 'P-1025',
    name: 'Robert Vance',
    age: 68,
    gender: 'Male',
    diagnosis: 'Severe End-Stage Osteoarthritis (Right Hip)',
    consultant: 'Dr. R. Sharma',
    consultantTitle: 'Director of Orthopedic Surgery',
    department: 'Orthopedics',
    room: 'Ward 3A • Room 305',
    bed: 'Bed 01',
    admissionDate: '2026-08-11',
    procedure: 'Total Hip Arthroplasty (THA)',
    workflowStatus: 'In Surgery',
    priority: 'Urgent',
    insuranceProvider: 'BlueShield Select (Policy #BSS-44109)',
    
    registrationNo: 'REG-882911',
    registrationDate: '2026-08-11 07:15 AM',
    bloodType: 'O Positive (O+)',
    contactPhone: '+1 (555) 018-3341',
    contactEmail: 'robert.vance@example.com',
    emergencyContact: 'Eleanor Vance (Wife) • +1 (555) 018-3342',
    address: '124 Maple Drive, Oakridge',
    
    admissionType: 'Direct Inpatient Surgical',
    attendingNurse: 'Staff Nurse M. Davis, RN',
    admissionNotes: 'Direct transfer to OT-01 holding. Right hip total joint replacement.',
    medicalHistory: 'Type 2 Diabetes (HbA1c 6.4), Previous Left Knee Arthroscopy (2018).',
    
    assignedOT: 'OT-01',
    scheduledTime: '09:00 AM',
    estDuration: '120 mins',
    assignedPack: 'CSSD-00118 (Total Hip Arthroplasty Set #01)',
    
    consentStatus: 'Verified & Signed',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '100% (In Surgery)'
    },
    
    insuranceDetails: {
      provider: 'BlueShield Select',
      policyNumber: 'BSS-44109-P',
      groupNumber: 'GRP-3310',
      copayStatus: 'Verified ($250 Copay Met)',
      coverageTier: 'Gold Major Surgical'
    },
    
    currentStage: 'In Surgery • OT-01 (Incision Made 09:35 AM)',
    
    recentEvents: [
      { time: '09:35 AM', title: 'Surgical Incision Started', desc: 'Dr. R. Sharma commenced joint preparation.', type: 'info' },
      { time: '09:15 AM', title: 'Anesthesia Induction', desc: 'Spinal anesthesia administered successfully.', type: 'success' },
      { time: '08:50 AM', title: 'Transferred to OT-01', desc: 'Patient wheeled into theatre suite 1.', type: 'info' }
    ]
  },
  {
    id: 'P-1026',
    name: 'Marcus Chen',
    age: 29,
    gender: 'Male',
    diagnosis: 'Complete Tear Right Anterior Cruciate Ligament (ACL)',
    consultant: 'Dr. A. Vance',
    consultantTitle: 'Sports Medicine & Arthroscopy Specialist',
    department: 'Sports Medicine',
    room: 'Ward 2C • Room 210',
    bed: 'Bed 04',
    admissionDate: '2026-08-12',
    procedure: 'Arthroscopic ACL Reconstruction',
    workflowStatus: 'Admitted',
    priority: 'Routine',
    insuranceProvider: 'Aetna Health Care (Policy #AET-77123)',
    
    registrationNo: 'REG-882912',
    registrationDate: '2026-08-12 06:45 AM',
    bloodType: 'B Positive (B+)',
    contactPhone: '+1 (555) 012-7788',
    contactEmail: 'marcus.chen@example.com',
    emergencyContact: 'Jennifer Chen (Sister) • +1 (555) 012-7789',
    address: '582 Skyline Blvd, Metro Center',
    
    admissionType: 'Day Surgery Ambulatory',
    attendingNurse: 'Nurse P. Robinson, RN',
    admissionNotes: 'Sports injury during basketball. Right knee ACL graft scheduled.',
    medicalHistory: 'No major medical illnesses, non-smoker.',
    
    assignedOT: 'OT-03',
    scheduledTime: '01:30 PM',
    estDuration: '90 mins',
    assignedPack: 'CSSD-00312 (Arthroscopy & ACL Graft Set)',
    
    consentStatus: 'Pending Final Verification',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: false,
      checklistProgress: '85% (Awaiting ECG Signoff)'
    },
    
    insuranceDetails: {
      provider: 'Aetna Health Care',
      policyNumber: 'AET-77123-M',
      groupNumber: 'GRP-9941',
      copayStatus: 'Pre-Approved',
      coverageTier: 'Outpatient Surgical Choice'
    },
    
    currentStage: 'Admissions Ward 2C • Pre-Op Preparation',
    
    recentEvents: [
      { time: '07:30 AM', title: 'Pre-Op Lab Work Completed', desc: 'Complete blood count and coagulation panel within normal limits.', type: 'success' },
      { time: '06:45 AM', title: 'Patient Checked In', desc: 'Intake registration completed at main desk.', type: 'info' }
    ]
  },
  {
    id: 'P-1027',
    name: 'Sarah Jenkins',
    age: 42,
    gender: 'Female',
    diagnosis: 'Lumbar Herniated Disc (L4-L5 Compression)',
    consultant: 'Dr. M. Thorne',
    consultantTitle: 'Neuro-Spine Senior Surgeon',
    department: 'Neurosurgery',
    room: 'Ward 5A • Room 502',
    bed: 'Bed 01',
    admissionDate: '2026-08-11',
    procedure: 'Microdiscectomy L4-L5',
    workflowStatus: 'In Surgery',
    priority: 'High',
    insuranceProvider: 'Apex Global Health (Policy #AGH-88412)',
    
    registrationNo: 'REG-882913',
    registrationDate: '2026-08-11 09:00 AM',
    bloodType: 'A Negative (A-)',
    contactPhone: '+1 (555) 016-4411',
    contactEmail: 'sarah.j@example.com',
    emergencyContact: 'Thomas Jenkins (Brother) • +1 (555) 016-4412',
    address: '39 Pine Street, Summit Hills',
    
    admissionType: 'Inpatient Neurosurgical',
    attendingNurse: 'Nurse S. Gupta, RN',
    admissionNotes: 'L4-L5 microdiscectomy. Patient experiencing severe right sciatica.',
    medicalHistory: 'Asthma (Albuterol inhaler PRN).',
    
    assignedOT: 'OT-04',
    scheduledTime: '10:00 AM',
    estDuration: '150 mins',
    assignedPack: 'CSSD-00204 (Spine Microdiscectomy Tray)',
    
    consentStatus: 'Verified & Signed',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '100% (In Surgery)'
    },
    
    insuranceDetails: {
      provider: 'Apex Global Health',
      policyNumber: 'AGH-88412-S',
      groupNumber: 'GRP-8812',
      copayStatus: 'Approved 100%',
      coverageTier: 'Platinum Specialty Spine'
    },
    
    currentStage: 'In Surgery • OT-04 (Microscopic Resection Stage)',
    
    recentEvents: [
      { time: '10:15 AM', title: 'Procedure Underway', desc: 'Dr. M. Thorne commenced microscopic nerve decompression.', type: 'info' },
      { time: '09:45 AM', title: 'Patient Positioned', desc: 'Prone position established with spinal monitoring.', type: 'success' }
    ]
  },
  {
    id: 'P-1028',
    name: 'David Kim',
    age: 61,
    gender: 'Male',
    diagnosis: 'Triple Vessel Coronary Artery Disease',
    consultant: 'Dr. H. Sterling',
    consultantTitle: 'Chief of Cardiovascular Surgery',
    department: 'Cardiology',
    room: 'ICU Bed 03',
    bed: 'Bed 03',
    admissionDate: '2026-08-10',
    procedure: 'Coronary Artery Bypass Graft (CABG x3)',
    workflowStatus: 'Discharged Today',
    priority: 'Critical',
    insuranceProvider: 'UnitedCare PPO (Policy #UCP-11029)',
    
    registrationNo: 'REG-882914',
    registrationDate: '2026-08-10 02:00 PM',
    bloodType: 'AB Positive (AB+)',
    contactPhone: '+1 (555) 019-2200',
    contactEmail: 'david.kim@example.com',
    emergencyContact: 'Grace Kim (Daughter) • +1 (555) 019-2201',
    address: '880 Harbor View Drive, Bay Area',
    
    admissionType: 'Critical Cardiac Inpatient',
    attendingNurse: 'ICU Charge Nurse D. Ross, RN',
    admissionNotes: 'Post-CABG recovery completed in CVICU. Cleared for step-down ward discharge today.',
    medicalHistory: 'CABG x3 completed Aug 10. Coronary artery disease, hyperlipidemia.',
    
    assignedOT: 'OT-04 (Completed)',
    scheduledTime: 'Aug 10 07:00 AM',
    estDuration: '240 mins',
    assignedPack: 'CSSD-00089 (Open Heart Bypass Suite #01)',
    
    consentStatus: 'Complete',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '100% (Post-Op Clearance Completed)'
    },
    
    insuranceDetails: {
      provider: 'UnitedCare PPO',
      policyNumber: 'UCP-11029-K',
      groupNumber: 'GRP-5521',
      copayStatus: 'Discharge Clearance Granted',
      coverageTier: 'Executive Cardiac Shield'
    },
    
    currentStage: 'Discharged to Home Care with Cardiac Rehab Plan',
    
    recentEvents: [
      { time: '02:00 PM', title: 'Discharge Summary Issued', desc: 'Medication instructions and follow-up appointment provided.', type: 'success' },
      { time: '11:00 AM', title: 'Cardiology Round Approval', desc: 'Dr. Sterling signed off on recovery milestones.', type: 'success' }
    ]
  },
  {
    id: 'P-1029',
    name: 'Amara Okafor',
    age: 36,
    gender: 'Female',
    diagnosis: 'Thyroid Nodule (Suspicious Cytology Right Lobe)',
    consultant: 'Dr. K. Patel',
    consultantTitle: 'Chief of General & Laparoscopic Surgery',
    department: 'General Surgery',
    room: 'Ward 4A • Room 402',
    bed: 'Bed 01',
    admissionDate: '2026-08-12',
    procedure: 'Right Hemithyroidectomy',
    workflowStatus: 'Pre-Op',
    priority: 'Routine',
    insuranceProvider: 'Cigna Health (Policy #CGN-33901)',
    
    registrationNo: 'REG-882915',
    registrationDate: '2026-08-12 08:00 AM',
    bloodType: 'O Negative (O-)',
    contactPhone: '+1 (555) 013-8890',
    contactEmail: 'amara.okafor@example.com',
    emergencyContact: 'Kofi Okafor (Brother) • +1 (555) 013-8891',
    address: '412 University Ave, Metro City',
    
    admissionType: 'Elective Inpatient',
    attendingNurse: 'Nurse L. Womack, RN',
    admissionNotes: 'Hemithyroidectomy. Nerve monitoring setup required in OT-02.',
    medicalHistory: 'Euthyroid prior to surgery. No known drug allergies.',
    
    assignedOT: 'OT-02',
    scheduledTime: '02:45 PM',
    estDuration: '90 mins',
    assignedPack: 'CSSD-00510 (Head & Neck Endocrine Set)',
    
    consentStatus: 'Verified & Complete',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '100% (Pre-Op Prepared)'
    },
    
    insuranceDetails: {
      provider: 'Cigna Health',
      policyNumber: 'CGN-33901-O',
      groupNumber: 'GRP-1190',
      copayStatus: 'Pre-Approved',
      coverageTier: 'Standard Preferred'
    },
    
    currentStage: 'Pre-Op Holding • Scheduled for 02:45 PM in OT-02',
    
    recentEvents: [
      { time: '09:15 AM', title: 'Recurrent Laryngeal Nerve Monitor Checked', desc: 'Intraoperative monitoring probe prepped.', type: 'info' }
    ]
  },
  {
    id: 'P-1030',
    name: 'James Reynolds',
    age: 51,
    gender: 'Male',
    diagnosis: 'Acute Incarcerated Inguinal Hernia',
    consultant: 'Dr. K. Patel',
    consultantTitle: 'Chief of General Surgery',
    department: 'General Surgery',
    room: 'Emergency Bay 04',
    bed: 'Bed ER-04',
    admissionDate: '2026-08-12',
    procedure: 'Laparoscopic Inguinal Hernia Repair with Mesh',
    workflowStatus: 'Critical',
    priority: 'Critical',
    insuranceProvider: 'Apex Global Health (Policy #AGH-77189)',
    
    registrationNo: 'REG-882916',
    registrationDate: '2026-08-12 10:15 AM',
    bloodType: 'A Positive (A+)',
    contactPhone: '+1 (555) 017-5544',
    contactEmail: 'james.r@example.com',
    emergencyContact: 'Martha Reynolds (Wife) • +1 (555) 017-5545',
    address: '901 Cedar Lane, Westside',
    
    admissionType: 'Emergency Surgical Intake',
    attendingNurse: "ER Charge Nurse T. O'Connor, RN",
    admissionNotes: 'Emergency add-on case due to incarcerated hernia. High priority placement.',
    medicalHistory: 'Hypertension, Smoker (1 pack/day).',
    
    assignedOT: 'OT-05 (Emergency Reserve)',
    scheduledTime: '12:15 PM (Emergency Add-on)',
    estDuration: '60 mins',
    assignedPack: 'CSSD-00440 (Laparoscopic Hernia Tray)',
    
    consentStatus: 'Emergency Consent Expedited',
    consentDetails: {
      surgicalConsent: true,
      anesthesiaConsent: true,
      labClearance: true,
      cardiacClearance: true,
      checklistProgress: '95% (Stat Labs Complete)'
    },
    
    insuranceDetails: {
      provider: 'Apex Global Health',
      policyNumber: 'AGH-77189-R',
      groupNumber: 'GRP-8812',
      copayStatus: 'Emergency Clearance Auto-Granted',
      coverageTier: 'Platinum Emergency Care'
    },
    
    currentStage: 'ER Transfer to Emergency OT-05',
    
    recentEvents: [
      { time: '10:45 AM', title: 'Stat Ultrasound Confirmed Incarceration', desc: 'Emergency surgical consult triggered immediate OT slot.', type: 'danger' }
    ]
  }
];

export const DEMO_STATS = {
  surgeriesScheduled: 12,
  surgeriesCompleted: 8,
  surgeriesInProgress: 2,
  surgeriesDelayed: 2,
  
  totalOTs: 8,
  utilizedOTs: 6,
  otUtilizationPct: 75.0,
  
  totalCSSDPacks: 126,
  cssdPacksReady: 84,
  cssdPacksSterilizing: 18,
  cssdPacksInUse: 12,
  cssdPacksExpired: 7,
  cssdPacksQuarantined: 5,
  
  avgTurnoverTimeMinutes: 21.4,
  avgPatientWaitMinutes: 14.2,
  docCompletionPct: 96.2,
  
  totalPatients: 126,
  admittedCount: 42,
  preOpCount: 14,
  inSurgeryCount: 2,
  dischargedTodayCount: 18,
  criticalCount: 5
};

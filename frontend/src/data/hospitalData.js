// KLC Hospitals - Super Multispeciality Hospital (Kayra Lifecare) - Core Data

export const HOSPITAL_INFO = {
  name: "KLC Hospitals",
  fullName: "KLC Hospitals - Super Multispeciality Hospital",
  parentUnit: "A Unit of Anaisha Lifecare Pvt. Ltd.",
  group: "Kayra Lifecare Hospitals",
  tagline: "Super Multispeciality Healthcare (A Unit of Anaisha Lifecare Pvt. Ltd.)",
  established: "2008",
  accreditation: "NABH & JCI Accredited | ISO 9001:2015 Certified",
  emergencyNumber: "74820-68777",
  altNumber: "74820-98777",
  phoneNumbers: ["74820-68777", "74820-98777"],
  tollFree: "74820-68777",
  ambulanceDirect: "74820-68777",
  receptionEmail: "klchospitals24@gmail.com",
  email: "klchospitals24@gmail.com",
  address: "E-9, RBI Colony, Malahipakari Chowk, Kankarbagh, Patna, Bihar 800020",
  branches: [
    {
      id: "patna",
      name: "Patna Branch (Main Campus)",
      shortName: "Patna Campus",
      address: "E-9, RBI Colony, Malahipakari Chowk, Kankarbagh, Patna, Bihar 800020",
      mapAddress: "Chowk, near Malahipakri, RBI Flats Colony, Kankarbagh, Patna, Bihar 800020",
      landmark: "Opposite Pillar 42 / RBI Colony",
      city: "Patna",
      state: "Bihar",
      pincode: "800020",
      phone: "74820-68777",
      altPhone: "74820-98777",
      email: "klchospitals24@gmail.com",
      isMain: true,
      googleMapsUrl: "https://maps.google.com/?q=Chowk,+near+Malahipakri,+RBI+Flats+Colony,+Kankarbagh,+Patna,+Bihar+800020",
      mapEmbedUrl: "https://maps.google.com/maps?q=Chowk,%20near%20Malahipakri,%20RBI%20Flats%20Colony,%20Kankarbagh,%20Patna,%20Bihar%20800020&t=&z=16&ie=UTF8&iwloc=&output=embed"
    },
    {
      id: "chhapra",
      name: "Chhapra Branch",
      shortName: "Chhapra Campus",
      address: "Near Daudpur Station, Chhapra, Bihar 841205",
      mapAddress: "Near Daudpur Station, Chhapra, Bihar 841205",
      landmark: "Near Daudpur Railway Station",
      city: "Chhapra",
      state: "Bihar",
      pincode: "841205",
      phone: "74820-68555",
      altPhone: "74820-68777",
      email: "klchospitals24@gmail.com",
      isMain: false,
      googleMapsUrl: "https://maps.google.com/?q=Near+Daudpur+Station,+Chhapra,+Bihar+841205",
      mapEmbedUrl: "https://maps.google.com/maps?q=Near%20Daudpur%20Station,%20Chhapra,%20Bihar%20841205&t=&z=15&ie=UTF8&iwloc=&output=embed"
    }
  ],
  workingHours: "Open 24x7 Hours",
};

export const STATS = [
  { label: "Successful Surgeries", value: "500+", suffix: "", desc: "Over 16 years of clinical excellence" },
  { label: "Super Specialists", value: "160+", suffix: "", desc: "AIIMS & International trained faculty" },
  { label: "Patient Satisfaction", value: "99.4%", suffix: "", desc: "Based on 120,000+ verified reviews" },
  { label: "Smart ICU Beds", value: "10+", suffix: "", desc: "Equipped with AI vitals monitoring" },
  { label: "Emergency Response", value: "< 12 min", suffix: "", desc: "Average ambulance turnaround time" },
];

export const SPECIALTIES = [
  {
    id: "gensurgery",
    title: "General Surgery",
    shortDesc: "Minimally invasive laparoscopic hernia repair, gallbladder removal, appendix surgery, and trauma surgical care.",
    icon: "Activity",
    accentColor: "#10b981",
    bgGradient: "linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(16, 185, 129, 0.02) 100%)",
    procedures: ["Gallbladder & Appendix", "Advanced Hernia Repair", "Thyroid & Breast Care", "Gastrointestinal Surgery"],
    doctorsCount: 3,
    badge: "Fast-Track Recovery"
  },
  {
    id: "orthopaedics",
    title: "Ortho & Joint Replacement",
    shortDesc: "Comprehensive robotic knee, hip, shoulder replacements with sub-millimeter precision, orthopaedic trauma, and sports recovery.",
    icon: "Bone",
    accentColor: "#0284c7",
    bgGradient: "linear-gradient(135deg, rgba(2, 132, 199, 0.08) 0%, rgba(2, 132, 199, 0.02) 100%)",
    procedures: ["Shoulder Replacement", "Knee Replacement", "Hip Replacement", "Orthopaedic Trauma"],
    doctorsCount: 2,
    badge: "Robotic Precision"
  },
  {
    id: "laserlap",
    title: "Laser & Laproscopy Surgery",
    shortDesc: "Day-care laser surgery for piles, fissures, and fistula; endovenous laser for varicose veins with zero cut & painless discharge.",
    icon: "Cpu",
    accentColor: "#06b6d4",
    bgGradient: "linear-gradient(135deg, rgba(6, 182, 212, 0.08) 0%, rgba(6, 182, 212, 0.02) 100%)",
    procedures: ["Laser Piles & Fistula Care", "Laser Varicose Veins (EVLT)", "Single-Incision Laparoscopy", "Day-Care Discharge"],
    doctorsCount: 1,
    badge: "Zero Cuts • Painless"
  },
  {
    id: "urology",
    title: "Urology & General Surgery",
    shortDesc: "Endo-urology, laser prostate enucleation (HoLEP), kidney stone removal (RIRS/PCNL), and reconstructive urology.",
    icon: "Activity",
    accentColor: "#0284c7",
    bgGradient: "linear-gradient(135deg, rgba(2, 132, 199, 0.08) 0%, rgba(2, 132, 199, 0.02) 100%)",
    procedures: ["Laser Kidney Stone RIRS", "Prostate Surgery (TURP)", "Urethral Strictures", "Laparoscopic Urology"],
    doctorsCount: 1,
    badge: "Laser Endo-Urology"
  },
  {
    id: "cardiology",
    title: "Internal Medicine & Cardiology",
    shortDesc: "Comprehensive cardiac evaluations, hypertension, non-invasive cardiology, and chronic lifestyle disease management.",
    icon: "HeartPulse",
    accentColor: "#ef4444",
    bgGradient: "linear-gradient(135deg, rgba(239, 68, 68, 0.08) 0%, rgba(239, 68, 68, 0.02) 100%)",
    procedures: ["Cardiology Consultation", "2D Echo & ECG", "Hypertension & Lipid Clinic", "Preventive Health"],
    doctorsCount: 1,
    badge: "Cardio-Diabetic Care"
  },
  {
    id: "obgyn",
    title: "Obstetrics & Gynaecology",
    shortDesc: "Advanced maternal-fetal care, high-risk pregnancy management, painless normal delivery, and laparoscopic surgeries.",
    icon: "Baby",
    accentColor: "#ec4899",
    bgGradient: "linear-gradient(135deg, rgba(236, 72, 153, 0.08) 0%, rgba(236, 72, 153, 0.02) 100%)",
    procedures: ["High-Risk Pregnancy Care", "Painless Normal Delivery", "Laparoscopic Gynae Surgery", "Infertility Management"],
    doctorsCount: 1,
    badge: "Modern Birthing Suites"
  },
  {
    id: "paediatrics",
    title: "Paediatrics & Child Health (NICU)",
    shortDesc: "Comprehensive child healthcare, neonatal intensive care (Level-3 NICU), vaccinations, and pediatric emergency support.",
    icon: "Baby",
    accentColor: "#f59e0b",
    bgGradient: "linear-gradient(135deg, rgba(245, 158, 11, 0.08) 0%, rgba(245, 158, 11, 0.02) 100%)",
    procedures: ["Level-3 Advanced NICU", "Pediatric Emergencies", "Childhood Immunization", "Growth & Development"],
    doctorsCount: 1,
    badge: "24/7 Child Care"
  },
  {
    id: "genmedicine",
    title: "General Medicine",
    shortDesc: "Primary care, seasonal infections, fever evaluations, diabetes management, hypertension, and preventive checkups.",
    icon: "Stethoscope",
    accentColor: "#008277",
    bgGradient: "linear-gradient(135deg, rgba(0, 130, 119, 0.08) 0%, rgba(0, 130, 119, 0.02) 100%)",
    procedures: ["General Health Screening", "Diabetes Management", "Infectious Diseases", "Geriatric Care"],
    doctorsCount: 2,
    badge: "Comprehensive Primary Care"
  },
  {
    id: "leadership",
    title: "Hospital Leadership & Director",
    shortDesc: "Executive medical consultation, complex case review, second opinion, and strategic clinical oversight by hospital leadership.",
    icon: "Award",
    accentColor: "#d4af37",
    bgGradient: "linear-gradient(135deg, rgba(212, 175, 55, 0.08) 0%, rgba(212, 175, 55, 0.02) 100%)",
    procedures: ["Executive Consultation", "Complex Case Second Opinion", "Hospital Quality Board", "Specialist Consultation"],
    doctorsCount: 1,
    badge: "Hospital Leadership"
  }
];

import doctorPhotos from '../assets/doctorImages';
import labEquipmentImg from '../assets/Gallary/automated-pathology-laboratory.jpg';
import corridorImg from '../assets/Gallary/hospital-corridor-hallway.jpg';
import wardRecoveryImg from '../assets/Gallary/inpatient-recovery-ward.jpg';
import privateRoomImg from '../assets/Gallary/private-ward-patient-room.jpg';
import bioWasteImg from '../assets/Gallary/bio-medical-waste-segregation.jpg';
import {
  emergencyFacilityImg,
  radiologyFacilityImg,
  labFacilityImg,
  pharmacyFacilityImg,
  deluxeRoomImg,
  icuRoomImg,
  nicuRoomImg,
  generalWardImg,
  directorNaveenImg,
  directorPraveenImg,
  directorRamKrishnaImg,
  doctorAmitImg
} from '../assets/hospitalAssets';

export const DOCTORS = [
  {
    id: "doc-1",
    slug: "dr-naveen-kumar-mishra",
    name: "Dr. Naveen Kumar Mishra",
    degrees: "Managing Director",
    role: "Managing Director",
    designation: "Managing Director",
    department: "leadership",
    departmentName: "Hospital Leadership & Director",
    departments: ["leadership", "genmedicine"],
    experience: "18+ Years",
    rating: 4.99,
    reviews: 1850,
    speciality: "Managing Director",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "04:30 PM - 06:30 PM"],
    image: directorNaveenImg,
    badges: ["Hospital Leadership", "Managing Director"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Naveen Kumar Mishra is the Managing Director of KLC Hospitals, Patna, overseeing clinical governance, NABH quality standards, and patient-centered multi-speciality healthcare delivery.",
    procedures: ["Executive Medical Consultation", "Complex Case Second Opinion", "Clinical Quality Governance", "Preventive Health Strategy"]
  },
  {
    id: "doc-2",
    slug: "dr-ashutosh-kumar-sinha",
    name: "Dr. Ashutosh Kumar Sinha",
    degrees: "MBBS, MD",
    role: "General Physician (Cardiology)",
    designation: "General Physician (Cardiology)",
    department: "cardiology",
    departmentName: "Internal Medicine & Cardiology",
    departments: ["cardiology", "genmedicine"],
    experience: "16+ Years",
    rating: 4.97,
    reviews: 1420,
    speciality: "General Physician (Cardiology)",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "02:30 PM - 04:00 PM"],
    image: doctorPhotos[7],
    badges: ["Internal Medicine & Cardio", "Cardiology Specialist"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Ashutosh Kumar Sinha (MBBS, MD) is a senior General Physician & Cardiology specialist at KLC Hospitals, Patna, specializing in cardiac evaluation, hypertension, diabetes, and critical internal medicine.",
    procedures: ["Cardiac Risk Assessment", "Hypertension & Lipid Management", "2D Echo & ECG Interpretation", "Diabetes & Thyroid Care"]
  },
  {
    id: "doc-3",
    slug: "dr-neeti-neha",
    name: "Dr. Neeti Neha",
    degrees: "MBBS, MS - General Surgery, FIAGES",
    role: "Laser & Laparoscopic Surgeon",
    designation: "Laser & Laparoscopic Surgeon",
    department: "laserlap",
    departmentName: "Laser & Laproscopy Surgery",
    departments: ["laserlap", "gensurgery"],
    experience: "14+ Years",
    rating: 4.98,
    reviews: 1530,
    speciality: "Laser & Laparoscopic Surgeon",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "02:30 PM - 04:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorPhotos[4],
    badges: ["Minimal Access Surgery", "Laparoscopic Surgeon"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Neeti Neha (MBBS, MS - General Surgery, FIAGES) is a leading Laser & Laparoscopic Surgeon at KLC Hospitals, Patna, known for painless day-care laser proctology and minimal-access surgeries.",
    procedures: ["Laser Piles, Fissure & Fistula", "Laparoscopic Gallbladder Surgery", "Minimal Access Hernia Repair", "Painless Day-Care Procedures"]
  },
  {
    id: "doc-4",
    slug: "dr-raj-kishor-roshan",
    name: "Dr. Raj Kishor Roshan",
    degrees: "MBBS, MS",
    role: "Urologist & General Surgeon",
    designation: "Urologist & General Surgeon",
    department: "urology",
    departmentName: "Urology & General Surgery",
    departments: ["urology", "gensurgery"],
    experience: "15+ Years",
    rating: 4.96,
    reviews: 1280,
    speciality: "Urologist & General Surgeon",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorPhotos[11],
    badges: ["Urology & General Surgery", "Kidney Stone Specialist"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Raj Kishor Roshan (MBBS, MS) is a Senior Urologist & General Surgeon at KLC Hospitals, Patna, specializing in laser kidney stone surgery, prostate care, and laparoscopic urology.",
    procedures: ["Laser Kidney Stone Removal (RIRS/PCNL)", "Prostate Surgery (TURP)", "Urethral Stricture Management", "General & Laparoscopic Surgery"]
  },
  {
    id: "doc-5",
    slug: "dr-rahul-kumar-singh",
    name: "Dr. Rahul Kumar Singh",
    degrees: "MBBS, MS, Ex-Senior Resident AIIMS",
    role: "Orthopedic & Joint Replacement",
    designation: "Orthopedic & Joint Replacement",
    department: "orthopaedics",
    departmentName: "Ortho & Joint Replacement",
    departments: ["orthopaedics"],
    experience: "15+ Years",
    rating: 4.97,
    reviews: 1640,
    speciality: "Orthopedic & Joint Replacement",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "02:30 PM - 04:00 PM"],
    image: doctorPhotos[9],
    badges: ["Orthopaedics", "Joint Replacement"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Rahul Kumar Singh (MBBS, MS, Ex-Senior Resident AIIMS) is an Orthopaedic & Joint Replacement Surgeon at KLC Hospitals, Patna, specializing in knee & hip replacements and complex trauma.",
    procedures: ["Total Knee Replacement", "Total Hip Replacement", "Complex Fracture & Trauma Care", "Arthroscopy & Sports Injury"]
  },
  {
    id: "doc-6",
    slug: "dr-chandan-shekhar",
    name: "Dr. Chandan Shekhar",
    degrees: "MBBS, D. Ortho, DNB, MS Ortho",
    role: "Orthopedics & Joint Replacement",
    designation: "Orthopedics & Joint Replacement",
    department: "orthopaedics",
    departmentName: "Ortho & Joint Replacement",
    departments: ["orthopaedics"],
    experience: "14+ Years",
    rating: 4.95,
    reviews: 1390,
    speciality: "Orthopedics & Joint Replacement",
    availableToday: true,
    slots: ["11:30 AM - 01:00 PM", "02:30 PM - 04:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorPhotos[5],
    badges: ["Orthopaedics & Trauma", "Robotic Joint Care"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Chandan Shekhar (MBBS, D. Ortho, DNB, MS Ortho) is a specialist in Orthopaedics & Joint Replacement at KLC Hospitals, Patna, focusing on robotic joint replacement, spine, and ligament repair.",
    procedures: ["Robotic Knee & Hip Replacement", "Ligament Reconstruction (ACL/PCL)", "Spine & Orthopaedic Trauma", "Joint Preservation Therapy"]
  },
  {
    id: "doc-7",
    slug: "dr-ajay-kumar",
    name: "Dr. Ajay Kumar",
    degrees: "MBBS (Gold Medalist), MD, Ex-AIIMS",
    role: "Paediatrician",
    designation: "Paediatrician",
    department: "paediatrics",
    departmentName: "Paediatrics & Child Health (NICU)",
    departments: ["paediatrics"],
    experience: "13+ Years",
    rating: 4.99,
    reviews: 1720,
    speciality: "Paediatrician",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorPhotos[3],
    badges: ["Child Health & NICU", "Paediatric Specialist"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Ajay Kumar (MBBS Gold Medalist, MD, Ex-AIIMS Patna) is a Senior Paediatrician & Neonatologist at KLC Hospitals, Patna, specializing in Level-3 NICU care, newborn emergencies, and child immunization.",
    procedures: ["Level-3 Neonatal Intensive Care (NICU)", "Newborn & Pediatric Emergencies", "Childhood Vaccination & Growth", "Pediatric Respiratory & Fever Care"]
  },
  {
    id: "doc-8",
    slug: "dr-kundan-kumar",
    name: "Dr. Kundan Kumar",
    degrees: "B.A.M.S (BU), General Physician",
    role: "General Physician",
    designation: "General Physician",
    department: "genmedicine",
    departmentName: "General Medicine",
    departments: ["genmedicine"],
    experience: "12+ Years",
    rating: 4.94,
    reviews: 1150,
    speciality: "General Physician",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "02:30 PM - 04:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorPhotos[8],
    badges: ["General Medicine", "Primary Care Lead"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Kundan Kumar is an experienced General Physician at KLC Hospitals, Patna, providing comprehensive primary care for fever, respiratory infections, diabetes, hypertension, and preventive health.",
    procedures: ["General Health & Fever Evaluation", "Blood Pressure & Diabetes Care", "Gastrointestinal & Acidity Care", "Preventive Health Checkups"]
  },
  {
    id: "doc-9",
    slug: "dr-vijya",
    name: "Dr. Vijya",
    degrees: "MBBS, MS - General Surgery",
    role: "Obs & Gynaecologist",
    designation: "Obs & Gynaecologist",
    department: "obgyn",
    departmentName: "Obstetrics & Gynaecology",
    departments: ["obgyn"],
    experience: "18+ Years",
    rating: 4.98,
    reviews: 1980,
    speciality: "Obs & Gynaecologist",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "11:30 AM - 01:00 PM", "02:30 PM - 04:00 PM"],
    image: doctorPhotos[1],
    badges: ["Obs & Gynae", "High-Risk Pregnancy Lead"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Vijya (MBBS, MS) is a Senior Obstetrician & Gynaecologist at KLC Hospitals, Patna, specializing in painless normal delivery, high-risk pregnancy management, infertility, and women's health.",
    procedures: ["High-Risk Pregnancy & Delivery", "Painless Normal Delivery", "Infertility & PCOD Management", "Gynaecological Laparoscopic Surgery"]
  },
  {
    id: "doc-10",
    slug: "dr-amit-singh",
    name: "Dr. Amit Singh",
    degrees: "MBBS, MS (General Surgery)",
    role: "General Surgeon",
    designation: "General Surgeon",
    department: "gensurgery",
    departmentName: "General Surgery",
    departments: ["gensurgery"],
    experience: "14+ Years",
    rating: 4.96,
    reviews: 1310,
    speciality: "General Surgeon",
    availableToday: true,
    slots: ["10:00 AM - 11:30 AM", "02:30 PM - 04:00 PM", "04:30 PM - 06:30 PM"],
    image: doctorAmitImg,
    badges: ["Surgical Care", "General Surgeon"],
    location: "KLC Hospitals, Kankarbagh, Patna",
    bio: "Dr. Amit Singh (MBBS, MS - General Surgery) is a skilled General Surgeon at KLC Hospitals, Patna, performing laparoscopic gallbladder, hernia, appendix, and emergency trauma surgeries.",
    procedures: ["Laparoscopic Gallbladder Surgery", "Hernia & Appendix Surgery", "Emergency Surgical Trauma", "Abdominal & Soft Tissue Surgery"]
  }
];

export const FACILITIES = [
  {
    id: "fac-1",
    name: "24/7 Level-1 Emergency & Trauma Care",
    desc: "Equipped with dedicated triage, resuscitation bays, and emergency minor/major surgical suites.",
    stats: "Triage Intake in < 12 Seconds",
    image: emergencyFacilityImg,
    features: ["Sub-millimeter accuracy", "Minimal tissue trauma", "Discharge within 24-48 hours", "Low infection risk"]
  },
  {
    id: "fac-2",
    name: "Advanced Radiology & 3.0 Tesla Imaging",
    desc: "Ultra-high field neuro and cardiac imaging with zero radiation high-speed scanning for hyper-accurate diagnostic clarity.",
    stats: "Scans done in 45% less time",
    image: radiologyFacilityImg,
    features: ["Noise-reduction technology", "Whole body scan in minutes", "Pediatric-friendly ambient lighting", "AI-assisted diagnostics"]
  },
  {
    id: "fac-3",
    name: "AI-Monitored Smart ICU (10+ Beds)",
    desc: "Continuous predictive monitoring that alerts medical emergency teams 4 hours ahead of critical physiological deterioration.",
    stats: "1:1 Dedicated Nurse to Patient Ratio",
    image: icuRoomImg,
    features: ["Infection-controlled HEPA airflow", "Tele-ICU specialist connectivity", "ECMO & Dialysis bedside integration", "Noise dampened rooms"]
  },
  {
    id: "fac-4",
    name: "24x7 NABL Accredited Diagnostic Pathology",
    desc: "Fully automated clinical biochemistry, microbiology, hematology and molecular diagnostics for rapid results.",
    stats: "Turnaround Time < 60 Mins",
    image: labFacilityImg,
    features: ["Automated barcoded processing", "AI-reviewed microscopy", "24/7 round-the-clock availability", "Online digital report delivery"]
  },
  {
    id: "fac-5",
    name: "24x7 In-House Hospital Pharmacy",
    desc: "Comprehensive pharmaceutical inventory with temperature-controlled storage and home delivery support.",
    stats: "100% Genuine Certified Medicines",
    image: pharmacyFacilityImg,
    features: ["Zero counterfeit guarantee", "Cold-chain insulin storage", "Critical emergency injectables", "Bedside medicine delivery"]
  }
];

export const HEALTH_PACKAGES = [
  {
    id: "pkg-1",
    title: "KLC Executive Wellness Shield",
    subtitle: "Recommended for adults aged 25-45",
    originalPrice: "₹ 8,500",
    price: "₹ 4,499",
    testsCount: "68 Vital Tests Included",
    highlight: "Popular",
    features: [
      "Complete Hemogram (28 parameters)",
      "Comprehensive Lipid & Cardiac Risk Profile",
      "Liver Function Test (LFT) & Kidney Function (KFT)",
      "Thyroid Profile (T3, T4, TSH)",
      "HbA1c & Fasting Blood Sugar",
      "Vitamin D3 & Vitamin B12 Levels",
      "Ultrasound Abdomen & Pelvis",
      "ECG & Chest X-Ray",
      "Consultation with Senior Physician"
    ]
  },
  {
    id: "pkg-2",
    title: "Comprehensive Cardiac Care Guard",
    subtitle: "Essential for complete heart & vascular assessment",
    originalPrice: "₹ 14,000",
    price: "₹ 7,999",
    testsCount: "82 Vital Tests + Scans",
    highlight: "Best for Heart",
    features: [
      "All Executive Wellness Tests Included",
      "Treadmill Test (TMT / Stress Test)",
      "2D Echocardiography with Color Doppler",
      "High-Sensitivity Troponin-I & CRP",
      "Carotid Artery Doppler Ultrasound",
      "Pulmonary Function Test (PFT)",
      "Comprehensive Diabetic Retinopathy Check",
      "1-on-1 Consultation with Chief Cardiologist",
      "Personalized Diet & Lifestyle Plan"
    ]
  },
  {
    id: "pkg-3",
    title: "Senior Citizen Platinum Health Check",
    subtitle: "Tailored for adults aged 60+",
    originalPrice: "₹ 12,000",
    price: "₹ 6,499",
    testsCount: "74 Comprehensive Tests",
    highlight: "Senior Care",
    features: [
      "Complete Blood & Metabolic Evaluation",
      "Bone Mineral Density (DEXA Scan)",
      "Prostate Specific Antigen (PSA) for Men / Mammography for Women",
      "Audiometry & Comprehensive Eye Screening",
      "Joint Mobility & Arthritis Assessment",
      "Renal & Glomerular Filtration Screen",
      "Neuro-cognitive screening for memory",
      "Home Blood Collection Free of Charge",
      "Physician & Geriatrician Consultation"
    ]
  }
];

export const REVIEWS = [
  {
    id: "rev-1",
    author: "Rameshwar Prasad Sharma",
    age: "58 Years",
    treatment: "Robotic Total Knee Replacement",
    rating: 5,
    comment: "I was unable to walk without support for 4 years. Dr. Vikramaditya and the robotic surgery team at KLC changed my life. I was walking without pain on the second day after surgery! The hospital is cleaner than a 5-star hotel and nurses are extraordinarily attentive.",
    date: "August 2026",
    location: "Bengaluru"
  },
  {
    id: "rev-2",
    author: "Pooja Venkatesh",
    age: "36 Years",
    treatment: "Emergency Cardiac Intervention",
    rating: 5,
    comment: "When my father had severe chest pain at 2 AM, KLC's emergency ambulance arrived within 10 minutes with an emergency paramedic. The cath lab was ready immediately upon arrival. Dr. Rajesh Varma's team saved his life. Grateful to KLC forever.",
    date: "July 2026",
    location: "Indiranagar"
  },
  {
    id: "rev-3",
    author: "Col. Sanjeev Nair (Retd.)",
    age: "64 Years",
    treatment: "Neuro Spine Decompression",
    rating: 5,
    comment: "World-class facilities matching London and Boston hospitals. Transparent billing, digital reports accessible via phone, and genuine doctors who treat patients like family. Truly the pride of healthcare.",
    date: "May 2026",
    location: "Mysuru"
  }
];

export const AMBULANCE_LOCATIONS = [
  { area: "Metro Central Hub", status: "Active & Ready", time: "5 - 8 mins" },
  { area: "North City Highway Point", status: "On Standby", time: "8 - 12 mins" },
  { area: "South Electronic Corridor", status: "Active & Ready", time: "6 - 10 mins" },
  { area: "East Tech Park Station", status: "Active & Ready", time: "7 - 11 mins" },
];

export const FAQS = [
  {
    q: "How can I book an instant OPD appointment?",
    a: "You can use our online booking widget on this website to select your department, doctor, and preferred time slot in less than 60 seconds. You will immediately receive a digital confirmation ticket and SMS."
  },
  {
    q: "Do you have cashless insurance tie-ups with TPAs?",
    a: "Yes! KLC Hospital is empaneled with 45+ leading insurance companies and TPAs including Star Health, HDFC Ergo, ICICI Lombard, Max Bupa, Care Health, and all government health schemes (CGHS/ECHS/State Schemes)."
  },
  {
    q: "How fast does your emergency ambulance respond?",
    a: "Our GPS-tracked Advanced Life Support (ALS) ambulances have an average response time of under 12 minutes within the metro area, equipped with ventilator, defibrillator, and live telemedicine telemetry."
  },
  {
    q: "Are video consultations available for outstation patients?",
    a: "Yes, our Super Specialists are available for tele-consultation with digital prescription delivery through our high-definition patient portal."
  }
];

export const SPECIALTIES_DROPDOWN = [
  {
    category: "Ortho & Joint Replacement",
    id: "ortho-joint",
    icon: "Bone",
    subItems: [
      { name: "Knee Replacement", desc: "Total & partial robotic knee resurfacing" },
      { name: "Hip Replacement", desc: "Minimally invasive anterior hip arthroplasty" },
      { name: "Shoulder Replacement", desc: "Reverse shoulder & rotator cuff repair" },
      { name: "Orthopaedic Trauma", desc: "Complex pelvic & polytrauma reconstruction" }
    ]
  },
  {
    category: "Neurology & Spine",
    id: "neuro-spine",
    icon: "Brain",
    subItems: [
      { name: "Endoscopic Spine Surgery", desc: "Keyhole disc & nerve decompression" },
      { name: "Stroke Unit & Thrombolysis", desc: "24/7 acute stroke intervention" },
      { name: "Spine Deformity Correction", desc: "Scoliosis & degenerative disc care" }
    ]
  },
  {
    category: "Obstetrics & Gynaecology",
    id: "ob-gyn",
    icon: "Baby",
    subItems: [
      { name: "High-Risk Pregnancy Care", desc: "Specialist maternal-fetal medicine" },
      { name: "Painless Normal Delivery", desc: "Modern birthing suites with LDR beds" },
      { name: "Laparoscopic Gynae Surgery", desc: "Hysterectomy & ovarian cystectomy" }
    ]
  },
  {
    category: "General Surgery",
    id: "gen-surgery",
    icon: "Activity",
    subItems: [
      { name: "Gallbladder & Appendix", desc: "Minimally invasive laparoscopic removal" },
      { name: "Advanced Hernia Repair", desc: "3D mesh & robotic groin/ventral hernia" },
      { name: "Thyroid & Breast Care", desc: "Benign & malignant surgical interventions" }
    ]
  },
  {
    category: "Laser & Laproscopy Surgery",
    id: "laser-lap",
    icon: "Cpu",
    subItems: [
      { name: "Laser Piles & Fistula Care", desc: "Zero cuts, pain-free day-care recovery" },
      { name: "Laser Varicose Veins (EVLT)", desc: "Walk home within 2 hours of procedure" },
      { name: "Single-Incision Laparoscopy", desc: "Near-invisible scar surgical excellence" }
    ]
  }
];

export const ABOUT_DATA = {
  heading: "About KLC Hospitals (Kayra Lifecare)",
  subheading: "A Unit of Anaisha Lifecare Pvt. Ltd.",
  description: "Located prominently in Kankarbagh, Patna, KLC Hospitals stands as Bihar's premier super multispeciality healthcare facility. Built on the tenets of clinical excellence, cutting-edge surgical robotics, and heartfelt patient care, we bring world-standard tertiary medical treatments directly to Eastern India.",
  pillars: [
    { title: "24x7 Level-1 Trauma", desc: "Direct admission for acute stroke, polytrauma, and cardiac arrest with zero wait time." },
    { title: "Robotic & Laser Precision", desc: "4th Generation robotic platforms and laser surgery units for painless, rapid-recovery treatments." },
    { title: "45+ Cashless TPAs", desc: "Full cashless hospitalization tie-up with all major private and government health insurances." },
    { title: "Ethical & Transparent", desc: "Patient-first care with fair transparent billing and digital treatment summaries." }
  ],
  stats: [
    { num: "15+", label: "Years of Trust" },
    { num: "500+", label: "Successful Surgeries" },
    { num: "160+", label: "Senior Doctors" },
    { num: "100%", label: "24x7 Emergency Ready" }
  ]
};

export const PHYSIOTHERAPY_DATA = {
  heading: "Advanced Physiotherapy & Neuro-Rehabilitation",
  subheading: "Restore Mobility, Strength, and Pain-Free Living",
  description: "Our dedicated Department of Physiotherapy and Physical Medicine at Kankarbagh, Patna is equipped with robotic gait trainers, electrotherapy, hydro-rehab, and specialized post-operative orthopaedic protocols.",
  programs: [
    { title: "Post Joint Replacement Rehab", desc: "Rapid recovery exercise protocols after knee, hip, and shoulder replacement surgery to regain 100% natural mobility.", icon: "Bone" },
    { title: "Neuro-Rehabilitation", desc: "Specialized rehabilitation for stroke, Parkinson's disease, spinal cord injury, and balance disorders.", icon: "Brain" },
    { title: "Spine & Back Pain Therapy", desc: "Spinal decompression, core stabilization, and manual therapy for disc prolapse, sciatica, and cervical pain.", icon: "Activity" },
    { title: "Sports Injury & Arthroscopy Recovery", desc: "Targeted rehab for ACL reconstruction, meniscus tears, rotator cuff injury, and athletic conditioning.", icon: "HeartPulse" }
  ],
  features: [
    "Certified Neuro & Orthopaedic Physical Therapists",
    "Computerized Spinal Traction & Laser Therapy",
    "Matrix Rhythm Therapy (MaRhyThe) for Chronic Pain",
    "Tailored Ergonomic & Home Care Regimens"
  ]
};

export const GALLERY_DATA = [
  {
    id: "g1",
    title: "Hospital Care Corridor & Emergency Passage",
    category: "Emergency",
    image: corridorImg
  },
  {
    id: "g2",
    title: "Advanced Automated Pathology & Diagnostic Lab",
    category: "Technology",
    image: labEquipmentImg
  },
  {
    id: "g3",
    title: "Comfort Inpatient Recovery Ward & Observation Beds",
    category: "In-Patient Care",
    image: wardRecoveryImg
  },
  {
    id: "g4",
    title: "Private Inpatient Care Suite Room",
    category: "In-Patient Care",
    image: privateRoomImg
  },
  {
    id: "g5",
    title: "NABH Protocol Bio-Medical Waste Segregation",
    category: "Technology",
    image: bioWasteImg
  },
  {
    id: "g6",
    title: "24/7 Level-1 Emergency & Trauma Care",
    category: "Emergency",
    image: emergencyFacilityImg
  },
  {
    id: "g7",
    title: "Advanced 3.0 Tesla Radiology & Imaging Suite",
    category: "Technology",
    image: radiologyFacilityImg
  },
  {
    id: "g8",
    title: "Smart Intensive Care Unit (ICU)",
    category: "Critical Care",
    image: icuRoomImg
  },
  {
    id: "g9",
    title: "Deluxe Inpatient Suites",
    category: "In-Patient Care",
    image: deluxeRoomImg
  },
  {
    id: "g10",
    title: "Level-3 Advanced Neonatal ICU (NICU)",
    category: "Critical Care",
    image: nicuRoomImg
  }
];

export const FOUNDERS_DIRECTORS = [
  {
    id: "dir-1",
    name: "Dr. Naveen Kumar Mishra",
    role: "Founder & Managing Director",
    badge: "Managing Director",
    isLead: true,
    image: directorNaveenImg,
    unit: "KLC Hospitals (A Unit of Anaisha Lifecare Pvt. Ltd.)",
    bio: "Visionary healthcare leader spearheading clinical excellence, NABH quality standards, and patient-first super-speciality care across Patna and Chhapra.",
    focusAreas: [
      "Strategic Clinical Governance & Quality Control",
      "NABH Protocol & Patient Safety Oversight",
      "Multi-Speciality Expansion & Medical Excellence"
    ],
    quote: "Our mission is to bring ethical, affordable, and world-class super-speciality treatment within reach of every family in Bihar."
  },
  {
    id: "dir-2",
    name: "Praveen Kumar Mishra",
    role: "Co-Founder & Director",
    badge: "Director",
    isLead: false,
    image: directorPraveenImg,
    unit: "KLC Hospitals (A Unit of Anaisha Lifecare Pvt. Ltd.)",
    bio: "Driving hospital operations, modern infrastructure development, and seamless 24x7 emergency & inpatient care coordination across all KLC facilities.",
    focusAreas: [
      "Hospital Operations & Infrastructure Expansion",
      "24x7 Emergency & Patient Care Administration",
      "Modern Medical Technology Procurement"
    ],
    quote: "Every operational detail at KLC Hospitals is designed around faster response times, dignity, and comfort for patients and their families."
  },
  {
    id: "dir-3",
    name: "Ram Krishna Trivedi",
    role: "Co-Founder & Director",
    badge: "Director",
    isLead: false,
    image: directorRamKrishnaImg,
    unit: "KLC Hospitals (A Unit of Anaisha Lifecare Pvt. Ltd.)",
    bio: "Leading corporate governance, regulatory compliance, cashless TPA empaneled partnerships, and community healthcare outreach initiatives.",
    focusAreas: [
      "Corporate Governance & Regulatory Compliance",
      "45+ Cashless Insurance & TPA Partnerships",
      "Transparent Billing & Community Health Programs"
    ],
    quote: "Trust in healthcare is built on transparency, ethical practices, and unwavering accountability to every patient we serve."
  }
];


import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = 'https://www.klchospitals.com';

const DOCTORS_SEO = [
  {
    slug: 'dr-naveen-kumar-mishra',
    name: 'Dr. Naveen Kumar Mishra',
    designation: 'Managing Director',
    degrees: 'Managing Director',
    departmentName: 'Hospital Leadership & Director',
    experience: '18+ Years',
    rating: '4.99',
    reviews: '1850',
    bio: 'Dr. Naveen Kumar Mishra is the Managing Director of KLC Hospitals, Patna, overseeing clinical governance, NABH quality standards, and patient-centered multi-speciality healthcare delivery.',
    procedures: ['Executive Medical Consultation', 'Complex Case Second Opinion', 'Clinical Quality Governance', 'Preventive Health Strategy']
  },
  {
    slug: 'dr-ashutosh-kumar-sinha',
    name: 'Dr. Ashutosh Kumar Sinha',
    designation: 'General Physician (Cardiology)',
    degrees: 'MBBS, MD',
    departmentName: 'Internal Medicine & Cardiology',
    experience: '16+ Years',
    rating: '4.97',
    reviews: '1420',
    bio: 'Dr. Ashutosh Kumar Sinha (MBBS, MD) is a senior General Physician & Cardiology specialist at KLC Hospitals, Patna, specializing in cardiac evaluation, hypertension, diabetes, and critical internal medicine.',
    procedures: ['Cardiac Risk Assessment', 'Hypertension & Lipid Management', '2D Echo & ECG Interpretation', 'Diabetes & Thyroid Care']
  },
  {
    slug: 'dr-neeti-neha',
    name: 'Dr. Neeti Neha',
    designation: 'Laser & Laparoscopic Surgeon',
    degrees: 'MBBS, MS - General Surgery, FIAGES',
    departmentName: 'Laser & Laproscopy Surgery',
    experience: '14+ Years',
    rating: '4.98',
    reviews: '1530',
    bio: 'Dr. Neeti Neha (MBBS, MS - General Surgery, FIAGES) is a leading Laser & Laparoscopic Surgeon at KLC Hospitals, Patna, known for painless day-care laser proctology and minimal-access surgeries.',
    procedures: ['Laser Piles, Fissure & Fistula', 'Laparoscopic Gallbladder Surgery', 'Minimal Access Hernia Repair', 'Painless Day-Care Procedures']
  },
  {
    slug: 'dr-raj-kishor-roshan',
    name: 'Dr. Raj Kishor Roshan',
    designation: 'Urologist & General Surgeon',
    degrees: 'MBBS, MS',
    departmentName: 'Urology & General Surgery',
    experience: '15+ Years',
    rating: '4.96',
    reviews: '1280',
    bio: 'Dr. Raj Kishor Roshan (MBBS, MS) is a Senior Urologist & General Surgeon at KLC Hospitals, Patna, specializing in laser kidney stone surgery, prostate care, and laparoscopic urology.',
    procedures: ['Laser Kidney Stone Removal (RIRS/PCNL)', 'Prostate Surgery (TURP)', 'Urethral Stricture Management', 'General & Laparoscopic Surgery']
  },
  {
    slug: 'dr-rahul-kumar-singh',
    name: 'Dr. Rahul Kumar Singh',
    designation: 'Orthopedic & Joint Replacement',
    degrees: 'MBBS, MS, Ex-Senior Resident AIIMS',
    departmentName: 'Ortho & Joint Replacement',
    experience: '15+ Years',
    rating: '4.97',
    reviews: '1640',
    bio: 'Dr. Rahul Kumar Singh (MBBS, MS, Ex-Senior Resident AIIMS) is an Orthopaedic & Joint Replacement Surgeon at KLC Hospitals, Patna, specializing in knee & hip replacements and complex trauma.',
    procedures: ['Total Knee Replacement', 'Total Hip Replacement', 'Complex Fracture & Trauma Care', 'Arthroscopy & Sports Injury']
  },
  {
    slug: 'dr-chandan-shekhar',
    name: 'Dr. Chandan Shekhar',
    designation: 'Orthopedics & Joint Replacement',
    degrees: 'MBBS, D. Ortho, DNB, MS Ortho',
    departmentName: 'Ortho & Joint Replacement',
    experience: '14+ Years',
    rating: '4.95',
    reviews: '1390',
    bio: 'Dr. Chandan Shekhar (MBBS, D. Ortho, DNB, MS Ortho) is a specialist in Orthopaedics & Joint Replacement at KLC Hospitals, Patna, focusing on robotic joint replacement, spine, and ligament repair.',
    procedures: ['Robotic Knee & Hip Replacement', 'Ligament Reconstruction (ACL/PCL)', 'Spine & Orthopaedic Trauma', 'Joint Preservation Therapy']
  },
  {
    slug: 'dr-ajay-kumar',
    name: 'Dr. Ajay Kumar',
    designation: 'Paediatrician',
    degrees: 'MBBS (Gold Medalist), MD, Ex-AIIMS',
    departmentName: 'Paediatrics & Child Health (NICU)',
    experience: '13+ Years',
    rating: '4.99',
    reviews: '1720',
    bio: 'Dr. Ajay Kumar (MBBS Gold Medalist, MD, Ex-AIIMS Patna) is a Senior Paediatrician & Neonatologist at KLC Hospitals, Patna, specializing in Level-3 NICU care, newborn emergencies, and child immunization.',
    procedures: ['Level-3 Neonatal Intensive Care (NICU)', 'Newborn & Pediatric Emergencies', 'Childhood Vaccination & Growth', 'Pediatric Respiratory & Fever Care']
  },
  {
    slug: 'dr-kundan-kumar',
    name: 'Dr. Kundan Kumar',
    designation: 'General Physician',
    degrees: 'B.A.M.S (BU), General Physician',
    departmentName: 'General Medicine',
    experience: '12+ Years',
    rating: '4.94',
    reviews: '1150',
    bio: 'Dr. Kundan Kumar is an experienced General Physician at KLC Hospitals, Patna, providing comprehensive primary care for fever, respiratory infections, diabetes, hypertension, and preventive health.',
    procedures: ['General Health & Fever Evaluation', 'Blood Pressure & Diabetes Care', 'Gastrointestinal & Acidity Care', 'Preventive Health Checkups']
  },
  {
    slug: 'dr-vijya',
    name: 'Dr. Vijya',
    designation: 'Obs & Gynaecologist',
    degrees: 'MBBS, MS - General Surgery',
    departmentName: 'Obstetrics & Gynaecology',
    experience: '18+ Years',
    rating: '4.98',
    reviews: '1980',
    bio: 'Dr. Vijya (MBBS, MS) is a Senior Obstetrician & Gynaecologist at KLC Hospitals, Patna, specializing in painless normal delivery, high-risk pregnancy management, infertility, and women\'s health.',
    procedures: ['High-Risk Pregnancy & Delivery', 'Painless Normal Delivery', 'Infertility & PCOD Management', 'Gynaecological Laparoscopic Surgery']
  },
  {
    slug: 'dr-amit-singh',
    name: 'Dr. Amit Singh',
    designation: 'General Surgeon',
    degrees: 'MBBS, MS (General Surgery)',
    departmentName: 'General Surgery',
    experience: '14+ Years',
    rating: '4.96',
    reviews: '1310',
    bio: 'Dr. Amit Singh (MBBS, MS - General Surgery) is a skilled General Surgeon at KLC Hospitals, Patna, performing laparoscopic gallbladder, hernia, appendix, and emergency trauma surgeries.',
    procedures: ['Laparoscopic Gallbladder Surgery', 'Hernia & Appendix Surgery', 'Emergency Surgical Trauma', 'Abdominal & Soft Tissue Surgery']
  }
];

const STATIC_PAGES = [
  {
    path: 'about',
    title: 'About KLC Hospitals Patna | NABH Accredited Super Multispeciality Care',
    description: 'Learn about KLC Hospitals (Anaisha Lifecare Pvt. Ltd.) in Kankarbagh, Patna — 500+ successful surgeries, 10+ Smart ICU beds, 45+ cashless TPA tie-ups, and 24x7 emergency care.',
    keywords: 'About KLC Hospitals, Anaisha Lifecare Pvt Ltd, Best Hospital Kankarbagh Patna, NABH Hospital Bihar',
    h1: 'About KLC Hospitals Patna'
  },
  {
    path: 'about/founders',
    title: 'Founders & Board of Directors | KLC Hospitals Patna',
    description: 'Meet the Founders & Board of Directors of KLC Hospitals: Dr. Naveen Kumar Mishra (Managing Director), Praveen Kumar Mishra (Director), and Ram Krishna Trivedi (Director).',
    keywords: 'Dr. Naveen Kumar Mishra, Praveen Kumar Mishra, Ram Krishna Trivedi, KLC Hospitals Directors, Anaisha Lifecare Founders',
    h1: 'Founders & Board of Directors - KLC Hospitals'
  },
  {
    path: 'specialities',
    title: 'Medical Specialities & Departments | KLC Hospitals Patna',
    description: 'Explore super-speciality departments at KLC Hospitals Patna: Ortho & Joint Replacement, Laser & Laparoscopic Surgery, Urology, Cardiology, Obstetrics & Gynaecology, Paediatrics & NICU, and General Surgery.',
    keywords: 'Orthopaedics Patna, Joint Replacement Patna, Laser Piles Surgery Patna, Urology Patna, Gynaecology Patna, Cardiology Patna, NICU Patna',
    h1: 'Medical Specialities & Departments - KLC Hospitals Patna'
  },
  {
    path: 'physiotherapy',
    title: 'Physiotherapy & Neuro-Rehabilitation Center | KLC Hospitals Patna',
    description: 'Advanced Physiotherapy, Post Joint Replacement Rehab, Stroke Neuro-Rehab, Spine & Back Pain Therapy, and Sports Injury Recovery at KLC Hospitals, Kankarbagh, Patna.',
    keywords: 'Physiotherapy Patna, Best Physiotherapy Center Kankarbagh, Neuro Rehabilitation Patna, Post Surgery Rehab KLC Hospitals',
    h1: 'Physiotherapy & Neuro-Rehabilitation Center - KLC Hospitals Patna'
  },
  {
    path: 'doctors',
    title: 'Our Doctors & Specialists in Patna | KLC Hospitals',
    description: 'Consult senior specialists at KLC Hospitals Patna: Dr. Naveen Kumar Mishra, Dr. Ashutosh Kumar Sinha, Dr. Neeti Neha, Dr. Raj Kishor Roshan, Dr. Rahul Kumar Singh, Dr. Chandan Shekhar, Dr. Ajay Kumar, Dr. Kundan Kumar, Dr. Vijya, and Dr. Amit Singh.',
    keywords: 'KLC Hospitals Doctors, Dr. Naveen Kumar Mishra, Dr. Ashutosh Kumar Sinha, Dr. Neeti Neha, Dr. Raj Kishor Roshan, Dr. Rahul Kumar Singh, Dr. Chandan Shekhar, Dr. Ajay Kumar, Dr. Kundan Kumar, Dr. Vijya, Dr. Amit Singh',
    h1: 'Our Doctors & Specialists at KLC Hospitals Patna'
  },
  {
    path: 'gallery',
    title: 'Hospital Gallery & Infrastructure | KLC Hospitals Patna',
    description: 'View real photos of KLC Hospitals Patna — 24x7 Emergency, Automated Pathology Lab, 24x7 Pharmacy, Modular Operation Theatres, Smart ICU, and Inpatient Wards.',
    keywords: 'KLC Hospitals Photos, KLC Hospital Patna Gallery, Hospital Infrastructure Patna, Modular OT Patna',
    h1: 'Hospital Gallery & Infrastructure - KLC Hospitals Patna'
  },
  {
    path: 'contact',
    title: 'Contact & 24x7 Emergency Helpline | KLC Hospitals Patna & Chhapra',
    description: 'Contact KLC Hospitals Patna (E-9, RBI Colony, Malahipakari Chowk, Kankarbagh) & Chhapra Branch. 24x7 Emergency & Ambulance Helpline: 74820-68777 | Email: klchospitals24@gmail.com.',
    keywords: 'KLC Hospitals Contact Number, KLC Hospital Address Patna, 74820-68777, KLC Hospital Chhapra Helpline',
    h1: 'Contact & 24x7 Emergency Helpline - KLC Hospitals'
  }
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function injectRouteSeo(baseHtml, { title, description, keywords, canonicalUrl, ogType = 'website', jsonLd, noscriptHtml }) {
  let html = baseHtml;
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${escapeHtml(keywords)}" />`);
  html = html.replace(/<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:type" content="${escapeHtml(ogType)}" />`);
  html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(title)}" />`);
  html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(description)}" />`);
  html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`);
  html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`);

  if (jsonLd) {
    html = html.replace('</head>', `    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>\n  </head>`);
  }

  if (noscriptHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${noscriptHtml}</div>`);
  }

  return html;
}

export function generateStaticSeoPages(distDir) {
  const baseIndexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseIndexPath)) return;
  const baseHtml = fs.readFileSync(baseIndexPath, 'utf-8');

  // 1. Static main pages
  for (const page of STATIC_PAGES) {
    const outDir = path.join(distDir, page.path);
    fs.mkdirSync(outDir, { recursive: true });
    const canonicalUrl = `${SITE_URL}/${page.path}`;
    const html = injectRouteSeo(baseHtml, {
      title: page.title,
      description: page.description,
      keywords: page.keywords,
      canonicalUrl,
      noscriptHtml: `<main><h1>${escapeHtml(page.h1)}</h1><p>${escapeHtml(page.description)}</p></main>`
    });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }

  // 2. Individual SEO pages for every single Doctor
  for (const doc of DOCTORS_SEO) {
    const outDir = path.join(distDir, 'doctors', doc.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const canonicalUrl = `${SITE_URL}/doctors/${doc.slug}`;
    const title = `${doc.name} - ${doc.designation} in Patna | KLC Hospitals`;
    const description = `${doc.name} (${doc.degrees}) is ${doc.designation} in ${doc.departmentName} at KLC Hospitals, Kankarbagh, Patna with ${doc.experience} experience. Book OPD appointment online or call 74820-68777.`;
    const keywords = `${doc.name}, ${doc.name} Patna, ${doc.name} KLC Hospitals, ${doc.designation} Patna, ${doc.departmentName}, Best ${doc.designation} in Patna`;

    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Physician',
          name: doc.name,
          description: doc.bio,
          jobTitle: doc.designation,
          medicalSpecialty: doc.departmentName,
          url: canonicalUrl,
          telephone: '+91-74820-68777',
          knowsAbout: doc.procedures,
          worksFor: {
            '@type': 'Hospital',
            name: 'KLC Hospitals',
            url: SITE_URL,
            telephone: '+91-74820-68777',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'E-9, RBI Colony, Malahipakari Chowk, Kankarbagh',
              addressLocality: 'Patna',
              addressRegion: 'Bihar',
              postalCode: '800020',
              addressCountry: 'IN'
            }
          },
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: doc.rating,
            reviewCount: doc.reviews
          }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Our Doctors', item: `${SITE_URL}/doctors` },
            { '@type': 'ListItem', position: 3, name: doc.name, item: canonicalUrl }
          ]
        }
      ]
    };

    const noscriptHtml = `<main><h1>${escapeHtml(doc.name)} - ${escapeHtml(doc.designation)} at KLC Hospitals Patna</h1><p>${escapeHtml(doc.degrees)} | ${escapeHtml(doc.departmentName)} | ${escapeHtml(doc.experience)} Experience</p><p>${escapeHtml(doc.bio)}</p><ul>${doc.procedures.map((p) => `<li>${escapeHtml(p)}</li>`).join('')}</ul><p>KLC Hospitals, E-9, RBI Colony, Malahipakari Chowk, Kankarbagh, Patna, Bihar 800020. Helpline: 74820-68777</p></main>`;

    const html = injectRouteSeo(baseHtml, {
      title,
      description,
      keywords,
      canonicalUrl,
      ogType: 'profile',
      jsonLd,
      noscriptHtml
    });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
  }
}

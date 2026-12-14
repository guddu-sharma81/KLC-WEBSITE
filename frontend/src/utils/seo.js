// Centralized SEO & Structured Data Utility for KLC Hospitals

const SITE_NAME = 'KLC Hospitals';
const DEFAULT_TITLE = 'KLC Hospitals | Best Super Multispeciality Hospital in Patna & Chhapra, Bihar';
const DEFAULT_DESC =
  'KLC Hospitals (A Unit of Anaisha Lifecare Pvt. Ltd.) is a premier 24x7 Super Multispeciality Hospital in Kankarbagh, Patna & Chhapra offering Robotic Joint Replacement, Cardiology, Neurology, Urology, Laser & Laparoscopic Surgery, Gynaecology, and Level-3 NICU.';

export function upsertMeta(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function setCanonical(path = '/') {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${window.location.origin}${cleanPath === '/' ? '/' : cleanPath}`;
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
  return url;
}

export function setJsonLd(id, data) {
  let scriptEl = document.getElementById(id);
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = id;
    scriptEl.type = 'application/ld+json';
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(data);
}

export function applyPageSEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESC,
  keywords = 'KLC Hospitals, KLC Hospital Patna, Best Hospital in Kankarbagh Patna, Super Multispeciality Hospital Bihar, 24x7 Emergency Patna',
  path = '/',
  ogType = 'website'
}) {
  const canonicalUrl = setCanonical(path);
  document.title = title;

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'keywords', keywords);
  upsertMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1');
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
}

export const PAGE_SEO_CONFIG = {
  home: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESC,
    keywords:
      'KLC Hospitals, KLC Hospital Patna, Best Multispeciality Hospital in Patna, Kankarbagh Hospital, 24x7 Emergency Trauma Patna, Dr. Naveen Kumar Mishra, KLC Hospital Chhapra',
    path: '/'
  },
  about: {
    title: 'About KLC Hospitals Patna | NABH Accredited Super Multispeciality Care',
    description:
      'Learn about KLC Hospitals (Anaisha Lifecare Pvt. Ltd.) in Kankarbagh, Patna — 500+ successful surgeries, 10+ Smart ICU beds, 45+ cashless TPA tie-ups, and 24x7 emergency care.',
    keywords:
      'About KLC Hospitals, Anaisha Lifecare Pvt Ltd, Best Hospital Kankarbagh Patna, NABH Hospital Bihar',
    path: '/about'
  },
  founders: {
    title: 'Founders & Board of Directors | KLC Hospitals Patna',
    description:
      'Meet the Founders & Board of Directors of KLC Hospitals: Dr. Naveen Kumar Mishra (Managing Director), Praveen Kumar Mishra (Director), and Ram Krishna Trivedi (Director).',
    keywords:
      'Dr. Naveen Kumar Mishra, Praveen Kumar Mishra, Ram Krishna Trivedi, KLC Hospitals Directors, Anaisha Lifecare Founders',
    path: '/about/founders'
  },
  specialities: {
    title: 'Medical Specialities & Departments | KLC Hospitals Patna',
    description:
      'Explore super-speciality departments at KLC Hospitals Patna: Ortho & Joint Replacement, Laser & Laparoscopic Surgery, Urology, Cardiology, Obstetrics & Gynaecology, Paediatrics & NICU, and General Surgery.',
    keywords:
      'Orthopaedics Patna, Joint Replacement Patna, Laser Piles Surgery Patna, Urology Patna, Gynaecology Patna, Cardiology Patna, NICU Patna',
    path: '/specialities'
  },
  physiotherapy: {
    title: 'Physiotherapy & Neuro-Rehabilitation Center | KLC Hospitals Patna',
    description:
      'Advanced Physiotherapy, Post Joint Replacement Rehab, Stroke Neuro-Rehab, Spine & Back Pain Therapy, and Sports Injury Recovery at KLC Hospitals, Kankarbagh, Patna.',
    keywords:
      'Physiotherapy Patna, Best Physiotherapy Center Kankarbagh, Neuro Rehabilitation Patna, Post Surgery Rehab KLC Hospitals',
    path: '/physiotherapy'
  },
  doctors: {
    title: 'Our Doctors & Specialists in Patna | KLC Hospitals',
    description:
      'Consult senior specialists at KLC Hospitals Patna: Dr. Naveen Kumar Mishra, Dr. Ashutosh Kumar Sinha, Dr. Neeti Neha, Dr. Raj Kishor Roshan, Dr. Rahul Kumar Singh, Dr. Chandan Shekhar, Dr. Ajay Kumar, Dr. Kundan Kumar, Dr. Vijya, and Dr. Amit Singh.',
    keywords:
      'KLC Hospitals Doctors, Dr. Naveen Kumar Mishra, Dr. Ashutosh Kumar Sinha, Dr. Neeti Neha, Dr. Raj Kishor Roshan, Dr. Rahul Kumar Singh, Dr. Chandan Shekhar, Dr. Ajay Kumar, Dr. Kundan Kumar, Dr. Vijya, Dr. Amit Singh, Best Doctors in Patna',
    path: '/doctors'
  },
  gallery: {
    title: 'Hospital Gallery & Infrastructure | KLC Hospitals Patna',
    description:
      'View real photos of KLC Hospitals Patna — 24x7 Emergency, Automated Pathology Lab, 24x7 Pharmacy, Modular Operation Theatres, Smart ICU, and Inpatient Wards.',
    keywords:
      'KLC Hospitals Photos, KLC Hospital Patna Gallery, Hospital Infrastructure Patna, Modular OT Patna',
    path: '/gallery'
  },
  contact: {
    title: 'Contact & 24x7 Emergency Helpline | KLC Hospitals Patna & Chhapra',
    description:
      'Contact KLC Hospitals Patna (E-9, RBI Colony, Malahipakari Chowk, Kankarbagh) & Chhapra Branch. 24x7 Emergency & Ambulance Helpline: 74820-68777 | Email: klchospitals24@gmail.com.',
    keywords:
      'KLC Hospitals Contact Number, KLC Hospital Address Patna, 74820-68777, KLC Hospital Chhapra Helpline, Ambulance Patna',
    path: '/contact'
  }
};

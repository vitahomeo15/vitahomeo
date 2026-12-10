/**
 * =============================================
 * VITAHOMEO — DOCTORS DATA FILE
 * =============================================
 * Edit this file to add, update, or remove doctors.
 * After editing, redeploy (or restart dev server) for changes to appear.
 *
 * HOW TO ADD A DOCTOR:
 * 1. Copy one of the existing doctor objects below
 * 2. Fill in all the fields
 * 3. Give the doctor a unique `slug` (lowercase, hyphens only, e.g. "dr-priya-sharma")
 * 4. Place their photo in /public/doc-photos/ and set `image` to "/doc-photos/filename.jpg"
 * 5. Save this file and redeploy
 */

export type PractitionerCategory = "homoeopathy" | "electro_homoeopathy" | "other";
export type PractitionerClassification = 
  | "Verified Homoeopathy Practitioner" 
  | "Verified Electro Homoeopathy Practitioner" 
  | "Other Healthcare Practitioner"
  | "Verified Specialist";

export interface Doctor {
  slug: string;           // Unique URL identifier. e.g. "dr-arun-kumar"
  name: string;           // Full name with title. e.g. "Dr. Arun Kumar"
  degree: string;         // Qualification. e.g. "MD (Homoeopathy), BHMS"
  experience?: string;    // e.g. "19 Years Experience"
  specialty: string;      // e.g. "Homeopathic Physician & Clinical Nutritionist"
  location: string;       // e.g. "Hajipur, Bihar"
  bio: string;            // Short paragraph about the doctor
  fee?: string;           // Consultation fee in INR (number as string). e.g. "999"
  days?: string;          // Available days. e.g. "Mon - Sat"
  timing?: string;        // Available hours. e.g. "6:00 PM - 10:00 PM"
  image: string;          // Path to photo in /public. e.g. "/doc-photos/dr-arun.jpeg"
  expertise: string[];    // List of areas of expertise
  
  // Location & Service Area Architecture
  practiceCity?: string;
  practiceState?: string;
  physicalClinicAvailable?: boolean;
  onlineConsultationAvailable?: boolean;
  serviceCities?: string[];
  languages?: string[];
  consultationModes?: string[];
  city?: string;
  state?: string;
  clinic_address?: string;
  locality?: string;
  pin_code?: string;
  google_maps_url?: string;

  // Regulatory & Credential Classification
  practitionerCategory?: PractitionerCategory;
  practitionerClassification?: PractitionerClassification;
  schemaType?: "Physician" | "Person";
  registration_number?: string;
  registration_authority?: string;
  verification_status?: "pending" | "under_review" | "verified" | "rejected";
  verificationDate?: string;
  consultation_type?: string;
  submitted_availability_hours?: string;
  selected_consultation_period?: string;
}

export const doctors: Doctor[] = [
  // ──────────────────────────────────────────────
  // DOCTOR 1 — Dr. Arun Kumar (Verified Electro-Homoeopathy Practitioner)
  // ──────────────────────────────────────────────
  {
    slug: "dr-arun-kumar",
    name: "Dr. Arun Kumar",
    degree: "Bachelor of Electro-Homeopathic Medicine & Surgery (B.E.M.S. / M.B.E.H.)",
    experience: "19 Years Experience (Since 2007)",
    specialty: "Electro-Homeopathic Specialist & Chronic Care Practitioner",
    location: "Hajipur, Bihar",
    bio: "Dr. Arun Kumar is an experienced electro-homeopathic practitioner with 19 years of dedicated clinical practice. Registered with the Board of Electro Homoeopathic Medicine, Bihar, he provides individualized constitutional consultations for chronic skin conditions, digestive disorders, and recurrent allergic complaints via online teleconsultation.",
    fee: "999",
    days: "Mon - Sun",
    timing: "06:00 PM - 10:00 PM",
    image: "/doc-photos/dr-arun-kumar.jpeg",
    expertise: [
      "Constitutional Case Evaluation",
      "Chronic Skin Conditions",
      "Eczema & Dermatitis Support",
      "Migraine & Chronic Headaches",
      "Allergic Rhinitis Support",
      "Digestive & Gastrointestinal Care",
    ],
    practiceCity: "Hajipur",
    practiceState: "Bihar",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: ["Hajipur", "Patna", "Muzaffarpur", "All India (Online Video)"],
    languages: ["Hindi", "English"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Hajipur",
    state: "Bihar",
    practitionerCategory: "electro_homoeopathy",
    practitionerClassification: "Verified Electro Homoeopathy Practitioner",
    schemaType: "Person",
    registration_number: "7979",
    registration_authority: "Board of Electro Homoeopathic Medicine, Bihar, Patna",
    verification_status: "verified",
    verificationDate: "2024-01-10",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 2 — Dr. Rachamsetty Tejaswi (Verified Homoeopathy Physician)
  // ──────────────────────────────────────────────
  {
    slug: "dr-rachamsetty-tejaswi",
    name: "Dr. Rachamsetty Tejaswi",
    degree: "MD (Homoeopathy), BHMS, MSc (Clinical Nutrition)",
    experience: "2+ Years Clinical Experience",
    specialty: "Homeopathic Physician & Clinical Nutritionist",
    location: "Vijayawada, Andhra Pradesh",
    bio: "Clinically trained homeopathic physician holding MD (Homoeopathy) and BHMS, registered with the Andhra Board for Homoeopathy (Reg. No. 8809/H/2019), alongside an MSc in Clinical Nutrition. Specializes in women's health, hormonal imbalances, pediatric care, and evidence-informed nutritional guidance through telemedicine consultations.",
    fee: "999",
    days: "Mon - Sat",
    timing: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM; Evening: 4:00 PM–8:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm)",
    image: "/doc-photos/dr-rachamsetty-tejaswi.png",
    expertise: [
      "Women's Hormonal Health & PCOS",
      "Pediatrics & Developmental Support",
      "Clinical Nutrition & Lifestyle Coaching",
      "Constitutional Homoeopathy",
      "Chronic Digestive Care",
      "Telemedicine Case Management",
    ],
    practiceCity: "Vijayawada",
    practiceState: "Andhra Pradesh",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: ["Vijayawada", "Guntur", "Amaravati", "Hyderabad", "Bengaluru", "Chennai", "All India (Online Video)"],
    languages: ["Telugu", "Hindi", "English"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Vijayawada",
    state: "Andhra Pradesh",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Homoeopathy Practitioner",
    schemaType: "Physician",
    registration_number: "8809/H/2019",
    registration_authority: "Andhra Board for Homoeopathy",
    verification_status: "verified",
    verificationDate: "2024-02-14",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 3 — Dr. (Mrs.) Veena Ambewadikar (Verified Homoeopathy Physician)
  // ──────────────────────────────────────────────
  {
    slug: "dr-veena-ambewadikar",
    name: "Dr. (Mrs.) Veena Ambewadikar",
    degree: "MD (Homoeopathy), BHMS",
    experience: "30+ Years Experience (Since 1995)",
    specialty: "Senior Homeopathic Physician & Chronic Allergy Specialist",
    location: "Pune, Maharashtra / Dubai, UAE",
    bio: "Dr. (Mrs.) Veena Ambewadikar is a senior Homeopathic Physician with over 30 years of professional clinical experience and a former lecturer at Dr. D.Y. Patil Homoeopathic Medical College in Pune. At present, she is practicing in 2 clinics in Dubai, treating acute and chronic cases with high clinical success. Her specialized expertise covers Allergic Rhinitis, Allergic Bronchitis, Asthma, Allergic Dermatitis, Acne, and chronic skin diseases, Digestive Disorders like IBS, constipation, and piles, Female disorders, and recurrent childhood infections while boosting natural immunity.",
    fee: "999",
    days: "Mon - Sat",
    timing: "Morning (9am - 12pm), Afternoon (12pm - 4pm)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Afternoon (12pm - 4pm)",
    image: "/doc-photos/dr-veena-ambewadikar.jpg",
    expertise: [
      "Allergic Rhinitis, Bronchitis & Asthma",
      "Allergic Dermatitis, Acne & Chronic Skin Diseases",
      "Digestive Disorders (IBS, Constipation, Piles)",
      "Female Disorders & Hormonal Health",
      "Children Recurring Infections & Immunity Building",
      "Classical Homeopathy & Constitutional Care",
      "Diet, Clinical Nutrition & Holistic Lifestyle Guidance",
    ],
    practiceCity: "Pune",
    practiceState: "Maharashtra",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Pune",
      "Mumbai",
      "Bengaluru",
      "Belgaum",
      "Delhi NCR",
      "Hyderabad",
      "All India (Online Video)",
      "Dubai / UAE (International)",
    ],
    languages: ["English", "Hindi", "Marathi", "Kannada"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Pune",
    state: "Maharashtra",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_authority: "Maharashtra University of Health Sciences & Karnataka Board of Homoeopathic Medicine (DHA Licensed)",
    verification_status: "verified",
    verificationDate: "2024-03-15",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 4 — Dr. Insiya Mohammad Bohra (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-insiya-mohammad-bohra",
    name: "Dr. Insiya Mohammad Bohra",
    degree: "BHMS (MUHS, Nashik)",
    experience: "2.5+ Years Clinical Experience",
    specialty: "Homoeopathic Physician & Patient Education Specialist",
    location: "Dhamangaon Railway, Dist. Amravati / Gondia, Maharashtra",
    bio: "I am Dr. Insiya Mohammad Bohra, a BHMS homoeopathic physician from Maharashtra who completed my degree at Gondia Homoeopathic Medical College & Hospital under MUHS, Nashik. With 2.5+ years of combined clinical experience across charitable clinics in Gondia, private practice, and voluntary medical service at Mahal us Shifa (Surat, 2026), I take time to understand each patient's symptoms, medical history, lifestyle, and emotional well-being before selecting an individualised homoeopathic prescription.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Morning (9am - 12pm), Evening (4pm - 8pm) (Flexible Full Day)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM; Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Evening (4pm - 8pm)",
    image: "/doc-photos/dr-insiya-bohra.jpg",
    expertise: [
      "General Homoeopathic Practice & Case-Taking",
      "Individualised Constitutional Prescribing",
      "Repertorisation & Materia Medica Analysis",
      "Chronic & Acute OPD Management",
      "Patient Counselling & Health Education",
      "Teleconsultation & Follow-Up Care",
      "Clinical Assessment & Referral Recognition",
    ],
    practiceCity: "Amravati",
    practiceState: "Maharashtra",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Amravati",
      "Dhamangaon Railway",
      "Gondia",
      "Nagpur",
      "Pune",
      "Mumbai",
      "Surat",
      "All India (Online Video)",
    ],
    languages: ["English", "Hindi", "Marathi", "Urdu", "Gujarati"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Amravati",
    state: "Maharashtra",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "69858 (Provisional / MCH Applied)",
    registration_authority: "Maharashtra University of Health Sciences (MUHS), Nashik",
    verification_status: "verified",
    verificationDate: "2026-12-07",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 5 — Dr. Namrata Butani (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-namrata-butani",
    name: "Dr. Namrata Butani",
    degree: "BHMS (University Gold Medalist, Sardar Patel University)",
    experience: "18+ Years Experience (Since 2007)",
    specialty: "Senior Homeopathic Consultant & University Gold Medalist",
    location: "Althan, Surat, Gujarat",
    bio: "Dr. Namrata Butani is a University Gold Medalist and Senior Homeopathic Consultant with over 18 years of clinical experience. She holds a Bachelor of Homoeopathic Medicine & Surgery (BHMS) degree from Sardar Patel University, Gujarat. Associated with Metro Homeopathy, Surat, she specializes in detailed patient case evaluation, individualized homeopathic consultations, and personalized care planning across hair and scalp health, skin concerns, allergies, respiratory health, digestive health, women's health, pediatrics, joint concerns, and chronic disorders.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM; Evening: 4:00 PM–8:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm)",
    image: "/doc-photos/dr-namrata-butani.jpg",
    expertise: [
      "Chronic Disorders & Constitutional Care",
      "Pediatrics & Child Health",
      "Dermatology, Hair & Scalp Health",
      "Allergic & Respiratory Conditions",
      "Gastroenterology & Digestive Health",
      "Women's Health & Hormonal Balance",
      "Joint & Musculoskeletal Concerns",
    ],
    practiceCity: "Surat",
    practiceState: "Gujarat",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Surat",
      "Ahmedabad",
      "Vadodara",
      "Rajkot",
      "Mumbai",
      "Pune",
      "All India (Online Video)",
      "International Online",
    ],
    languages: ["English", "Hindi", "Gujarati"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Surat)"],
    city: "Surat",
    state: "Gujarat",
    clinic_address: "Metro Homeopathy, Magnuss Shopping Center, Near Atlanta Shopping Mall, Bhimrad Canal Road, Althan, Surat, Gujarat",
    locality: "Althan",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "G-9577",
    registration_authority: "The Council of Homoeopathic System of Medicine, Gujarat State",
    verification_status: "verified",
    verificationDate: "2026-12-07",
    consultation_type: "In-Clinic (Surat) & Online Video / Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 6 — Dr. Mahendra Kumar Singh (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-mahendra-kumar-singh",
    name: "Dr. Mahendra Kumar Singh",
    degree: "BHMS (Govt. L.B.S. Homoeopathic Medical College, Prayagraj), B.Sc.",
    experience: "25+ Years Experience (Since 2002)",
    specialty: "Senior Homoeopathic Physician & Diet and Nutrition Consultant",
    location: "Raiganj, Ayodhya, Uttar Pradesh",
    bio: "Dr. Mahendra Kumar Singh is a Senior Homoeopathic Physician and Diet and Nutrition Consultant with 25 years of clinical experience since 2002. He holds a BHMS degree from Govt. L.B.S. Homoeopathic Medical College and Hospital, Prayagraj, and a B.Sc. from Dr. R.M.L. University, Faizabad. Practicing at Janta Homoeo Hall in Ayodhya and online across India, he offers individualized homeopathic consultations alongside practical diet and nutrition guidance across chronic disorders, pediatrics, dermatology, respiratory conditions, gastroenterology, women's health, and general practice.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Early Morning (6am - 9am) (Flexible Full Day)",
    submitted_availability_hours: "Early Morning: 6:00 AM–9:00 AM (Full Day Availability)",
    selected_consultation_period: "Early Morning (6am - 9am)",
    image: "/doc-photos/dr-mahendra-kumar-singh.jpg",
    expertise: [
      "Chronic Disorders & Constitutional Care",
      "Pediatrics & Pediatric Medical Counselling",
      "Dermatology & Chronic Skin Conditions",
      "Respiratory Conditions & Allergies",
      "Gastroenterology & Digestive Health",
      "Women's Health & Hormonal Support",
      "Homoeopathic Diet & Nutrition Counselling",
    ],
    practiceCity: "Ayodhya",
    practiceState: "Uttar Pradesh",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Ayodhya",
      "Faizabad",
      "Lucknow",
      "Prayagraj",
      "Varanasi",
      "Kanpur",
      "Delhi NCR",
      "All India (Online Video)",
    ],
    languages: ["Hindi", "English"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Ayodhya)"],
    city: "Ayodhya",
    state: "Uttar Pradesh",
    clinic_address: "Janta Homoeo Hall, 744/2, Near Raiganj Jain Mandir, Ayodhya, Uttar Pradesh",
    locality: "Raiganj",
    pin_code: "224123",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "H-25958",
    registration_authority: "Uttar Pradesh State Homoeopathic Registration",
    verification_status: "verified",
    verificationDate: "2026-12-10",
    consultation_type: "In-Clinic (Ayodhya) & Online Video / Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 7 — Dr. Preeti Verma (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-preeti-verma",
    name: "Dr. Preeti Verma",
    degree: "BHMS (NHMC, University of Delhi), Master's in Hospital Management (DPSRU)",
    experience: "8+ Years Clinical Experience",
    specialty: "Classical Homoeopathic Physician & Hospital Management Specialist",
    location: "Rohini Sector 17, New Delhi, Delhi",
    bio: "Dr. Preeti Verma is a dedicated Classical Homoeopathic Physician with over 8 years of experience in patient-centered holistic care. She completed her BHMS from Nehru Homoeopathic Medical College & Hospital (University of Delhi) and earned her Master's in Hospital Management (MHM) from DPSRU. Founder of Saatvik Homoeopathic Clinic in Rohini, New Delhi (online consultations since 2019; clinic since 2022) and former Medical Officer at Pristyn Care, she provides constitutional homeopathic treatment across PCOD, thyroid disorders, IBS, migraine, vitiligo, psoriasis, hypertension, adenoids, fibroids, hair fall, arthritis, and respiratory health.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm), Night (8pm - 11pm) (Full Day)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM; Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Afternoon (12pm - 4pm), Evening (4pm - 8pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-preeti-verma.jpg",
    expertise: [
      "Classical Constitutional Prescribing (Body, Mind & Soul)",
      "Women's Health (PCOD, Fibroids, Leukorrhoea)",
      "Dermatology & Hair Health (Vitiligo, Psoriasis, Dermatitis, Hair Fall)",
      "Respiratory Care (Asthma, Adenoids, Chronic Tonsillitis)",
      "Gastroenterology & Thyroid Support (IBS, Hypothyroidism)",
      "Migraine, Insomnia, Arthritis & Hypertension Support",
      "Pediatrics & General Homoeopathic Practice",
    ],
    practiceCity: "New Delhi",
    practiceState: "Delhi",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "New Delhi",
      "Rohini",
      "Gurugram",
      "Noida",
      "Ghaziabad",
      "Faridabad",
      "Mumbai",
      "All India (Online Video)",
    ],
    languages: ["English", "Hindi"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Rohini, New Delhi)"],
    city: "New Delhi",
    state: "Delhi",
    clinic_address: "Saatvik Homoeopathic Clinic, Rohini Sector 17, New Delhi, Delhi",
    locality: "Rohini Sector 17",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "BHSD/5449",
    registration_authority: "Board of Homoeopathic System of Medicine, Delhi",
    verification_status: "verified",
    verificationDate: "2026-12-10",
    consultation_type: "In-Clinic (Rohini, New Delhi) & Online Video / Audio Consultation",
  },
];

/** Helper: find a doctor by slug */
export function getDoctorBySlug(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug.toLowerCase());
}

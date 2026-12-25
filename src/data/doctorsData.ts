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

  // ──────────────────────────────────────────────
  // DOCTOR 8 — Dr. Anuska Ghosh (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-anuska-ghosh",
    name: "Dr. Anuska Ghosh",
    degree: "BHMS (WBUHS), MBA – Healthcare & Hospital Administration (Pursuing, MAHE)",
    experience: "2+ Years Clinical Experience",
    specialty: "Homoeopathic Physician & Preventive Care Specialist",
    location: "Kolkata, West Bengal",
    bio: "Dr. Anuska Ghosh is a qualified BHMS practitioner registered with the West Bengal Council of Homoeopathy (Reg. No. 34602). Having earned her BHMS from Pratap Chandra Memorial Homoeopathic Hospital & College (WBUHS) and currently pursuing an MBA in Healthcare & Hospital Administration at Manipal Academy of Higher Education, she operates Ghosh Clinic in Kolkata alongside consulting roles at Riddhi Seva Kendra, Aloka Medicare Pvt. Ltd., and Accord Healthcare across chronic disorders, pediatrics, dermatology, respiratory care, gastroenterology, and women's health.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Afternoon (12pm - 4pm), Night (8pm - 11pm) | Morning (9am - 12pm)",
    submitted_availability_hours: "Afternoon: 12:00 PM–4:00 PM; Night: 8:00 PM–11:00 PM (Additional slots: Morning 9:00 AM–12:00 PM)",
    selected_consultation_period: "Afternoon (12pm - 4pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-anuska-ghosh.jpg",
    expertise: [
      "Chronic Disorders & Preventive Care",
      "Women's Health & Hormonal Balance",
      "Dermatology & Chronic Skin Conditions",
      "Pediatrics & Child Immunity",
      "Respiratory Conditions & Allergy Care",
      "Gastroenterology & Digestive Wellness",
      "Patient-Centred Clinical Assessment",
    ],
    practiceCity: "Kolkata",
    practiceState: "West Bengal",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Kolkata",
      "Howrah",
      "Salt Lake",
      "Siliguri",
      "Durgapur",
      "Delhi NCR",
      "Mumbai",
      "All India (Online Video)",
    ],
    languages: ["English", "Bengali", "Hindi"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Kolkata)"],
    city: "Kolkata",
    state: "West Bengal",
    clinic_address: "Ghosh Clinic, Kolkata, West Bengal",
    locality: "Kolkata",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "34602",
    registration_authority: "West Bengal Council of Homoeopathy",
    verification_status: "verified",
    verificationDate: "2026-12-17",
    consultation_type: "In-Clinic (Kolkata) & Online Video / Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 9 — Dr. Shabana GV (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-shabana-gv",
    name: "Dr. Shabana GV",
    degree: "BHMS (Father Muller HMC), Healthcare Management (LIBA), GCP E6 Certified",
    experience: "10+ Years Clinical Experience",
    specialty: "Senior Homeopathic Consultant & Preventive Care Specialist",
    location: "Bengaluru, Karnataka",
    bio: "Dr. Shabana GV is a dedicated Senior Homeopathic Consultant with 10+ years of clinical practice in Bengaluru, Karnataka (Reg. No. A15029). A BHMS graduate of Father Muller Homoeopathic Medical College and Hospital, Mangalore, with Healthcare Management training from Loyola Institute of Business Administration (Chennai) and certifications in Essential of Clinical Research and Good Clinical Practice (GCP E6), she brings structured patient assessment, diagnostic interpretation, and collaborative treatment planning to chronic and everyday family health conditions.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Morning (9am - 12pm), Evening (4pm - 8pm), Night (8pm - 11pm)",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM",
    selected_consultation_period: "Morning (9am - 12pm), Evening (4pm - 8pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-shabana-gv.jpg",
    expertise: [
      "General Homoeopathic Practice & Family Care",
      "Chronic & Complex Case Management",
      "Diagnostic Test Interpretation & Lab Review",
      "Preventive Healthcare & Lifestyle Guidance",
      "Written & Oral Individualized Care Plans",
      "Long-Term Follow-Up & Teleconsultation",
      "Evidence-Informed Clinical Documentation (GCP E6)",
    ],
    practiceCity: "Bengaluru",
    practiceState: "Karnataka",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Bengaluru",
      "Mysuru",
      "Mangaluru",
      "Hubballi",
      "Kochi",
      "Chennai",
      "Hyderabad",
      "All India (Online Video)",
    ],
    languages: ["English", "Malayalam", "Kannada"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Bengaluru)"],
    city: "Bengaluru",
    state: "Karnataka",
    clinic_address: "Bengaluru, Karnataka - 560013",
    locality: "Bengaluru",
    pin_code: "560013",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "A15029",
    registration_authority: "Karnataka State Homoeopathic Registration",
    verification_status: "verified",
    verificationDate: "2026-12-25",
    consultation_type: "In-Clinic (Bengaluru) & Online Video / Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 10 — Dr. Vishvajit Kumar (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-vishvajit-kumar",
    name: "Dr. Vishvajit Kumar",
    degree: "BHMS (Bachelor of Homoeopathic Medicine & Surgery)",
    experience: "4+ Years Clinical Experience",
    specialty: "Homoeopathic Physician (Dermatology & General Practice)",
    location: "Uttar Pradesh, India",
    bio: "Dr. Vishvajit Kumar is a dedicated Homoeopathic Physician (BHMS) with 4+ years of clinical experience and statutory registration in Uttar Pradesh (Reg. No. H040878). Committed to holistic patient care, clinical excellence, and preventive healthcare, he focuses on dermatology and general homoeopathic practice through attentive evening and night online video and audio consultations.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Evening (4pm - 8pm), Night (8pm - 11pm)",
    submitted_availability_hours: "Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM",
    selected_consultation_period: "Evening (4pm - 8pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-vishvajit-kumar.jpeg",
    expertise: [
      "Dermatology & Chronic Skin Conditions",
      "General Homoeopathic Practice & Family Care",
      "Holistic Constitutional Case Evaluation",
      "Preventive Healthcare & Lifestyle Guidance",
      "Evening & Night Online Teleconsultations",
    ],
    practiceCity: "Uttar Pradesh",
    practiceState: "Uttar Pradesh",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Lucknow",
      "Varanasi",
      "Kanpur",
      "Prayagraj",
      "Noida",
      "Delhi NCR",
      "Mumbai",
      "All India (Online Video)",
    ],
    languages: ["Hindi", "English"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Uttar Pradesh",
    state: "Uttar Pradesh",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "H040878",
    registration_authority: "Uttar Pradesh State Homoeopathic Registration",
    verification_status: "verified",
    verificationDate: "2026-12-25",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 11 — Dr. Dixitkumar Hirabhai Ninama (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-dixitkumar-ninama",
    name: "Dr. Dixitkumar Hirabhai Ninama",
    degree: "BHMS (Ahmedabad Homoeopathic Medical College, HNGU)",
    experience: "5+ Years Clinical Experience",
    specialty: "Homoeopathic Physician & Constitutional Care Specialist",
    location: "Patan, Gujarat",
    bio: "Dr. Dixitkumar Hirabhai Ninama is a qualified BHMS Homoeopathic Physician registered with the Council of Homoeopathic System of Medicine, Gujarat State (Reg. No. G-27537). Running Cure Homoeopathic Clinic at Patan, Gujarat since 2020 alongside two years of hospital experience at Patel Hospital, Mota Chiloda, he treats skin concerns, gastric disorders, urinary complaints, sexual health concerns, acute illnesses, pediatrics, respiratory conditions, women's health, and chronic diseases through detailed physical and mental symptom evaluation in Gujarati, Hindi, and English.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Morning (9am - 12pm), Afternoon (12pm - 4pm) | Evening & Night Online",
    submitted_availability_hours: "Morning: 9:00 AM–12:00 PM; Afternoon: 12:00 PM–4:00 PM (Additional: Evening 4:00 PM–8:00 PM & Night 8:00 PM–11:00 PM)",
    selected_consultation_period: "Morning (9am - 12pm), Afternoon (12pm - 4pm)",
    image: "/doc-photos/dr-dixitkumar-ninama.jpg",
    expertise: [
      "Dermatology & Chronic Skin Conditions",
      "Gastroenterology & Digestive Disorders",
      "General Acute Diseases & Family Practice",
      "Urinary & Sexual Health Concerns",
      "Pediatrics, Respiratory & Women's Health",
      "Chronic Complaints & Constitutional Case Taking",
    ],
    practiceCity: "Patan",
    practiceState: "Gujarat",
    physicalClinicAvailable: true,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Patan",
      "Mehsana",
      "Ahmedabad",
      "Gandhinagar",
      "Vadodara",
      "Surat",
      "Rajkot",
      "All India (Online Video)",
    ],
    languages: ["Gujarati", "Hindi", "English"],
    consultationModes: ["Video Consultation", "Audio Consultation", "In-Clinic (Patan, Gujarat)"],
    city: "Patan",
    state: "Gujarat",
    clinic_address: "Cure Homoeopathic Clinic, B-1 Rushikesh Complex, Doctor House, Patan, Gujarat - 384265",
    locality: "Doctor House, Patan",
    pin_code: "384265",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "G-27537",
    registration_authority: "Council of Homoeopathic System of Medicine, Gujarat State",
    verification_status: "verified",
    verificationDate: "2026-12-25",
    consultation_type: "In-Clinic (Patan, Gujarat) & Online Video / Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 12 — Dr. Bhagyashree (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-bhagyashree",
    name: "Dr. Bhagyashree",
    degree: "BHMS (H.K.E.S. Dr. Malakreddy HMC, Kalaburagi), MD (Homoeopathy – Pursuing)",
    experience: "2+ Years Experience",
    specialty: "Homoeopathic Physician & Repertorisation Specialist",
    location: "Kalaburagi, Karnataka",
    bio: "Dr. Bhagyashree is a registered Homoeopathic Physician (Reg. No. 16962, Karnataka Board of Homoeopathic System of Medicine) who completed her BHMS from H.K.E.S. Dr. Malakreddy Homoeopathic Medical College and Hospital, Kalaburagi (2024) and is currently pursuing her postgraduate MD (Homoeopathy). Dedicated to clinical observation, classical case taking, repertorisation, and patient-centred care, she supports patients across chronic disorders, pediatrics, dermatology, respiratory conditions, gastroenterology, women's health, and general practice.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Evening (4pm - 8pm), Night (8pm - 11pm) | Full-Day Flexibility (9am - 11pm)",
    submitted_availability_hours: "Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM (Additional: Morning 9:00 AM–12:00 PM & Afternoon 12:00 PM–4:00 PM)",
    selected_consultation_period: "Evening (4pm - 8pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-bhagyashree.jpeg",
    expertise: [
      "Classical Case Taking & Repertorisation",
      "Homoeopathic Materia Medica & Therapeutics",
      "Chronic Disorders & Long-Term Management",
      "Dermatology & Allergic Skin Conditions",
      "Women's Health & Pediatric Support",
      "Respiratory Conditions & Gastroenterology",
      "General Homoeopathic Practice & Clinical Research",
    ],
    practiceCity: "Kalaburagi",
    practiceState: "Karnataka",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Kalaburagi",
      "Bengaluru",
      "Mysuru",
      "Hubballi",
      "Bidar",
      "Belagavi",
      "Hyderabad",
      "All India (Online Video)",
    ],
    languages: ["English", "Hindi"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Kalaburagi",
    state: "Karnataka",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "16962",
    registration_authority: "Karnataka Board of Homoeopathic System of Medicine",
    verification_status: "verified",
    verificationDate: "2026-12-25",
    consultation_type: "Online Video & Audio Consultation",
  },

  // ──────────────────────────────────────────────
  // DOCTOR 13 — Dr. Shivani Jolad (Verified Specialist)
  // ──────────────────────────────────────────────
  {
    slug: "dr-shivani-jolad",
    name: "Dr. Shivani Jolad",
    degree: "BHMS (HKE Dr. Malakareddy HMC, Kalaburagi), MD (Homoeopathy – Pursuing)",
    experience: "2+ Years Experience",
    specialty: "Homoeopathic Physician & Materia Medica Specialist",
    location: "Kalaburagi, Karnataka",
    bio: "Dr. Shivani Jolad is a compassionate Homoeopathic Physician (Reg. No. 16416, Karnataka Board of Homoeopathic System of Medicine) who earned her BHMS from HKE Dr. Malakareddy Homoeopathic Medical College and Hospital, Kalaburagi and is currently pursuing her postgraduate MD in Homoeopathy (Materia Medica). With clinical internship experience across Basaweshwar Teaching and General Hospital (BTGH), HKE's Dr. Malakareddy Homoeopathic Medical College & Hospital, and Sparsha Hospital, plus community health camp volunteering and JeevaRaksha BCLS certification, she offers individualized holistic care across chronic disorders, pediatrics, dermatology, respiratory conditions, gastroenterology, women's health, and general practice in English, Kannada, Hindi, Telugu, and Marathi.",
    fee: "999",
    days: "Mon - Sun",
    timing: "Evening (4pm - 8pm), Night (8pm - 11pm) | Full-Day Flexibility (9am - 11pm)",
    submitted_availability_hours: "Evening: 4:00 PM–8:00 PM; Night: 8:00 PM–11:00 PM (Additional: Morning 9:00 AM–12:00 PM & Afternoon 12:00 PM–4:00 PM)",
    selected_consultation_period: "Evening (4pm - 8pm), Night (8pm - 11pm)",
    image: "/doc-photos/dr-shivani-jolad.jpeg",
    expertise: [
      "Chronic Disorders & Long-Term Wellness",
      "Pediatrics & Child Health",
      "Dermatology & Chronic Skin Conditions",
      "Respiratory Conditions & Allergies",
      "Gastroenterology & Digestive Care",
      "Women's Health & Holistic Balance",
      "General Practice, Case Analysis & Remedy Selection",
    ],
    practiceCity: "Kalaburagi",
    practiceState: "Karnataka",
    physicalClinicAvailable: false,
    onlineConsultationAvailable: true,
    serviceCities: [
      "Kalaburagi",
      "Bengaluru",
      "Mysuru",
      "Hubballi",
      "Bidar",
      "Hyderabad",
      "Pune",
      "All India (Online Video)",
    ],
    languages: ["English", "Kannada", "Hindi", "Telugu", "Marathi"],
    consultationModes: ["Video Consultation", "Audio Consultation"],
    city: "Kalaburagi",
    state: "Karnataka",
    practitionerCategory: "homoeopathy",
    practitionerClassification: "Verified Specialist",
    schemaType: "Physician",
    registration_number: "16416",
    registration_authority: "Karnataka Board of Homoeopathic System of Medicine",
    verification_status: "verified",
    verificationDate: "2026-12-25",
    consultation_type: "Online Video & Audio Consultation",
  },
];

/** Helper: find a doctor by slug */
export function getDoctorBySlug(slug: string): Doctor | undefined {
  return doctors.find((d) => d.slug === slug.toLowerCase());
}

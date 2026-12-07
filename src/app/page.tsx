import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getDoctors } from "@/lib/doctors";
import { 
  Lock, 
  CreditCard, 
  Video, 
  FileText, 
  MessageCircle,
  MessageSquare, 
  Check, 
  Search, 
  Calendar, 
  Clock, 
  ChevronRight, 
  ChevronDown, 
  UserCheck, 
  FileHeart,
  Laptop,
  Stethoscope,
  ShieldCheck,
  AlertTriangle,
  Users,
  HeartHandshake,
  Sun,
  CloudRain,
  Snowflake,
  Sparkles,
  BookOpen,
  Award
} from "lucide-react";

export const metadata: Metadata = {
  title: "Online Homeopathy Consultation in India | Verified Doctors | VitaHomeo",
  description: "Connect with verified homeopathic doctors online across India. Book video consultations, receive digital prescriptions, and get personalized supportive care.",
  alternates: {
    canonical: "https://www.vitahomeo.com",
  },
};

export default async function Home() {
  const verifiedDoctors = await getDoctors();

  // Hero trust badges
  const heroTrustBadges = [
    { icon: <UserCheck className="w-5 h-5" />, text: "Verified Doctors" },
    { icon: <CreditCard className="w-5 h-5" />, text: "Secure Booking" },
    { icon: <FileText className="w-5 h-5" />, text: "Digital Prescriptions" },
    { icon: <Lock className="w-5 h-5" />, text: "Private Sessions" },
    { icon: <Clock className="w-5 h-5" />, text: "Flexible Hours" }
  ];

  // How It Works (Simplified 3 Steps)
  const howItWorksSteps = [
    { step: "01", title: "Find your doctor", desc: "Browse available homeopathic practitioners, check qualifications, language preference, and consulting fees.", icon: <Search className="w-5 h-5" /> },
    { step: "02", title: "Book a consultation", desc: "Pick a date and timing slot that matches your schedule, and fill in your details to secure the booking.", icon: <Calendar className="w-5 h-5" /> },
    { step: "03", title: "Consult online", desc: "Meet your practitioner over a secure video or audio call directly in your browser.", icon: <Video className="w-5 h-5" /> }
  ];

  // Why Patients Choose Us (6 Benefits)
  const whyPatientsChooseUs = [
    { 
      icon: <UserCheck className="w-6 h-6" />, 
      title: "Verified Homeopathic Doctors", 
      desc: "Every doctor is manually vetted, checking medical degrees, council registration validity, and clinical practice backgrounds." 
    },
    { 
      icon: <Lock className="w-6 h-6" />, 
      title: "Private & Secure Calls", 
      desc: "Video consultations are conducted over secure platforms, keeping your health discussions confidential." 
    },
    { 
      icon: <ScaleIcon className="w-6 h-6" />, 
      title: "Transparent Pricing", 
      desc: "Individual consultation fees are clearly shown on each profile page before you schedule. No hidden platform costs." 
    },
    { 
      icon: <FileHeart className="w-6 h-6" />, 
      title: "Digital Prescriptions", 
      desc: "Receive your constitutional homeopathy digital prescription detailing remedies and dosage immediately after your session." 
    },
    { 
      icon: <Laptop className="w-6 h-6" />, 
      title: "No App Installation", 
      desc: "Consult directly via any browser on your mobile phone, tablet, or desktop. No downloads or installations needed." 
    },
    { 
      icon: <MessageSquare className="w-6 h-6" />, 
      title: "Structured Follow-ups", 
      desc: "Homeopathy acts dynamically. Schedule continuous review calls to monitor your recovery and adjust remedies over time." 
    }
  ];

  // Conditions We Support (18 conditions, all linking to /treatment)
  const conditions = [
    { name: "Skin Care", desc: "Support for Eczema, Acne, and Dermatitis", link: "/treatment" },
    { name: "Hair Care", desc: "Dandruff, Hair Fall, and Alopecia Support", link: "/treatment" },
    { name: "Migraine", desc: "Management of Sinusitis and Chronic Headaches", link: "/treatment" },
    { name: "Allergies", desc: "Rhinitis, Dust, and Seasonal Allergies", link: "/treatment" },
    { name: "PCOS Support", desc: "Cycle Regulation and Endocrine Wellness", link: "/treatment" },
    { name: "Joint Stiffness", desc: "Arthritis, Rheumatism, and Mobility Support", link: "/treatment" },
    { name: "Respiratory Care", desc: "Bronchitis and Chest Congestion Support", link: "/treatment" },
    { name: "Digestive Wellness", desc: "Acidity, Indigestion, and IBS Support", link: "/treatment" },
    { name: "Thyroid Support", desc: "Gentle constitutional support for hormone balance and energy", link: "/treatment" },
    { name: "Piles Care", desc: "Supportive relief for painful bowel movements, swelling, and bleeding", link: "/treatment" },
    { name: "Psoriasis Support", desc: "Long-term skin support for dry patches, itching, and scaling", link: "/treatment" },
    { name: "Vitiligo Care", desc: "Constitutional care for skin pigment spots and patch progression", link: "/treatment" },
    { name: "Asthma Support", desc: "Supportive management for wheezing, breathlessness, and airway sensitivity", link: "/treatment" },
    { name: "Sinusitis Relief", desc: "Care for nasal congestion, facial pain, and recurring head heaviness", link: "/treatment" },
    { name: "Stress & Anxiety", desc: "Natural calming support for mental fatigue and daily nervousness", link: "/treatment" },
    { name: "Sleep Problems", desc: "Gentle remedies to help calm restless thoughts and improve sleep patterns", link: "/treatment" },
    { name: "Child Health", desc: "Supportive care for recurrent coughs, poor appetite, and tummy aches", link: "/treatment" },
    { name: "Women's Health", desc: "Care for menstrual cramps, irregular cycles, and menopause symptoms", link: "/treatment" }
  ];

  // All 15 Curated FAQs (7 existing + 8 new, all 2-4 sentences in Grade 9 style)
  const faqs = [
    { 
      q: "How do I book a consultation?", 
      a: "Choose a doctor and submit your consultation request with your preferred date and time. Our team will contact you on WhatsApp to confirm the doctor's availability and appointment time. Once confirmed, we will share the payment details and consultation instructions." 
    },
    { 
      q: "Is my appointment confirmed immediately after submitting the form?", 
      a: "No. Submitting the form sends a consultation request. Your appointment is confirmed only after our team contacts you on WhatsApp and confirms the doctor's availability and appointment time." 
    },
    { 
      q: "Can I choose my preferred time?", 
      a: "Yes. You can provide your preferred date and time when submitting your consultation request. Our team will confirm the available appointment time with you." 
    },
    { 
      q: "How will I receive consultation details?", 
      a: "You will receive your consultation video call link and instructions directly from our team via WhatsApp once the appointment and payment are confirmed." 
    },
    { 
      q: "How do I pay?", 
      a: "After your appointment is confirmed, our team will share the available UPI payment details with you on WhatsApp." 
    },
    { 
      q: "Can I get a digital prescription?", 
      a: "Yes. Once the consultation concludes, your doctor generates an official digital prescription. This will be shared with you on WhatsApp so you can save or print it." 
    },
    { 
      q: "Are the homeopathic doctors on VitaHomeo verified?", 
      a: "Yes. Every practitioner undergoes rigorous, independent credential validation. We verify formal qualifications and statutory registrations across Classical Homoeopathy (such as BHMS, MD Homoeopathy with State Boards of Homoeopathy) and Electro-Homeopathy (such as B.E.M.S., M.B.E.H. with the Board of Electro Homoeopathic Medicine, Bihar) directly against statutory and council records before onboarding." 
    },
    { 
      q: "Is online homeopathy consultation effective?", 
      a: "Online consultations work well for detailed case history taking, symptom review, and constitutional remedy selection. Your doctor can observe visible skin or tongue signs through video and review uploaded lab reports. If your condition requires urgent hands-on physical examination, your doctor will advise an in-person visit." 
    },
    { 
      q: "How long does homeopathic treatment usually take?", 
      a: "The timeline depends on how long you have had the health problem. Acute issues like a mild seasonal cold may improve in a few days. Chronic concerns like long-standing skin rashes or joint stiffness usually need constitutional care over several weeks or months. Results differ from person to person." 
    },
    { 
      q: "Can I take homeopathy with allopathic medicines?", 
      a: "Yes, you can take homeopathic medicines safely alongside your prescribed conventional medicines. Keep a gap of 15 to 30 minutes between taking different medicines so their absorption is not affected. Always inform both your doctors about all treatments you are taking." 
    },
    { 
      q: "Is an online consultation valid for a prescription in India?", 
      // VERIFY BEFORE PUBLISH: Telemedicine Practice Guidelines issued under statutory health authorities in India.
      a: "Yes. Telemedicine practice guidelines issued by statutory authorities in India allow registered medical practitioners to conduct video consultations and issue valid digital prescriptions. Every prescription includes the doctor's name, degree, registration number, and clear dosage instructions." 
    },
    { 
      q: "How much does a consultation cost?", 
      a: "Consultation fees are set directly by each individual doctor and shown clearly on their profile page before you book. Most doctors on VitaHomeo charge 999 rupees for a comprehensive consultation. There are zero hidden booking charges or platform fees." 
    },
    { 
      q: "Are homeopathic medicines safe for children and pregnant women?", 
      a: "Homeopathic remedies are prepared in highly diluted natural potencies, making them very gentle. Many parents choose them for infants and toddlers under medical guidance. Pregnant or nursing mothers should always consult a qualified homeopathic doctor before taking any remedy." 
    },
    { 
      q: "What is AYUSH and is VitaHomeo connected to it?", 
      // VERIFY BEFORE PUBLISH: Ministry of AYUSH institutional scope and statutory council relations.
      a: "AYUSH is the government ministry in India that sets educational and regulatory standards for Ayurveda, Yoga, Unani, Siddha, and Homoeopathy. VitaHomeo is an independent digital platform that connects patients with qualified practitioners registered with recognized AYUSH and state medical councils." 
    },
    { 
      q: "What if I need emergency care?", 
      a: "VitaHomeo is intended for planned, non-emergency consultations and chronic care support. If you have sudden chest pain, breathing difficulty, deep wounds, high fever with confusion, or any critical emergency, go to the nearest hospital casualty immediately." 
    }
  ];

  // Comprehensive JSON-LD Schema including Organization, MedicalBusiness, WebSite, and FAQPage
  const jsonLdData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.vitahomeo.com/#organization",
        "name": "VitaHomeo",
        "alternateName": "VitaHomeo Telemedicine",
        "url": "https://www.vitahomeo.com",
        "logo": "https://www.vitahomeo.com/logo-vitahomeo.png",
        "telephone": "+91-77659-91145",
        "email": "vitahomeo15@gmail.com",
        "sameAs": [
          "https://x.com/VitaHomeo",
          "https://www.instagram.com/vitahomeo.heal",
          "https://www.linkedin.com/company/124603936",
          "https://www.facebook.com/profile.php?id=61590313869958"
        ]
      },
      {
        "@type": "MedicalBusiness",
        "@id": "https://www.vitahomeo.com/#medicalbusiness",
        "name": "VitaHomeo Online Homeopathy",
        "url": "https://www.vitahomeo.com",
        "logo": "https://www.vitahomeo.com/logo-vitahomeo.png",
        "telephone": "+91-77659-91145",
        "medicalSpecialty": "Homeopathic Medicine",
        "priceRange": "₹999",
        "description": "Online telemedicine platform connecting patients across India with state council verified homeopathic and electro-homeopathic doctors for constitutional care and digital prescriptions.",
        "areaServed": "India",
        "availableService": {
          "@type": "MedicalTherapy",
          "name": "Online Homeopathy Consultation",
          "description": "Video consultation and constitutional homeopathy digital prescriptions."
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.vitahomeo.com/#website",
        "url": "https://www.vitahomeo.com",
        "name": "VitaHomeo",
        "publisher": {
          "@id": "https://www.vitahomeo.com/#organization"
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/#faq",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-custom relative">
      
      {/* ============ SEO: JSON-LD Structured Data Schema ============ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLdData)
        }}
      />

      <Navbar />

      <main className="flex-1">
        
        {/* ============ 1. HERO SECTION ============ */}
        <section className="relative min-h-[600px] py-24 md:py-32 flex items-center justify-center overflow-hidden bg-white dark:bg-[#0a120a] transition-colors duration-500">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
            
            {/* Left Column: CTA & Badges */}
            <div className="lg:col-span-7 text-left">
              <span className="text-xs font-bold text-brand bg-brand-light/30 dark:bg-brand-light/10 px-4 py-2 rounded-full mb-6 inline-block uppercase tracking-wider">
                A Growing Network of Verified Homeopathic Doctors
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-ink dark:text-white mb-4 font-display">
                Online Homeopathy Consultations With Verified Doctors
              </h1>
              {/* Optional Hindi Subtitle for Warmth & Local Connection */}
              <p className="text-xs md:text-sm text-brand-dark dark:text-brand font-semibold mb-5">
                घर बैठे भारत के सत्यापित होम्योपैथिक डॉक्टरों से परामर्श लें।
              </p>
              <p className="text-sm md:text-base leading-relaxed text-body-text dark:text-[#aebba8] mb-10 font-medium">
                Connect with verified homeopathic practitioners for personalized, constitutional care. Book secure video consultations, share reports, and receive digital prescriptions, all from the comfort of your home.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href={`https://wa.me/917765991145?text=${encodeURIComponent("Hi VitaHomeo! I'd like to book a consultation with one of your homeopathic doctors. Could you please help me?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-brand hover:bg-brand-hover text-white font-semibold text-sm rounded-button text-center shadow-button-premium hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book via WhatsApp
                </a>
                <Link href="/join"
                  className="px-8 py-4 bg-white border border-brand text-brand-dark dark:text-white dark:border-white/30 hover:bg-bg-soft font-semibold text-sm rounded-button text-center shadow-button-premium hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                  <Stethoscope className="w-4.5 h-4.5" />
                  Join as a Doctor
                </Link>
              </div>

              {/* Trust badges row */}
              <div className="border-t border-[#e6ece6] dark:border-[#1d2a1a] pt-8 grid grid-cols-2 sm:grid-cols-5 gap-4">
                {heroTrustBadges.map((badge, idx) => (
                  <div key={idx} className="flex flex-col gap-2 items-start">
                    <span className="p-2 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand shadow-sm border border-line-custom/30">{badge.icon}</span>
                    <span className="text-[10px] font-semibold text-ink dark:text-white leading-tight uppercase tracking-wider">{badge.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Hero Banner Image */}
            <div className="lg:col-span-5 flex items-center justify-center w-full">
              <div className="w-full max-w-[640px]">
                <Image 
                  src="/hero-main.jpg" 
                  alt="VitaHomeo online homeopathic doctor conducting video consultation in India"
                  width={557}
                  height={369}
                  className="w-full h-auto rounded-image shadow-floating-premium object-cover"
                  priority={true}
                />
              </div>
            </div>

          </div>
        </section>

        {/* ============ 2. HOW VITAHOMEO WORKS ============ */}
        <section className="py-28 bg-white dark:bg-[#0a120a] transition-colors border-t border-line-custom dark:border-[#1d2a1a]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">How It Works</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Simple 3-Step Process</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 relative">
              {howItWorksSteps.map((step, idx) => (
                <div key={idx} className="relative bg-white dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] p-8 rounded-card flex flex-col items-center text-center shadow-card-premium hover:border-brand/35 hover:shadow-floating-premium transition-all duration-300">
                  <div className="absolute top-4 left-4 text-xs font-bold text-brand/40 dark:text-brand/30 font-display">
                    {step.step}
                  </div>
                  <div className="w-12 h-12 rounded-full bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 mt-2 border border-line-custom/30 dark:border-brand/10">
                    {step.icon}
                  </div>
                  <h3 className="text-base font-bold text-ink dark:text-white mb-3 font-display">{step.title}</h3>
                  <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 3. NEW: WHAT IS HOMEOPATHY? ============ */}
        <section className="py-24 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Natural Healing Science</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">What is Homeopathy?</h2>
            </div>

            <div className="bg-white dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 md:p-10 shadow-card-premium">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand shrink-0 flex items-center justify-center border border-line-custom/30">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink dark:text-white font-display mb-1">
                    Understanding Constitutional Care
                  </h3>
                  <p className="text-xs text-muted-text">Simple, clear facts about homeopathic practice</p>
                </div>
              </div>
              
              <div className="text-xs md:text-sm text-body-text dark:text-[#aebba8] leading-relaxed space-y-4 font-medium">
                <p>
                  Homeopathy is a system of medicine that started in Germany over two hundred years ago. It rests on a simple idea called treating like with like. A substance that causes certain signs in a healthy person can help someone with similar signs. Practitioners prepare these remedies in very small, gentle amounts.
                </p>
                <p>
                  Homeopathic doctors do not just look at one problem in isolation. During your visit, the doctor asks about your complaints, your daily routine, your sleep, and your stress levels. They choose remedies made from plant or mineral sources that match your whole health pattern. Doctors call this constitutional care.
                </p>
                <p>
                  The medicines come as sweet sugar pills or liquid drops. Homeopathy works to support your body&apos;s natural balance. Results can differ from person to person.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-muted-text">Want to learn which health areas are supported?</span>
                <Link href="/treatment" className="text-xs font-bold text-brand hover:text-brand-hover inline-flex items-center gap-1">
                  Browse Treatment Areas <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 4. NEW: HOMEOPATHY AND AYUSH ============ */}
        {/* // VERIFY BEFORE PUBLISH: AYUSH regulation and the National Commission for Homoeopathy (NCH) Act 2020 which replaced the Central Council of Homoeopathy (CCH). */}
        <section className="py-24 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Official Medical Recognition</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Homeopathy and AYUSH</h2>
            </div>

            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 md:p-10 shadow-card-premium">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand shrink-0 flex items-center justify-center border border-line-custom/30">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink dark:text-white font-display mb-1">
                    Regulatory Framework in India
                  </h3>
                  <p className="text-xs text-muted-text">How the Indian Government oversees homeopathic practice</p>
                </div>
              </div>

              <div className="text-xs md:text-sm text-body-text dark:text-[#aebba8] leading-relaxed space-y-4 font-medium">
                <p>
                  In India, the government created the Ministry of AYUSH to oversee traditional and alternative systems of medicine. The name AYUSH stands for Ayurveda, Yoga and Naturopathy, Unani, Siddha, and Homoeopathy. The letter H in AYUSH represents Homoeopathy.
                </p>
                <p>
                  Homeopathy has formal recognition as an official medical system in India. For many years, the Central Council of Homoeopathy (CCH) regulated colleges and practitioner standards. In 2020, the Indian Parliament passed a law to set up the National Commission for Homoeopathy (NCH). Today, the NCH oversees homeopathic medical education, accreditation, and doctor registration across the country.
                </p>
                <p>
                  To practice legally in India, a homeopathic doctor must finish a recognized university degree such as BHMS. They must also register with a State Homoeopathic Board or the national council. VitaHomeo checks these official council records before onboarding any doctor.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-muted-text">Learn how we vet every practitioner license</span>
                <Link href="/about" className="text-xs font-bold text-brand hover:text-brand-hover inline-flex items-center gap-1">
                  About Our Standards <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 5. WHY PATIENTS CHOOSE VITAHOMEO ============ */}
        <section className="py-28 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Our Benefits</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Why Patients Choose VitaHomeo</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-4 font-medium leading-relaxed max-w-xl mx-auto">
                We bridge the gap in homeopathic care, offering a safe, digital space to consult with verified doctors from anywhere.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {whyPatientsChooseUs.map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 hover:border-brand/40 hover:shadow-floating-premium transition-all duration-300 shadow-card-premium group">
                  <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand group-hover:text-brand-dark flex items-center justify-center mb-6 border border-line-custom/30 dark:border-brand/10 transition-colors">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-bold text-ink dark:text-white mb-3 font-display">{item.title}</h3>
                  <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 6. NEW: CLASSICAL VS ELECTRO-HOMEOPATHY ============ */}
        {/* // VERIFY BEFORE PUBLISH: Legal status of Electro-Homeopathy varies by state in India, recognized under specific state boards like Bihar Board of Electro Homoeopathic Medicine. */}
        <section className="py-24 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">System Comparison</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Classical vs Electro-Homeopathy</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Patients often ask about the difference between Classical Homoeopathy and Electro-Homeopathy. Both systems use natural remedies, but their roots and methods differ.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Column 1: Classical Homoeopathy */}
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-brand bg-brand-light/40 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                    Founded by Dr. Samuel Hahnemann
                  </span>
                  <h3 className="text-lg font-bold text-ink dark:text-white font-display mb-3">
                    Classical Homoeopathy
                  </h3>
                  <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium mb-4">
                    Classical Homoeopathy follows the principles of Dr. Samuel Hahnemann. Doctors select a single remedy based on your complete physical, mental, and emotional signs. Practitioners hold recognized degrees like BHMS or MD (Homoeopathy) under the National Commission for Homoeopathy.
                  </p>
                </div>
                <div className="pt-4 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 text-[11px] font-semibold text-brand-dark dark:text-brand">
                  Governed under National Commission for Homoeopathy (NCH)
                </div>
              </div>

              {/* Column 2: Electro-Homeopathy */}
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-brand bg-brand-light/40 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block mb-4">
                    Founded by Count Cesare Mattei
                  </span>
                  <h3 className="text-lg font-bold text-ink dark:text-white font-display mb-3">
                    Electro-Homeopathy
                  </h3>
                  <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium mb-4">
                    Electro-Homeopathy was developed in Italy by Count Cesare Mattei. It uses plant extracts combined together to support specific organs and bodily fluids. In India, practitioners register under dedicated state bodies, such as the Board of Electro Homoeopathic Medicine in Bihar.
                  </p>
                </div>
                <div className="pt-4 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 text-[11px] font-semibold text-brand-dark dark:text-brand">
                  Recognized under state boards like Bihar Board of Electro Homoeopathy
                </div>
              </div>
            </div>

            <p className="text-center text-xs text-muted-text mt-8 max-w-xl mx-auto">
              VitaHomeo clearly labels each doctor&apos;s background so you can make an informed choice for your health.
            </p>
          </div>
        </section>

        {/* ============ 7. STRICT VERIFICATION & SAFETY ============ */}
        <section className="py-28 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 transition-colors border-t border-line-custom dark:border-[#1d2a1a]">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            {/* Left Graphic */}
            <div className="md:col-span-5 flex justify-center w-full">
              <div className="w-full max-w-[480px]">
                <Image 
                  src="/vetting-vitals.jpg" 
                  alt="VitaHomeo clinical verification checking homeopathic doctor credentials and council registration"
                  width={1000}
                  height={667}
                  className="w-full h-auto rounded-image shadow-floating-premium object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Right Checklist */}
            <div className="md:col-span-7">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Quality Standards</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 mb-8 leading-tight font-display">Strict Verification & Safety</h2>
              
              <ul className="space-y-5 text-xs md:text-sm text-body-text dark:text-[#aebba8] font-semibold">
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span><strong>Credentials Verification:</strong> All practitioner applications pass manual council checks and degree validations.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span><strong>Confidentiality First:</strong> Consultations run in private, secure environments protecting patient data.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span><strong>Transparent Fees:</strong> Fees are set directly by doctors and shown upfront. Zero registration fees.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span><strong>Secure Transactions:</strong> UPI payment details are shared securely via WhatsApp for easy transfer.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                  <span><strong>Reliable Support:</strong> Responsive team addressing patient and tech inquiries quickly.</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* ============ 8. NEW: HOW TO CHECK IF YOUR DOCTOR IS REGISTERED ============ */}
        {/* // VERIFY BEFORE PUBLISH: State Homoeopathic Medical Council registration verification procedures and online portal availability. */}
        <section className="py-24 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Patient Empowerment</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">
                How to Check if Your Homeopathic Doctor Is Registered
              </h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Follow these five simple steps to verify any practitioner before starting treatment.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Step 1</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Recognized Degrees</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Look for clinical degrees like BHMS or MD (Homoeopathy) awarded by recognized universities.
                </p>
              </div>

              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Step 2</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Council Registration</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Every qualified doctor holds a license number from their State Homoeopathic Board or council.
                </p>
              </div>

              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Step 3</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Ask for Registration</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  A genuine doctor will openly print their registration number and board name on your prescription.
                </p>
              </div>

              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Step 4</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Search State Portal</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Most state councils maintain an online register where you can look up the doctor&apos;s active status.
                </p>
              </div>

              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Step 5</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">If You Are Unsure</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Do not take unverified remedies. Ask our support team to verify the doctor&apos;s details for you.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 9. NEW: MEET OUR DOCTORS ============ */}
        <section className="py-28 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Team</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Meet Our Doctors</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Consult verified homeopathic physicians with transparent degrees, council registrations, and clinical experience.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {verifiedDoctors.map((doc) => (
                <div key={doc.slug} className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium flex flex-col justify-between hover:border-brand/40 hover:shadow-floating-premium transition-all duration-300">
                  <div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border border-line-custom">
                        <Image 
                          src={doc.image} 
                          alt={`${doc.name} - ${doc.specialty}`}
                          fill
                          sizes="64px"
                          className="object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-brand bg-brand-light/30 dark:bg-brand/20 px-2 py-0.5 rounded-full uppercase tracking-wider inline-block mb-1">
                          {doc.practitionerClassification || "Verified Practitioner"}
                        </span>
                        <h3 className="text-base font-bold text-ink dark:text-white font-display leading-snug">
                          {doc.name}
                        </h3>
                        <p className="text-[11px] text-muted-text font-medium">{doc.degree}</p>
                      </div>
                    </div>

                    <div className="space-y-2 py-3 border-y border-line-custom/40 dark:border-[#1d2a1a]/40 text-xs text-body-text dark:text-[#aebba8]">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-text">Registration:</span>
                        <span className="font-semibold text-ink dark:text-white text-right">
                          {doc.registration_number ? `Reg. No. ${doc.registration_number}` : (doc.registration_authority ? "State Board Verified" : "[ADD REAL REGISTRATION NUMBER]")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-text">Experience:</span>
                        <span className="font-semibold text-ink dark:text-white">{doc.experience || "[ADD REAL EXPERIENCE]"}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-text">Languages:</span>
                        <span className="font-semibold text-ink dark:text-white">{doc.languages?.join(", ") || "Hindi, English"}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-text">Consultation Fee:</span>
                        <span className="font-bold text-brand text-sm">₹{doc.fee || "999"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <Link 
                      href={`/doctors/${doc.slug}`}
                      className="flex-1 py-2.5 text-center text-xs font-semibold border border-line-custom dark:border-[#1d2a1a] rounded-button text-ink dark:text-white hover:border-brand hover:text-brand transition-colors"
                    >
                      View Profile
                    </Link>
                    <a
                      href={`https://wa.me/917765991145?text=${encodeURIComponent(`Hi VitaHomeo! I would like to book a consultation with ${doc.name}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 text-center text-xs font-semibold bg-brand hover:bg-brand-hover text-white rounded-button shadow-sm transition-all"
                    >
                      Book Visit
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Link 
                href="/doctors"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white border border-brand text-brand-dark dark:text-white dark:border-white/30 hover:bg-bg-soft font-semibold text-xs md:text-sm rounded-button shadow-button-premium transition-all"
              >
                Browse Full Doctors Directory <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ============ 10. CONDITIONS WE SUPPORT (18 CONDITIONS) ============ */}
        <section className="py-28 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Clinical Care</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Conditions We Support</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-4 font-medium">
                Homeopathy focuses on the whole person. We offer constitutional guidance and supportive care across multiple health areas.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {conditions.map((item, idx) => (
                <Link href={item.link} key={idx} className="block group p-6 border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card hover:border-brand/40 hover:shadow-floating-premium transition-all duration-300 bg-white dark:bg-[#141e14] shadow-card-premium">
                  <h3 className="text-sm font-bold text-ink dark:text-white group-hover:text-brand transition-colors mb-1.5 font-display">{item.name}</h3>
                  <p className="text-[10px] text-muted-text dark:text-[#aebba8]/75 leading-normal">{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 11. NEW: CARE FOR EVERY AGE ============ */}
        <section className="py-24 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Holistic Family Health</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Care for Every Age</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Personalized constitutional support tailored to every chapter of life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Children */}
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-3 font-display">Care for Children</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Sweet tasting pills make homeopathic remedies easy for children to take without fuss. Parents often choose it for teething trouble, mild stomach upsets, and frequent school colds. It provides gentle constitutional support while young bodies grow.
                </p>
              </div>

              {/* Women */}
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <HeartHandshake className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-3 font-display">Care for Women</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Women experience hormonal transitions from teenage years through pregnancy and menopause. Homeopathic doctors offer personalized care for painful periods, mood shifts, and PCOS signs. Remedies work safely alongside your daily diet and lifestyle habits.
                </p>
              </div>

              {/* Senior Citizens */}
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-3 font-display">Care for Senior Citizens</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Older adults often manage stiff joints, slower digestion, and restless nights. Homeopathic remedies do not burden weak kidneys or livers and work gently alongside regular medicines. Doctors focus on improving mobility, daily comfort, and sleep quality.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 12. NEW: HEALTHCARE ALONGSIDE YOUR REGULAR TREATMENT ============ */}
        <section className="py-24 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Integrative Care</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">
                Healthcare Alongside Your Regular Treatment
              </h2>
            </div>

            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#E6ECE6] dark:border-[#1d2a1a] rounded-card p-8 md:p-10 shadow-card-premium">
              <div className="text-xs md:text-sm text-body-text dark:text-[#aebba8] leading-relaxed space-y-4 font-medium mb-8">
                <p>
                  Good health care means every part of your medical team works together. Homeopathy works safely as supportive care alongside your routine treatments. Always tell your allopathic doctor and your homeopathic practitioner about every medicine and supplement you take.
                </p>
                <p>
                  Never stop, pause, or reduce any medicine your doctor prescribed for diabetes, high blood pressure, heart disease, or other serious illness without asking them first. Homeopathy supports your overall comfort and natural vitality, but it never replaces vital prescription medicines. Open communication between your doctors helps keep you safe and gives you the best possible care.
                </p>
              </div>

              {/* Mandatory Prominent Emergency & Safety Callout Box */}
              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 rounded-xl p-5 flex items-start gap-4">
                <AlertTriangle className="w-5 h-5 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed font-semibold">
                  <span className="font-bold block mb-1">Important Patient Safety Notice:</span>
                  In an emergency, go to the nearest hospital right away. Do not stop any medicine your doctor has prescribed without asking them.
                  <span className="block mt-1 font-normal">
                    Read our full <Link href="/disclaimer" className="underline hover:text-amber-950 dark:hover:text-amber-100 font-semibold">Medical Disclaimer</Link> for details on teleconsultation limits.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 13. NEW: WHAT TO EXPECT IN YOUR FIRST CONSULTATION ============ */}
        <section className="py-24 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Consultation Journey</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">
                What to Expect in Your First Consultation
              </h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Here is a simple timeline of how your appointment runs from start to finish.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Phase 1: Before Call</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Keep Reports Ready</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Keep your old reports, blood test results, and the names of any medicines you take ready before the call.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Phase 2: During Visit</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Detailed Discussion</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Your doctor listens to your complaints, daily habits, sleep routine, and emotional health over a 20 to 30 minute video call.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Phase 3: After Call</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Digital Prescription</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Receive an official signed digital prescription with remedy names and exact dosages directly on WhatsApp.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-brand block mb-2 font-display">Phase 4: Ongoing Care</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Planned Follow-Ups</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed">
                  Schedule a follow-up review after two to four weeks so your doctor can track your progress and adjust remedies.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 14. WHY PATIENTS CHOOSE ONLINE CONSULTATIONS ============ */}
        <section className="py-28 bg-white dark:bg-[#0a120a] transition-colors border-t border-line-custom dark:border-[#1d2a1a]">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Convenience</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Why Patients Choose Online Consultations</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1c271c] p-8 rounded-card shadow-card-premium">
                <span className="text-brand font-bold text-lg block mb-4 font-display">Zero Travel Stress</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Consult with specialists directly from home. Save time and money spent traveling to physical clinics or waiting in crowded rooms.
                </p>
              </div>
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1c271c] p-8 rounded-card shadow-card-premium">
                <span className="text-brand font-bold text-lg block mb-4 font-display">Pan-India Availability</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Whether you live in a metro city or a remote town, receive high-quality homeopathic advice as long as you have an internet connection.
                </p>
              </div>
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1c271c] p-8 rounded-card shadow-card-premium">
                <span className="text-brand font-bold text-lg block mb-4 font-display">Digital Prescriptions</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Receive signed digital prescriptions directly via WhatsApp. Keep your prescription files saved for printing or viewing at any time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 15. NEW: COMMON MYTHS AND FACTS ============ */}
        <section className="py-24 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Honest Clarifications</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Common Myths and Facts</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Let us clear up some frequent misunderstandings about homeopathic medicine.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Homeopathy is only sweet sugar pills with no real medicine.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Sugar globules carry carefully measured dilutions of natural plant, mineral, or herbal extracts prepared under national pharmacopoeia standards.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Homeopathic remedies work like magic and resolve illness overnight.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Homeopathy provides supportive constitutional care. It works steadily over weeks or months, and individual responses vary from person to person.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">You must avoid onion, garlic, and coffee completely.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Most modern doctors simply suggest leaving a 15 to 20 minute gap before and after taking your medicine so strong flavours do not affect absorption.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Homeopathic remedies contain hidden steroids.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Genuine remedies manufactured by licensed pharmacies contain zero steroids. VitaHomeo only onboards doctors who prescribe registered remedies.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">You must stop all regular medicines when starting homeopathy.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Never stop conventional treatments on your own. Homeopathy can be used safely alongside regular medicines with proper guidance from both doctors.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-6 shadow-card-premium">
                <span className="text-xs font-bold text-rose-600 dark:text-rose-400 block mb-1">Myth:</span>
                <h3 className="text-sm font-bold text-ink dark:text-white mb-2 font-display">Homeopathy has no government recognition in India.</h3>
                <span className="text-xs font-bold text-brand block mb-1">Fact:</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Homeopathy is an officially recognized medical system in India regulated under the Ministry of AYUSH and the National Commission for Homoeopathy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ============ 16. NEW: SEASONAL HEALTH TIPS ============ */}
        <section className="py-24 bg-white dark:bg-[#0a120a] border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Everyday Wellness</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">Seasonal Health Tips</h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] mt-3 font-medium">
                Simple everyday habits to keep your family comfortable across changing Indian seasons.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Monsoon */}
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <CloudRain className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-2 font-display">Monsoon Care</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Damp weather and puddles increase the risk of skin infections and stomach bugs. Drink boiled water, keep your feet dry, and consult a doctor if you notice persistent loose stools or chest congestion.
                </p>
              </div>

              {/* Winter */}
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <Snowflake className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-2 font-display">Winter Care</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Cold air often aggravates joint stiffness, asthma, and dry skin patches. Stay warmly dressed, apply plain coconut oil to dry skin, and drink warm fluids to soothe your throat.
                </p>
              </div>

              {/* Summer */}
              <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] rounded-card p-8 shadow-card-premium">
                <div className="w-12 h-12 rounded-xl bg-bg-soft dark:bg-[#101c0f] text-brand flex items-center justify-center mb-6 border border-line-custom/30">
                  <Sun className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-ink dark:text-white mb-2 font-display">Summer Care</h3>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Strong sun and heat bring dehydration, prickly heat rashes, and quick fatigue. Sip plenty of water throughout the day, wear light cotton clothes, and avoid heavy oily meals in the afternoon heat.
                </p>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link href="/treatment" className="text-xs font-bold text-brand hover:text-brand-hover inline-flex items-center gap-1">
                Explore All Supported Treatment Categories <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* ============ 17. NEW: FOR DOCTORS: WHY JOIN VITAHOMEO (EXPANDED) ============ */}
        <section className="py-28 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a] transition-colors">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Network</span>
            <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 mb-4 font-display">For Doctors: Why Join VitaHomeo</h2>
            <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] leading-relaxed max-w-2xl mx-auto mb-12 font-medium">
              Join our growing network of verified homeopathic practitioners. Manage your consulting hours, consult patients nationwide, and build your digital practice with complete professional freedom.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12 text-left">
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">How Verification Works</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Submit your BHMS or MD certificate and state council registration. Our credential team verifies your records directly within 48 hours.
                </p>
              </div>
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">How Patients Reach You</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Patients across India discover your verified profile and request appointments. You receive consultation requests directly via WhatsApp.
                </p>
              </div>
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">How Scheduling Works</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  You decide your consultation slots. Choose morning, afternoon, or evening timings that fit your clinic schedule.
                </p>
              </div>
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">How Prescriptions Are Sent</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Issue standardized, signed digital prescriptions with dosage and instructions, delivered instantly to your patient via WhatsApp.
                </p>
              </div>
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">Zero Registration Fee</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Joining VitaHomeo is 100% free for doctors. There are no onboarding costs, monthly membership fees, or setup charges.
                </p>
              </div>
              <div className="bg-white dark:bg-[#141e14] border border-[#e6ece6] dark:border-[#1d2a1a] p-6 rounded-card shadow-card-premium">
                <span className="text-sm font-bold text-brand block mb-2 font-display">Dedicated Support Hours</span>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                  Our doctor support desk is available Monday through Sunday from 9 AM to 9 PM IST for tech help and patient coordination.
                </p>
              </div>
            </div>

            <Link href="/join"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-brand hover:bg-brand-hover text-white font-semibold text-sm rounded-button shadow-button-premium hover:scale-[1.02] transition-all">
              <Stethoscope className="w-4 h-4" />
              Join as a Doctor
            </Link>
          </div>
        </section>



        {/* ============ 19. FREQUENTLY ASKED QUESTIONS (15 QUESTIONS) ============ */}
        <section className="py-28 bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border-t border-line-custom dark:border-[#1d2a1a]">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Inquiries & Answers</span>
              <h2 className="text-3xl md:text-4xl font-bold text-ink dark:text-white mt-2 font-display">
                Frequently Asked Questions
              </h2>
              {/* Optional Hindi Heading for Clarity */}
              <p className="text-xs md:text-sm text-brand-dark dark:text-brand font-semibold mt-2">
                अक्सर पूछे जाने वाले सवाल
              </p>
            </div>

            <div className="flex flex-col gap-5 max-w-3xl mx-auto">
              {faqs.map((faq, idx) => (
                <details 
                  key={idx}
                  className="group bg-white dark:bg-[#101710] border border-[#e6ece6] dark:border-[#1c271c] rounded-card p-6 [&_summary::-webkit-details-marker]:hidden hover:border-brand/35 hover:shadow-card-premium transition-all duration-300"
                >
                  <summary className="flex justify-between items-center font-bold text-sm md:text-base text-ink dark:text-white cursor-pointer select-none font-display">
                     <span>{faq.q}</span>
                     <span className="transition duration-300 group-open:-rotate-180 text-muted-text group-open:text-brand">
                       <ChevronDown className="w-5 h-5" />
                     </span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-[#e6ece6] dark:border-[#1c271c] text-xs md:text-sm text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ============ 20. FINAL CTA ============ */}
        <section className="py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand to-brand-dark dark:from-[#101710] dark:to-[#0a120a] z-0" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none z-0" />
          
          <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 font-display">
              Ready to consult a homeopathic doctor?
            </h2>
            <p className="text-white/80 mb-10 text-xs md:text-sm max-w-xl mx-auto font-medium">
              Book a secure video consultation with verified practitioners and receive personalized care from home.
            </p>

            <a
              href={`https://wa.me/917765991145?text=${encodeURIComponent("Hi VitaHomeo! I'd like to book a consultation with one of your homeopathic doctors. Could you please help me?")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-brand hover:bg-[#F5F8F5] font-semibold text-sm rounded-button shadow-button-premium hover:scale-[1.02] transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              Book via WhatsApp
            </a>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

// Custom simple icon component for Scale/Transparent Pricing
function ScaleIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
    </svg>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { RandomTreatmentDoctors } from "@/components/treatments/RandomTreatmentDoctors";
import {
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Stethoscope,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Flame,
  Sparkles,
  ExternalLink,
  HeartPulse,
  FileText
} from "lucide-react";

export function AcidityGerdTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for Acidity & GERD treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is Acidity & GERD treatment in homeopathy?",
      paragraphs: [
        "Acidity & GERD treatment in homeopathy looks at your meal habits and stress triggers instead of masking acid for one night. A doctor asks when chest burning strikes, whether sour burps wake you, and which foods bother you.",
        "Using those clues, gentle oral remedies are chosen to calm stomach discomfort over time. Care works best alongside earlier dinners, small meals, and raised sleeping posture."
      ]
    },
    {
      q: "What is the difference between simple acidity and GERD?",
      paragraphs: [
        "Occasional heartburn or sour gas after a heavy spicy wedding dinner happens to almost everyone once in a while. Simple antacids or warm water settle it fast.",
        "GERD (Gastroesophageal Reflux Disease) means stomach acid backs up into your food pipe at least twice a week, bothering throat, chest, or sleep steadily."
      ]
    },
    {
      q: "Can acid reflux cause a dry cough, sore throat, or asthma-like wheeze?",
      paragraphs: [
        "Yes, doctors call that silent reflux. Tiny drops of acid mist can reach the back of the throat overnight without strong chest burning.",
        "People often notice morning hoarseness, constant throat clearing, a lump feeling in the throat, or dry cough after meals."
      ]
    },
    {
      q: "Why does heartburn feel worse right after lying down at night?",
      paragraphs: [
        "When you stand upright, gravity holds food and digestive acid cleanly down at the bottom of the stomach. Lying flat removes gravity right away.",
        "If you ate dinner under two hours earlier, full stomach contents press easily through the valve upward into your chest."
      ]
    },
    {
      q: "Should I stop prescribed PPI tablets (like omeprazole or pantoprazole) immediately?",
      paragraphs: [
        "No, never stop long-term antacid or PPI pills overnight without speaking to your treating doctor. Quitting them suddenly often triggers sharp rebound acid burning.",
        "Share your complete medicine list during consultation so any step-down stays gradual, safe, and paired with meals."
      ]
    },
    {
      q: "How long does homeopathic care for acidity and GERD usually take?",
      paragraphs: [
        "Stomach lining irritation calms down step by step as habits change too. Many patients feel lighter burping and fewer burning episodes within 3 to 6 weeks.",
        "Long-standing GERD with night reflux or hiatal hernia support commonly benefits from 2 to 4 months of regular follow-ups."
      ]
    },
    {
      q: "Is chest pain from acid reflux ever dangerous to ignore?",
      paragraphs: [
        "Heartburn and heart attack pain sit behind the same breastbone area and feel dangerously similar at times. Never guess when severe chest pain strikes.",
        "If chest pressure spreads to your jaw, arm, or back, or brings sweating or shortness of breath, go to an emergency room immediately."
      ]
    },
    {
      q: "Which everyday drinks and Indian snacks trigger reflux most often?",
      paragraphs: [
        "Empty-stomach milk tea, black coffee, citrus juices, fizzy colas, fried samosas, heavy garlic chutneys, and late midnight biryani are classic reflux sparks.",
        "Switching empty-stomach tea for oats, soaked almonds, or plain water right after waking helps calm stomach acid fast."
      ]
    },
    {
      q: "Does sleeping on the left side really reduce night reflux?",
      paragraphs: [
        "Yes, your stomach naturally curves toward the left side of the abdomen. Lying on your left side keeps acid settled below the food-pipe opening.",
        "Lying flat on your right side lets liquid pool right against the valve, making midnight sour burps far more likely."
      ]
    },
    {
      q: "When does GERD need an urgent endoscopy or hospital check?",
      paragraphs: [
        "See a gastroenterologist soon if food feels stuck when swallowing, swallowing hurts, or vomiting persists. Also get checked right away for black stools or blood.",
        "Unexplained weight loss or stubborn acidity starting after age 50 always calls for an in-person medical exam."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/acidity-gerd#webpage",
        "url": "https://www.vitahomeo.com/treatments/acidity-gerd",
        "name": "Acidity & GERD Treatment in Homeopathy: Heartburn, Triggers and Daily Care",
        "description": "Looking for Acidity & GERD treatment in homeopathy? Learn about chest burn, acid reflux triggers, posture habits, and consult verified doctors at VitaHomeo.",
        "inLanguage": "en-IN",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.vitahomeo.com/#website",
          "url": "https://www.vitahomeo.com",
          "name": "VitaHomeo"
        },
        "about": [
          {
            "@type": "MedicalCondition",
            "name": "Acid Reflux & Gastroesophageal Reflux Disease (GERD)",
            "alternateName": ["Acidity", "Heartburn", "GERD", "Acid Reflux"],
            "code": {
              "@type": "MedicalCode",
              "code": "K21.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Early Dinners, Mild Alkaline Meals & Elevated Left-Side Sleep"
              }
            ]
          }
        ],
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Arun Kumar",
          "medicalSpecialty": "Homeopathic Medicine & Digestive Wellness",
          "hasCredential": [
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "degree",
              "name": "BEMS, MBEH"
            }
          ]
        },
        "dateModified": "2026-12-12",
        "lastReviewed": "2026-12-12"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/treatments/acidity-gerd#faq",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.paragraphs.join(" ")
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.vitahomeo.com/treatments/acidity-gerd#breadcrumbs",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.vitahomeo.com"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Treatments",
            "item": "https://www.vitahomeo.com/treatment"
          },
          {
            "@type": "ListItem",
            "position": 3,
            "name": "Acidity & GERD Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/acidity-gerd"
          }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-custom relative transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
      />

      <Navbar />

      <main className="flex-1 w-full pb-28 pt-28 space-y-20">

        {/* ================= BREADCRUMB & MEDICAL REVIEW BADGE ================= */}
        <div className="max-w-6xl mx-auto px-6 text-sm text-muted-text dark:text-[#8ba389] font-medium flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-brand transition-colors">Home</Link>
            <span>/</span>
            <Link href="/treatment" className="hover:text-brand transition-colors">Treatments</Link>
            <span>/</span>
            <span className="text-ink dark:text-white font-bold">Acidity &amp; GERD Treatment in Homeopathy</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-body-text dark:text-[#aebba8] bg-white dark:bg-[#141e14] px-3.5 py-1.5 rounded-full border border-line-custom dark:border-[#1d2a1a] shadow-xs">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
            <span>Medically Reviewed by <Link href="/doctors/dr-arun-kumar" className="font-bold text-ink dark:text-white hover:text-brand underline decoration-brand/30">Dr. Arun Kumar</Link></span>
          </div>
        </div>

        {/* ================= SECTION 1: HERO SECTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="inline-block text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Stomach Comfort &amp; Reflux Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Acidity &amp; GERD Treatment in Homeopathy: Heartburn, Triggers and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Ease Chest Burning, Calm Sour Regurgitation, and Sleep Comfortably Again
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Acidity &amp; GERD treatment in homeopathy helps people manage burning chest pain, sour burps, and throat reflux with steady personal care. Waking up with bitter acid in your throat ruins rest quickly.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you can read plain facts on why stomach acid splashes upward, common Indian food sparks, and calm evening posture steps. You can also consult verified doctors online at VitaHomeo.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href="/doctors"
                  className="px-8 py-4 bg-white border-2 border-brand text-brand-dark dark:text-white dark:border-white/40 hover:bg-bg-soft font-bold text-base rounded-button text-center shadow-button-premium hover:scale-[1.01] transition-all flex items-center justify-center gap-2.5"
                >
                  <Stethoscope className="w-5 h-5 text-brand" />
                  Explore Our Doctors
                </Link>
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-brand hover:bg-brand-hover text-white font-bold text-base rounded-button text-center shadow-button-premium hover:scale-[1.01] transition-all flex items-center justify-center gap-2.5"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book a Consultation
                </a>
              </div>

              {/* Trust line */}
              <div className="pt-4 border-t border-line-custom/60 dark:border-[#1d2a1a] text-sm text-muted-text dark:text-[#9bb299] font-medium">
                Online Consultations | Verified Doctor Profiles | Digital Prescriptions | Honest Care
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/acidity-gerd/acidity-gerd-treatment-homeopathy-consultation.svg"
                  alt="Diagram showing how stomach acid reflux occurs and what VitaHomeo doctors review for acidity and GERD treatment"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Reflux &amp; Consultation Overview: Valve relaxation, upward acid pressure, and personal case review.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS ACIDITY & GERD? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Acid Reflux Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Happens Inside the Stomach During Acid Reflux?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              At the bottom of your food pipe sits a muscular ring valve. It opens for a moment so swallowed food enters your stomach, then shuts snugly to hold strong digestive acid down.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained by the{" "}
              <a
                href="https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                NIH National Institute of Diabetes and Digestive Diseases (NIDDK)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , reflux happens when that ring weakens or relaxes at the wrong time, letting acid flow backward.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Your stomach lining carries thick mucus armor against acid, while your food pipe does not. Even mild splashes sting quickly behind the chest bone or throat.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Flame className="w-5 h-5 text-brand" />
                  Relaxed Valve
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Lower food-pipe muscle opens too often, allowing digestive acid to wash upward.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Stomach Pressure
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Tight waistbands, overeating, or extra belly weight press contents upward fast.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Sensitive Lining
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Repeated splashes leave the food pipe raw, making acidic tea or spice sting sharply.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES & WAYS REFLUX SHOWS UP ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Reflux Patterns</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Ways Acidity and GERD Show Up
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Acid reflux feels different depending on whether burning stays in your chest or reaches your throat. As noted in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/heartburn-and-acid-reflux/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Heartburn &amp; Acid Reflux Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , four patterns are most common.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  CLASSIC HEARTBURN
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Burning Behind Chest Bone
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Warm stinging discomfort rises behind your breastbone after heavy lunches, bending down to tie shoes, or stretching flat right after dinner.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Standing up straight or sipping small sips of plain water often eases mild chest burn within minutes.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  SILENT THROAT REFLUX
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Morning Hoarseness &amp; Dry Cough
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Tiny drops of acid reach your voice box while sleeping, causing constant throat clearing, bitter morning taste, or nagging dry cough without chest burn.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  See related airway irritation on our{" "}
                  <Link href="/treatments/asthma" className="text-brand underline hover:text-brand-dark font-semibold">
                    asthma &amp; airway guide
                  </Link>{" "}
                  if wheezing shows up at night.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  SOUR REGURGITATION
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Sour Burps &amp; Upper Bloating
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Loud belching, early fullness after just four bites of food, and bitter fluid rolling back into the mouth signal slowed upper stomach emptying.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Check overlapping gas and lower tummy cramps on our{" "}
                  <Link href="/treatments/ibs" className="text-brand underline hover:text-brand-dark font-semibold">
                    IBS treatment page
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  HIATAL &amp; STRESS OVERLAP
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Hiatal Hernia &amp; Empty-Stomach Gastritis
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Sometimes the top part of the stomach slides slightly above the diaphragm (hiatal hernia), or skipped workday lunches leave acid gnawing at an empty lining.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Read how tense work hours tighten gut signals on our{" "}
                  <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark font-semibold">
                    stress care guide
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: SYMPTOMS & TRIGGERS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Signs &amp; Triggers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Symptoms and Daily Reflux Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting which meals or bedtime habits trigger acid splash gives fast everyday relief. Most patients recognize these signs and triggers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Burning Chest Pain", desc: "Warm burning behind the breastbone that rises soon after heavy meals." },
                { title: "Bitter Sour Burps", desc: "Acidic fluid or partially digested bites bubbling back into the throat." },
                { title: "Upper Tummy Tightness", desc: "Feeling uncomfortably stuffed, gassy, and bloated right below the ribs." },
                { title: "Throat Clearing & Cough", desc: "Hoarse voice or dry tickling cough that lingers after lying down." },
                { title: "Morning Nausea", desc: "Queasy stomach on waking when empty-stomach acid builds overnight." },
                { title: "Bad Breath & Tooth Wear", desc: "Sour morning mouth odor and sensitive tooth enamel from quiet night reflux." },
              ].map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-brand/10 text-brand shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-ink dark:text-white text-base font-display">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Trigger Matrix */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand" />
                Everyday Habits That Set Off Acidity &amp; GERD
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Long Meal Gaps &amp; Bedtime Tea:</strong> Fasting 6 hours then drinking strong tea or coffee burns an empty stomach fast.</p>
                <p>&bull; <strong>Heavy Spicy Dinners After 9 PM:</strong> Deep-fried foods slow stomach emptying right before horizontal sleep.</p>
                <p>&bull; <strong>Slow Bowels &amp; Straining:</strong> Backed-up lower bowels increase upward abdominal pressure. See <Link href="/treatments/constipation" className="text-brand underline hover:text-brand-dark">constipation care</Link>.</p>
                <p>&bull; <strong>Frequent Painkiller Pills:</strong> Taking NSAID pain tablets on an empty stomach wears away protective stomach mucus.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Emergency &amp; Red-Flag Warning Signs
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Call emergency medical care right away if chest pain feels crushing, squeezes into your jaw, neck, or left arm, or comes with sweating and breathlessness. Never treat possible heart pain as gas.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also see a gastroenterologist quickly for difficulty swallowing, vomiting blood or dark coffee-ground fluid, black tarry stools, or sudden weight loss.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: HOW HOMEOPATHY HELPS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Individualized Care</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Acidity &amp; GERD Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Acidity &amp; GERD treatment in homeopathy studies why your stomach over-reacts instead of handing out one temporary chalk liquid forever. Your doctor takes time to understand your daily routine.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During consultation, the doctor checks what time chest burning peaks, whether water brash or sour vomiting occurs, how work stress feels, and{" "}
              <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep posture</Link>.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle oral remedies are paired with meal-timing fixes and trigger control. If lower belly bloating and loose motions also bother you, compare notes on our{" "}
              <Link href="/treatments/ibs" className="text-brand underline hover:text-brand-dark font-semibold">
                IBS treatment guide
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Antacids, PPIs &amp; Endoscopy Reports
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not drop doctor-prescribed acid-blocking medicines (like pantoprazole or esomeprazole) overnight on your own, as sudden stops trigger intense rebound burning. Complete H. pylori tests or endoscopy if advised.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share every prescription tablet, antacid bottle, and scan report with your VitaHomeo doctor so all support remains safe and gradual.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY FOOD & POSTURE HABITS (WITH VISUAL GUIDES) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps to Stop Heartburn &amp; Acid Splash
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Changing meal spacing and sleeping posture takes upward pressure off your stomach valve immediately. Small daily habits protect throat comfort long term.
              </p>
            </div>

            {/* Habit 1: Mild Home Meals */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Eat Small Mild Meals Without Long Fasting Gaps
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Keeping portions comfortable around 75% full stops heavy food from pressing against the stomach valve. Gentle ingredients calm burning naturally.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Never skip breakfast:</strong> Eat mild oats, soft poha, idli, or a ripe banana within an hour of waking before any tea.</p>
                  <p>&bull; <strong>Keep spices light:</strong> Cook moong dal, lauki, tinda, and steamed rice with mild cumin rather than heavy chili tadka.</p>
                  <p>&bull; <strong>Chew fennel seeds after meals:</strong> Half a teaspoon of plain saunf with cool water refreshes digestion comfortably.</p>
                  <p>&bull; <strong>Cut fizzy drinks &amp; late coffee:</strong> Swap evening colas or strong chai for plain water or mild herbal infusions.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/acidity-gerd/acidity-gerd-gentle-alkaline-meals.svg"
                      alt="Visual chart comparing stomach-safe Indian meals like oats, moong dal, and saunf against acid reflux triggers"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Comparing mild acid-calming Indian dishes with common empty-stomach tea, oil, and soda sparks.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Evening Spacing & Sleep Posture */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  3-Hour Dinner Gap, Left-Side Sleep, and Raised Pillows
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Gravity is your strongest ally against night acid reflux. Simple evening timing tweaks stop sour bitter wakeups smoothly.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/acidity-gerd/acidity-gerd-post-meal-sleep-posture.svg"
                      alt="Visual guide illustrating the 3-hour dinner gap, upper-body elevation wedge pillow, and left-side sleeping posture for GERD"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Early dinner timing, gentle walking, left-side sleep, and raised head angle help keep acid down overnight.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Leave 3 hours before bed:</strong> Eat a lighter dinner by 8:00 PM if you head to sleep around 11:00 PM.</p>
                  <p>&bull; <strong>Stay upright after dinner:</strong> Take an easy 15-minute indoor stroll instead of crashing onto the sofa right away.</p>
                  <p>&bull; <strong>Sleep on your left side:</strong> Keep your upper torso slightly sloped upward with a wedge pillow or raised bed head.</p>
                  <p>&bull; <strong>Wear comfortable pajamas:</strong> Tight trouser elastics or heavy waist belts squeeze stomach fluid upward.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 7: HOW VITAHOMEO CONSULTATION WORKS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Consultation Flow</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Online Acidity &amp; GERD Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Talking online with a verified doctor lets you review diet timings, medicines, and reports calmly from home.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">01</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Explore Verified Doctors</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Check medical degrees, council registration numbers, languages, and clinic background.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">02</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Book via WhatsApp</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Message our team with your reflux concerns and pick a time slot that fits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Reports &amp; Meals</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Discuss endoscopy reports, current antacid pills, meal timings, and night symptoms.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, meal timing checklist, and scheduled progress check-ins.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 8: MEET OUR DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Specialists</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Meet Our Verified Practitioners
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Every doctor on VitaHomeo clears identity and registration checks. Read about our{" "}
                <Link href="/about" className="text-brand underline hover:text-brand-dark font-semibold">vetting standards</Link> or open a doctor&apos;s full profile below.
              </p>
            </div>

            <RandomTreatmentDoctors
              conditionLabel="Acidity & GERD treatment in homeopathy"
              cardTone="white"
            />
          </div>
        </section>

        {/* ================= SECTION 9: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Acidity &amp; GERD Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Plain answers to common questions about Acidity &amp; GERD treatment in homeopathy, antacids, sleep posture, and red flags:
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-2">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 [&_summary::-webkit-details-marker]:hidden hover:border-brand/40 shadow-xs transition-all duration-300"
                >
                  <summary className="flex justify-between items-center font-bold text-base sm:text-lg md:text-xl text-ink dark:text-white cursor-pointer select-none font-display gap-4">
                    <span>{faq.q}</span>
                    <span className="transition duration-300 group-open:-rotate-180 text-muted-text group-open:text-brand shrink-0">
                      <ChevronDown className="w-5 h-5" />
                    </span>
                  </summary>
                  <div className="mt-4 pt-4 border-t border-line-custom/60 dark:border-[#1d2a1a] text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal space-y-3">
                    {faq.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 10: RELATED GUIDES & OUTBOUND REFERENCES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Related Guides</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Explore Connected Digestive, Throat &amp; Sleep Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Upper stomach acidity connects closely with lower bowel habits, stress, and sleep posture. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/ibs"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Gut Rhythm</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  IBS (Irritable Bowel Syndrome)
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn calm low-gas meal habits if lower tummy bloating and cramps follow acidity.
                </p>
              </Link>

              <Link
                href="/treatments/constipation"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Bowel Flow</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Constipation Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  See why sluggish bowels add belly pressure upward and simple ways to ease stools.
                </p>
              </Link>

              <Link
                href="/treatments/sleep-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Night Comfort</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Sleep Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Protect uninterrupted rest when nighttime acid reflux or throat cough wakes you up.
                </p>
              </Link>

              <Link
                href="/treatments/stress-burnout"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mind-Gut Link</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Stress &amp; Burnout Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Spot how busy workday stress and rushed eating trigger sudden sour stomach flare-ups.
                </p>
              </Link>

              <Link
                href="/treatments/asthma"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Airway Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Asthma &amp; Breathing Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how silent nighttime acid mist can trigger wheezing or throat tightness.
                </p>
              </Link>

              <Link
                href="/treatment"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Full Library</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  All 36+ Treatment Pages
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Browse digestive, respiratory, women&apos;s health, skin, and chronic wellness guides.
                </p>
              </Link>
            </div>

            {/* Two High-Quality Outbound Reference Links */}
            <div className="pt-6 border-t border-line-custom/60 dark:border-[#1d2a1a] space-y-2 text-xs sm:text-sm text-muted-text dark:text-[#7f997c]">
              <span className="font-bold uppercase tracking-wider text-ink dark:text-white block">
                Trusted External Medical Resources
              </span>
              <ul className="space-y-1.5 list-disc list-inside">
                <li>
                  <a
                    href="https://www.niddk.nih.gov/health-information/digestive-diseases/acid-reflux-ger-gerd-adults"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Diabetes and Digestive Diseases (NIDDK): Acid Reflux &amp; GERD Guide
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/heartburn-and-acid-reflux/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Heartburn and Acid Reflux Symptoms &amp; Self-Care
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= SECTION 11: FINAL CALL TO ACTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="rounded-[32px] p-10 sm:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark dark:from-[#101710] dark:to-[#0a120a] text-center text-white shadow-floating-premium">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-3xl mx-auto space-y-6 relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display leading-tight">
                Take a Calm Step Towards Burn-Free Meals &amp; Restful Sleep
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing acidity starts with earlier light dinners, upright posture habits, and getting clear medical advice you can trust.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore Acidity &amp; GERD treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Link
                  href="/doctors"
                  className="px-8 py-4 bg-white text-brand hover:bg-[#F5F8F5] font-bold text-base rounded-button shadow-button-premium hover:scale-[1.01] transition-all"
                >
                  Explore Our Doctors
                </Link>
                <a
                  href={whatsappBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-brand-dark hover:bg-black text-white font-bold text-base rounded-button shadow-button-premium hover:scale-[1.01] transition-all flex items-center justify-center gap-2.5 border border-white/20"
                >
                  <MessageCircle className="w-5 h-5" />
                  Book a Consultation
                </a>
              </div>

              <p className="text-sm sm:text-base text-white/75 font-medium pt-6 border-t border-white/15">
                VitaHomeo is here to make verified homeopathic consultations easier and safer to access across India.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 12: MEDICAL DISCLAIMER ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed space-y-3">
            <h3 className="font-bold text-ink dark:text-white uppercase tracking-wider text-xs sm:text-sm">
              Medical Disclaimer &amp; Patient Safety Notice
            </h3>
            <p>
              This guide gives general health education and does not replace an in-person medical visit. Do not stop prescribed antacid medicines abruptly, and seek emergency care right away for severe crushing chest pain or black stools.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Arun Kumar, BEMS, MBEH</span>
              <span>Last Medical Review: December 12, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

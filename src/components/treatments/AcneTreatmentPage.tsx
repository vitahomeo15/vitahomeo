import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { doctors, Doctor } from "@/data/doctorsData";
import {
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Stethoscope,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Droplets,
  Sparkles,
  ExternalLink,
  Sun,
  FileText
} from "lucide-react";

export function AcneTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for acne treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is acne treatment in homeopathy?",
      paragraphs: [
        "Acne treatment in homeopathy looks at your whole health pattern instead of treating surface pimples alone. A doctor asks where breakouts pop up, how oily your skin feels, and whether stress or periods spark flares.",
        "Using those personal details, the doctor picks gentle oral remedies meant to steady oil balance over time. This works alongside mild face washing and simple daily food habits."
      ]
    },
    {
      q: "Is acne caused by dirty skin or skipping face wash?",
      paragraphs: [
        "No, acne does not come from dirty skin. Washing your face too often or scrubbing hard with grainy washes actually scrapes your skin barrier and makes red bumps worse.",
        "Pores get blocked deep below the surface from excess oil, sticky dead skin cells, and skin bacteria. Washing gently twice a day is plenty."
      ]
    },
    {
      q: "Does homeopathy help hormonal acne in adults and women with PCOS?",
      paragraphs: [
        "Many adults get stubborn bumps along the jawline, chin, and neck around monthly periods or stressful months. During consultation, doctors review cycle patterns, hair changes, and sleep alongside your skin.",
        "If irregular periods or PCOS play a role, your doctor considers hormonal balance as part of your plan. You can also explore our PCOS care page for details."
      ]
    },
    {
      q: "Will homeopathic medicines make acne flare up before getting better?",
      paragraphs: [
        "Most people start seeing calmer redness without a strong initial flare. Sometimes a few already-forming bumps come up during the first couple of weeks before settling down.",
        "Keep sharing weekly photos with your VitaHomeo doctor if skin feels irritated. Never pop fresh bumps, as squeezing pushes swelling deeper."
      ]
    },
    {
      q: "How long does homeopathic care for acne usually take?",
      paragraphs: [
        "Skin pores renew slowly, so steady care takes patience. Many patients notice less facial oil and fewer painful red bumps within 6 to 8 weeks of regular follow-ups.",
        "Deep cysts or long-standing adult breakouts often need 3 to 6 months to settle well. Keeping your daily skincare routine simple helps every step."
      ]
    },
    {
      q: "Should I pop or squeeze whiteheads and pustules?",
      paragraphs: [
        "No, picking or squeezing pimples breaks tiny blood vessels and forces pus deeper inside the pore. That damage leaves behind dark spots or pitted scars that take far longer to fade.",
        "Let bumps heal cleanly or apply a plain hydrocolloid patch if needed. Keeping fingers off your face cuts down new breakouts too."
      ]
    },
    {
      q: "Do milk, sweets, or oily snacks really trigger pimples?",
      paragraphs: [
        "High-sugar snacks, sodas, and white bread spike blood sugar quickly, which tells skin glands to make extra oil. Some people also notice skim milk or whey shakes trigger jaw breakouts.",
        "Eating fresh vegetables, dal, whole grains, and fruit keeps oil signals steadier. Simple swaps beat strict crash diets."
      ]
    },
    {
      q: "Can homeopathy erase deep pitted acne scars?",
      paragraphs: [
        "Stopping fresh painful pimples is the best way to prevent new scars from forming. Mild brown or pink flat marks slowly lighten as skin renews over several months.",
        "Deep ice-pick or rolling scars already settled in skin tissue usually need in-clinic dermatologist procedures like microneedling or peels later."
      ]
    },
    {
      q: "Should I stop prescribed acne gels or antibiotics when starting homeopathy?",
      paragraphs: [
        "No, do not stop prescribed creams, oral antibiotics, or isotretinoin suddenly without talking to your treating doctor. Abruptly quitting active medicines can trigger rebound breakouts.",
        "Bring your complete cream and tablet list to your VitaHomeo call so care stays safe and well coordinated."
      ]
    },
    {
      q: "When does acne need urgent in-person skin doctor care?",
      paragraphs: [
        "See a dermatologist quickly if acne forms large, hot, deeply painful lumps across the face, chest, or back, or starts leaving sunken scars early.",
        "Also seek prompt medical review if acne arrives suddenly with fever, joint aches, irregular periods, or rapid facial hair growth."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/acne-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/acne-treatment-in-homeopathy",
        "name": "Acne Treatment in Homeopathy: Causes, Triggers and Daily Skin Care",
        "description": "Looking for acne treatment in homeopathy? Learn about pimple types, hormonal triggers, gentle face care, and consult verified doctors at VitaHomeo.",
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
            "name": "Acne Vulgaris",
            "alternateName": ["Acne", "Pimples", "Hormonal Acne", "Cystic Acne"],
            "code": {
              "@type": "MedicalCode",
              "code": "L70.0",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Gentle Non-Comedogenic Skincare & Balanced Diet"
              }
            ]
          }
        ],
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Rachamsetty Tejaswi",
          "medicalSpecialty": "Homeopathic Medicine & Clinical Nutrition",
          "hasCredential": [
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "degree",
              "name": "BHMS, MD (Homoeopathy), MSc (Clinical Nutrition)"
            }
          ],
          "identifier": "Andhra Board for Homoeopathy Reg. No. 8809/H/2019"
        },
        "dateModified": "2026-12-07",
        "lastReviewed": "2026-12-07"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/acne-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/acne-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Acne Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/acne-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Acne Treatment in Homeopathy</span>
          </div>

          <div className="flex items-center gap-2 text-xs text-body-text dark:text-[#aebba8] bg-white dark:bg-[#141e14] px-3.5 py-1.5 rounded-full border border-line-custom dark:border-[#1d2a1a] shadow-xs">
            <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
            <span>Medically Reviewed by <Link href="/doctors/dr-rachamsetty-tejaswi" className="font-bold text-ink dark:text-white hover:text-brand underline decoration-brand/30">Dr. Rachamsetty Tejaswi, MD (Homoeopathy), MSc (Nutrition)</Link></span>
          </div>
        </div>

        {/* ================= SECTION 1: HERO SECTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="inline-block text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
                  Clear Skin &amp; Hormone Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Acne Treatment in Homeopathy: Causes, Triggers and Daily Skin Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Calm Stubborn Breakouts, Balance Excess Oil, and Protect Skin From Scars
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Acne treatment in homeopathy helps teenagers and adults manage recurring pimples, painful cysts, and oily breakouts with gentle personal care. Dealing with fresh bumps before important days can quietly wear down your confidence.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you can read clear facts about why pores block, everyday triggers behind flares, and safe skincare habits. You can also consult verified homeopathic doctors online at VitaHomeo.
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

            {/* Right Hero Image */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/acne/acne-treatment-homeopathy-consultation.jpg"
                  alt="Young adult patient having an online video consultation for acne treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Discussing breakout triggers, cycle history, and gentle skincare calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS ACNE? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Blocked Pore Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Acne and Why Do Pimples Form?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Every tiny hair pore on your face, chest, and back has an oil gland inside it. That natural oil keeps your skin soft and keeps dry cracks away.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained by the{" "}
              <a
                href="https://www.niams.nih.gov/health-topics/acne"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                NIH National Institute of Arthritis and Skin Diseases (NIAMS)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , acne starts when extra oil mixes with dead skin cells to form a sticky plug inside the pore.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Normal skin bacteria then grow quickly inside that closed oily pocket. Your immune system reacts with redness, warmth, and swelling, turning a tiny plug into a tender pimple.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Droplets className="w-5 h-5 text-brand" />
                  Excess Skin Oil
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Hormonal shifts signal oil glands on the face, chest, and back to produce extra sticky sebum.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Clogged Follicles
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Dead cells fail to shed smoothly and trap skin bacteria inside swollen closed pores.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sun className="w-5 h-5 text-brand" />
                  Deep Swelling
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Trapped irritation causes red pus bumps or deep lumps that need gentle non-squeezing care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF ACNE SPOTS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Spot Types</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types of Acne Breakouts
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Pimples show up in several shapes depending on how deep the blockage sits. As noted in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/acne/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Acne Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , spotting your type helps avoid scars.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  MILD PLUGS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Blackheads &amp; Whiteheads
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Whiteheads stay sealed under a thin skin layer as small firm white bumps. Blackheads sit open at the pore mouth, turning dark when oil touches open air rather than dirt.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Both usually appear across the nose, forehead, and chin without much redness or pain.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  INFLAMED BUMPS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Papules &amp; Pus-Filled Pustules
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Papules are tender pink or red bumps that feel sore when washed or touched. Pustules look similar but carry a clear white or yellow center near the surface.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Squeezing these spots forces germs deeper and often leaves dark marks for months.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  DEEP &amp; PAINFUL
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Deep Nodules &amp; Cystic Acne
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Nodules feel like hard, aching knots buried deep beneath the surface without a visible head. Cysts hold soft fluid deep in the skin and hurt when you move your face.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Deep acne needs prompt medical guidance because it carries the highest risk of lasting scars.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  HORMONAL PATTERN
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Adult Jawline &amp; Period Breakouts
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Many women in their twenties and thirties see deep chin and jawline pimples return right before periods. High stress and irregular sleep make these waves harder to calm.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  If cycles stay delayed, check our{" "}
                  <Link href="/treatments/pcos-pcod" className="text-brand underline hover:text-brand-dark font-semibold">
                    PCOS &amp; PCOD care guide
                  </Link>{" "}
                  for related signs.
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
                Common Acne Symptoms and Everyday Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Finding what sparks your pimples gives you practical control between doctor calls. Most people notice several common signs and everyday triggers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Oily T-Zone Shine", desc: "Midday grease across the forehead, nose, and chin that clogs pores fast." },
                { title: "Clogged Blackheads", desc: "Dark open pores and tiny flesh-colored bumps across cheeks and nose." },
                { title: "Tender Red Bumps", desc: "Swollen pimples that throb or sting around the mouth and jawline." },
                { title: "Body & Back Acne", desc: "Sweaty chest, shoulder, or upper back bumps worsened by tight gym wear." },
                { title: "Dark Post-Acne Marks", desc: "Brown or pink flat spots lingering for weeks after a pimple heals." },
                { title: "Early Indented Scars", desc: "Small pits left behind when deep cysts heal without early gentle care." },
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
                Everyday Habits That Secretly Fuel Breakouts
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Heavy Hair Oils &amp; Greasy Creams:</strong> Thick oils running onto your forehead clog hairline pores. See <Link href="/treatments/dandruff" className="text-brand underline hover:text-brand-dark">scalp care</Link>.</p>
                <p>&bull; <strong>Exam Stress &amp; Late Nights:</strong> Stress hormones boost oil production fast. Read our <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care guide</Link>.</p>
                <p>&bull; <strong>Sugary Snacks &amp; Gut Trouble:</strong> Sweet drinks and slow digestion worsen skin heat. Check our <Link href="/treatments/constipation" className="text-brand underline hover:text-brand-dark">gut comfort guide</Link>.</p>
                <p>&bull; <strong>Phone Screens &amp; Pillowcases:</strong> Unwashed pillow covers and tight helmet straps rub bacteria directly onto cheeks.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Signs That Need Prompt Dermatologist Review
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                See a skin specialist soon if acne forms large, deep, pus-filled cysts across your face, chest, or back, or starts leaving sunken scars early.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get checked quickly if sudden acne comes with fever, joint soreness, missed periods, or unexpected facial hair growth.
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
                How Acne Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Acne treatment in homeopathy looks beneath the surface instead of handing out harsh drying soaps for every face. Your doctor studies your full body pattern first.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your consultation, the doctor asks whether bumps burn, itch, leave dark stains, or worsen right before periods. They also check bowel habits, water intake, sweat, and{" "}
              <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep routine</Link>.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle oral remedies are chosen alongside clean, simple face-wash habits. If you also face dry rashes elsewhere, read our{" "}
              <Link href="/eczema-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                eczema treatment page
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Prescribed Gels &amp; Tablets
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not stop prescribed retinoid creams, antibiotic pills, or hormone medicines suddenly without your treating doctor&apos;s advice. Avoid harsh multi-acid peels while starting gentle care.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share every face wash, serum, and tablet you currently use during your VitaHomeo call so your routine stays safe and balanced.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY SKIN & LIFESTYLE ROUTINE (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps for Calmer, Clearer Skin
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Gentle habits protect your skin barrier while calm medical care works inside. Pairing steady skincare with doctor follow-ups keeps progress lasting.
              </p>
            </div>

            {/* Habit 1: Gentle Cleansing */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Wash Gently Without Harsh Scrubs or Soap Bars
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Over-washing strips away healthy moisture and pushes oil glands to make even more grease. Gentle cleansing removes sweat cleanly without burning.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Wash twice daily only:</strong> Use lukewarm water and a mild fragrance-free face wash morning and night.</p>
                  <p>&bull; <strong>Pat dry with clean cloth:</strong> Gently press a fresh soft cotton face towel instead of rubbing pimples raw.</p>
                  <p>&bull; <strong>Pick light non-clogging products:</strong> Choose oil-free sunscreen and water-based gels labeled non-comedogenic.</p>
                  <p>&bull; <strong>Keep hands off bumps:</strong> Never pop, prick, or scratch pimples so dark stains and pits stay away.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/acne/acne-gentle-daily-skincare.jpg"
                      alt="Clean wooden bathroom vanity with soft white cotton towel and gentle fragrance-free face cleanser bottle in morning light"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      A soft towel and mild non-irritating face wash keep pores clean without damaging your skin barrier.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Calm Meals, Hygiene & Sleep */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Balanced Home Meals, Clean Linen, and Deep Sleep
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Your skin mirrors blood sugar spikes, digestion, and late-night stress. Small daily tweaks calm oil glands quietly from within.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/acne/acne-healthy-skin-lifestyle-nutrition.jpg"
                      alt="Warm sunlit flat-lay of fresh pomegranate, soaked almonds, leafy greens, and herbal tea supporting clear skin health"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Fresh low-sugar foods, steady water intake, and good sleep help reduce everyday hormonal oil spikes.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Cut sugary spikes:</strong> Swap sweet sodas and fried snacks for soaked almonds, greens, pomegranate, and dal.</p>
                  <p>&bull; <strong>Change pillow covers often:</strong> Put a fresh cotton pillowcase on twice a week so hair oil and dust stay off cheeks.</p>
                  <p>&bull; <strong>Rinse sweat quickly:</strong> Wash gently with plain water soon after hot commutes or gym sessions.</p>
                  <p>&bull; <strong>Sleep 7 to 8 hours:</strong> Steady bedtime rest lowers stress hormones that drive chin and forehead breakouts.</p>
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
                How Online Acne Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Talking with a verified homeopathic doctor online gives you calm, private care without clinic waiting lines.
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
                  Message our team about your acne history and select a time slot that suits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Clear Photos</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Show daylight pictures of breakouts, period notes, and skincare bottles during your call.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, simple skincare checklist, and scheduled follow-up reviews.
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

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doc: Doctor) => (
                <div
                  key={doc.slug}
                  className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-brand/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden relative shrink-0 border border-line-custom dark:border-[#1d2a1a]">
                        <Image
                          src={doc.image}
                          alt={`${doc.name}, verified practitioner for acne consultation at VitaHomeo`}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div>
                        <h3 className="font-bold text-ink dark:text-white text-lg font-display">
                          {doc.name}
                        </h3>
                        <p className="text-xs text-brand font-semibold">
                          {doc.specialty}
                        </p>
                        <p className="text-xs text-muted-text dark:text-[#7f997c] mt-0.5">
                          {doc.experience}
                        </p>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] text-xs text-body-text dark:text-[#aebba8] space-y-1">
                      <p><strong>Degree:</strong> {doc.degree}</p>
                      {doc.registration_number && (
                        <p><strong>Registration:</strong> {doc.registration_authority} (Reg. {doc.registration_number})</p>
                      )}
                      <p><strong>Location:</strong> {doc.location}</p>
                    </div>
                  </div>

                  <div className="pt-6 space-y-2">
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-brand-dark dark:text-white bg-bg-soft dark:bg-black/30 hover:bg-brand/10 transition-colors"
                    >
                      View Doctor Profile
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/917765991145?text=${encodeURIComponent(
                        `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for acne treatment in homeopathy.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-white bg-brand hover:bg-brand-hover transition-colors shadow-button-premium"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Book Consultation (₹{doc.fee || "999"})
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 9: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Acne Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to everyday patient questions about acne treatment in homeopathy, hormonal pimples, food triggers, and scars:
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
                Explore Connected Skin, Hormone &amp; Gut Conditions
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Breakouts often connect with hormones, gut digestion, stress, and scalp care. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/pcos-pcod"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormone Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  PCOS &amp; PCOD Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore cycle regulation and hormonal jawline acne care when periods run late or irregular.
                </p>
              </Link>

              <Link
                href="/eczema-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Barrier</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Eczema Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn gentle barrier care if harsh acne washes leave your cheeks dry, flaky, or stinging.
                </p>
              </Link>

              <Link
                href="/psoriasis-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Psoriasis Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Read plain guidance on scaly skin plaques, scalp flares, and calm skin habits.
                </p>
              </Link>

              <Link
                href="/treatments/stress-burnout"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mental Calm</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Stress &amp; Burnout Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Spot how busy exams or tense work weeks push oil glands to flare unexpectedly.
                </p>
              </Link>

              <Link
                href="/treatments/dandruff"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hairline Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Dandruff &amp; Oily Scalp
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Keep scalp oil and flakes balanced to stop tiny forehead and upper-back bumps.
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
                  Browse skin, hormonal, digestive, mental wellness, and child health pages on VitaHomeo.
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
                    href="https://www.niams.nih.gov/health-topics/acne"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Arthritis and Musculoskeletal and Skin Diseases (NIAMS): Acne Guide
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/acne/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Acne Symptoms, Causes and Safe Care Overview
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
                Take a Calm Step Towards Clearer, Happier Skin
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing breakouts starts with gentle face washing, cutting pore-clogging habits, and talking openly with qualified doctors.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore acne treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person medical visit. Do not stop prescribed acne medicines suddenly, and consult a dermatologist promptly for severe deep cysts or scarring.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Rachamsetty Tejaswi, MD Homoeopathy, MSc Clinical Nutrition (Reg. No. 8809/H/2019)</span>
              <span>Last Medical Review: December 7, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

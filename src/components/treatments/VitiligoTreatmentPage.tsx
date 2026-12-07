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
  Layers,
  Sparkles,
  ExternalLink,
  Sun,
  FileText
} from "lucide-react";

export function VitiligoTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for vitiligo treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is vitiligo treatment in homeopathy?",
      paragraphs: [
        "Vitiligo treatment in homeopathy looks at your whole health pattern instead of treating surface white patches alone. A doctor reviews how long patches have lasted, whether they are spreading, and any thyroid or stress history.",
        "Using those personal details, the doctor picks gentle oral remedies aimed at calming background immune triggers over time. Care works best alongside daily sun protection and routine medical checkups."
      ]
    },
    {
      q: "Is vitiligo contagious or passed by touching someone?",
      paragraphs: [
        "No, vitiligo is never contagious. Nobody can catch vitiligo by shaking hands, hugging, sharing towels, eating together, or sitting next to someone.",
        "White patches happen because your own pigment cells stop making skin color. It cannot spread from one person to another."
      ]
    },
    {
      q: "Does eating fish and milk together cause vitiligo?",
      paragraphs: [
        "No, eating fish and dairy milk together does not cause vitiligo. That is a common myth without any medical proof.",
        "Vitiligo stems from autoimmune signals, family genes, and oxidative skin stress. Healthy, balanced meals with enough protein and vitamins actually support everyday skin health."
      ]
    },
    {
      q: "Can homeopathy restore full skin color in every vitiligo patch?",
      paragraphs: [
        "Results differ widely from person to person, so no ethical doctor can promise complete re-pigmentation for everyone. Newer small patches on the face and trunk generally respond better than old patches on fingertips or lips.",
        "Steady care focuses first on slowing active spread, protecting sun-sensitive skin, and encouraging gradual pigment recovery where healthy pigment roots remain."
      ]
    },
    {
      q: "How long does vitiligo treatment in homeopathy usually take?",
      paragraphs: [
        "Pigment cells recover slowly, so steady care calls for patience. Doctors usually watch progress over 3 to 6 months to see if active edges stop spreading first.",
        "Visible re-pigmentation around hair follicles or patch borders often takes 6 to 12 months or longer. Taking clear monthly photos helps track quiet changes accurately."
      ]
    },
    {
      q: "Why do doctors check thyroid and vitamin levels in vitiligo?",
      paragraphs: [
        "Vitiligo is linked with thyroid conditions, low vitamin B12, and low vitamin D in some patients. Checking simple blood tests rules out other silent autoimmune imbalances.",
        "Treating thyroid trouble or vitamin shortages alongside skin care supports better overall energy. Read our thyroid care guide for warning symptoms."
      ]
    },
    {
      q: "Is sunlight helpful or risky for white vitiligo patches?",
      paragraphs: [
        "Skin without natural melanin burns much faster under strong sunlight than darker skin. Painful sunburns damage skin cells and can actually spark fresh white patches nearby.",
        "Use mild broad-spectrum sunscreen (SPF 30 or higher) and cotton clothing outdoors. Only follow controlled sun exposure if your doctor specifically advises it."
      ]
    },
    {
      q: "Why do white hair strands sometimes grow inside vitiligo patches?",
      paragraphs: [
        "Hair follicles hold tiny reservoirs of pigment cells. When vitiligo affects a scalp, brow, or eyelash patch, hair growing from that spot can turn white.",
        "Areas that still have dark hair inside the patch generally hold stronger pigment reserves than spots where hair has turned completely white."
      ]
    },
    {
      q: "Should I stop prescribed steroid creams or phototherapy suddenly?",
      paragraphs: [
        "No, never stop prescribed skin ointments, light therapy, or thyroid tablets overnight without speaking to your treating doctor. Abrupt stops can trigger active patch spread.",
        "Share all past creams and clinic treatments during your VitaHomeo video visit so your care plan stays coordinated and safe."
      ]
    },
    {
      q: "When should someone with white skin patches see a doctor in person?",
      paragraphs: [
        "See a dermatologist in person early if white patches spread rapidly across weeks, affect your eyelids or vision comfort, or appear with unexplained hair loss or weight changes.",
        "In-person Wood lamp skin checks also help confirm true vitiligo apart from fungal patches or mild sun spots."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy",
        "name": "Vitiligo Treatment in Homeopathy: Causes, Triggers and Daily Skin Care",
        "description": "Looking for vitiligo treatment in homeopathy? Learn about white skin patches, autoimmune causes, sun safety, and consult verified doctors at VitaHomeo.",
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
            "name": "Vitiligo",
            "alternateName": ["Leucoderma", "Segmental Vitiligo", "Non-Segmental Vitiligo"],
            "code": {
              "@type": "MedicalCode",
              "code": "L80",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Sun Protection & Balanced Nutrition"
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
        "@id": "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Vitiligo Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Vitiligo Treatment in Homeopathy</span>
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
                  Pigment &amp; Immune Skin Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Vitiligo Treatment in Homeopathy: Causes, Triggers and Daily Skin Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Understand White Skin Patches, Protect Skin From Sunburn, and Get Honest Care
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Vitiligo treatment in homeopathy helps people manage pale or white skin patches with patient, personalized medical care. Seeing new white spots appear on your hands or face often brings worry and unwanted questions.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you can read plain facts on why pigment fades, everyday myths vs real triggers, and safe skin protection. You can also consult verified homeopathic doctors online at VitaHomeo.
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
                  src="/treatments/vitiligo/vitiligo-treatment-homeopathy-consultation.jpg"
                  alt="Indian adult having a calm online video consultation for vitiligo treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Reviewing patch timeline, thyroid health, and daily sun safety privately from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS VITILIGO? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Pigment Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Vitiligo and Why Do White Patches Appear?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Your natural skin, hair, and eye shade comes from a pigment called melanin made by tiny cells named melanocytes. Those pigment cells live along the lower layer of your skin.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained by the{" "}
              <a
                href="https://www.niams.nih.gov/health-topics/vitiligo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                NIH National Institute of Arthritis and Skin Diseases (NIAMS)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , vitiligo develops when the body&apos;s own immune cells mistakenly target or quiet down these melanocytes.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Without melanin in those spots, smooth milk-white patches slowly show up on the skin. The skin texture itself stays soft and normal without scales or infection.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Immune Signal Shift
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Overactive immune signals stop pigment cells from releasing skin color cleanly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Layers className="w-5 h-5 text-brand" />
                  Normal Smooth Skin
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Vitiligo patches feel smooth like normal skin and do not crust, ooze, or peel.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sun className="w-5 h-5 text-brand" />
                  Never Contagious
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Vitiligo never spreads by touch, shared clothes, food, or living in the same house.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF VITILIGO ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Patterns</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Patterns and Types of Vitiligo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                White patches follow distinct shapes depending on which body regions are involved. As noted in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/vitiligo/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Vitiligo Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , doctors check four main patterns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  MOST COMMON
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Non-Segmental (Matched Sides)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  About nine out of ten people show matching patches on both sides of the body. Back of the hands, wrists, around eyes, knees, and elbows are common spots.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Patches can stay quiet for years and then shift slowly during stressful phases or skin injuries.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  ONE-SIDED PATTERN
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Segmental Vitiligo
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  White spots appear only on one side of the face, neck, or leg without crossing the midline. It often begins in childhood or teenage years.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Segmental vitiligo usually spreads for a year or two and then settles completely without spreading further.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  SMALL FOCAL SPOTS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Focal &amp; Mucosal Patches
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Focal vitiligo stays as one or two isolated patches in a small zone without spreading. Mucosal vitiligo affects pink borders of the lips or inside the mouth.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Early doctor assessment distinguishes stable tiny patches from common fungal skin marks.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  THYROID &amp; HAIR LINK
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Hair Whitening &amp; Autoimmune Links
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Some patients also see white streaks in eyebrows, eyelashes, or scalp hair, or have thyroid changes in the family.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Learn about connected hormone symptoms on our{" "}
                  <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark font-semibold">
                    thyroid care page
                  </Link>{" "}
                  and{" "}
                  <Link href="/treatments/alopecia" className="text-brand underline hover:text-brand-dark font-semibold">
                    alopecia guide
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
                Common Signs and Everyday Patch Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting early clues and everyday sparks helps protect sensitive skin before sunburns or scratches cause fresh spots.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Milk-White Patches", desc: "Smooth pale or chalk-white patches with crisp or slightly darker borders." },
                { title: "Matched Hand or Face Spots", desc: "Loss of pigment around eyes, mouth, fingers, knuckles, and ankles." },
                { title: "White Hair Patches", desc: "Sudden silver or white patches in scalp hair, beard, brows, or lashes." },
                { title: "Lip & Gum Lightening", desc: "Paleness along pink borders of the lips or inside cheek skin." },
                { title: "Sun Sensitivity", desc: "White patches turn bright pink and sunburn far faster outdoors." },
                { title: "Injury Spot Flares", desc: "New pale lines appearing over healed burns, cuts, or tight friction marks." },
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
                Known Sparks vs Common Food Myths
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Harsh Sunburn &amp; Skin Friction:</strong> Cuts, burns, or tight waistbands can trigger Koebner spots on injured skin.</p>
                <p>&bull; <strong>Emotional Stress &amp; Illness:</strong> Intense grief, stress, or viral fever often come weeks before active spreading. See <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care</Link>.</p>
                <p>&bull; <strong>Harsh Chemicals &amp; Rubber:</strong> Certain industrial phenols or cheap hair dyes can irritate melanocytes on contact.</p>
                <p>&bull; <strong>Food Myths Cleared:</strong> Milk, lemon, curd, or eating fish together do NOT cause vitiligo. Balanced food keeps you strong.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  When White Patches Need In-Person Medical Checks
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Visit a clinic doctor soon if pale patches appear suddenly with numbness, tingling, or thick scaly borders, so infections or other skin conditions are ruled out.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get checked promptly if rapid white patches come with eye redness, blurred vision, hearing changes, or extreme fatigue.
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
                How Vitiligo Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Vitiligo treatment in homeopathy studies your full health story instead of relying on harsh bleaching creams or false overnight promises. Your doctor looks at how patches behave over time.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your consultation, the doctor checks patch borders, family thyroid history, stress events, digestion, and{" "}
              <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep habits</Link>. They also suggest basic blood tests if vitamin or thyroid checks are overdue.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle oral remedies are chosen to calm internal flare signals alongside sun protection. You can also explore our{" "}
              <Link href="/psoriasis-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                psoriasis treatment page
              </Link>{" "}
              for related immune skin education.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Prescribed Creams &amp; Thyroid Medicines
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not stop prescribed thyroid tablets, topical creams, or dermatologist phototherapy suddenly on your own. Avoid untested herbal pastes sold online that blister or burn skin.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share your full cream, supplement, and lab history during your VitaHomeo visit so every step stays safe and honest.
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
                Simple Everyday Steps to Protect Vitiligo Skin
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Gentle skin habits stop sunburns and small friction spots from sparking new patches. Daily consistency supports steady medical care.
              </p>
            </div>

            {/* Habit 1: Sun Protection */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Protect White Patches From Harsh Sunburn &amp; Friction
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Patches without melanin burn quickly under midday sun. Blocking harsh UV rays prevents stinging blisters and keeps patch borders calmer.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Wear plain SPF 30+ sunscreen:</strong> Apply mild fragrance-free sunscreen daily on face, neck, and hand patches.</p>
                  <p>&bull; <strong>Choose soft cotton clothing:</strong> Loose sleeves, hats, and breathable cotton shoes reduce rubbing and sun heat.</p>
                  <p>&bull; <strong>Skip harsh hair dyes &amp; bleaches:</strong> Avoid strong chemical facial bleaches and cheap rubber slippers that irritate skin.</p>
                  <p>&bull; <strong>Clean minor cuts quickly:</strong> Protect kitchen burns or small scrapes gently so healed marks do not turn white.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/vitiligo/vitiligo-sun-protection-skin-care.jpg"
                      alt="Morning dressing shelf with matte sunscreen bottle, soft cotton sun hat, sunglasses, and indoor plant for daily vitiligo sun safety"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Plain broad-spectrum sunscreen, breathable cotton shade, and gentle cleansers keep depigmented patches protected.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Nutrition & Stress Care */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Balanced Home Foods, B-Vitamins, and Calm Daily Routine
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Forget unfair food bans. Eating colorful home meals and caring for emotional peace keeps your immune system steadier day to day.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/vitiligo/vitiligo-calm-nutrition-stress-care.jpg"
                      alt="Warm sunlit wooden table flat-lay with figs, walnuts, leafy greens, and warm herbal tea for vitiligo nutritional wellness"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Colorful whole foods rich in antioxidants, zinc, and B-vitamins support healthy cells without needless food fears.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Eat antioxidant-rich foods:</strong> Include leafy greens, soaked walnuts, figs, carrots, dal, and whole grains regularly.</p>
                  <p>&bull; <strong>Monitor vitamin B12 &amp; D:</strong> Ask your doctor about simple blood checks, especially if you follow a vegetarian diet.</p>
                  <p>&bull; <strong>Protect mental peace:</strong> Gentle walks, journaling, or supportive counseling ease social worry and stress flares.</p>
                  <p>&bull; <strong>Track progress with photos:</strong> Take clear monthly daylight pictures instead of checking the mirror every morning.</p>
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
                How Online Vitiligo Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Speaking privately with a verified homeopathic doctor online gives you honest guidance without crowded clinic pressure.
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
                  Message our team about your patch history and select a time slot that suits your schedule.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Photos &amp; Reports</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Show clear daylight pictures of patches alongside thyroid or vitamin blood reports during your call.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Long-Term Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, sun safety steps, and monthly photo check-in follow-ups.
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
                          alt={`${doc.name}, verified practitioner for vitiligo consultation at VitaHomeo`}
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
                        `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for vitiligo treatment in homeopathy.`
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
                Frequently Asked Questions About Vitiligo Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Honest answers to common patient questions about vitiligo treatment in homeopathy, food myths, sun protection, and recovery timelines:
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
                Explore Connected Skin, Thyroid &amp; Hair Conditions
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Vitiligo often overlaps with thyroid health, hair pigment, and immune wellness. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormone Link</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand why doctors routinely check thyroid levels alongside autoimmune skin patches.
                </p>
              </Link>

              <Link
                href="/psoriasis-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Immune Skin</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Psoriasis Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how immune signals affect skin turnover and calm daily care steps.
                </p>
              </Link>

              <Link
                href="/eczema-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Comfort</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Eczema Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Compare smooth depigmented patches with dry itchy rashes and sensitive skin care.
                </p>
              </Link>

              <Link
                href="/treatments/alopecia"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hair Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Alopecia &amp; Patchy Hair Loss
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore autoimmune patchy hair care and scalp evaluation with verified doctors.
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
                  Learn calm stress habits since tense life events often trigger new patch spreading.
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
                  Browse skin, hormonal, respiratory, digestive, and chronic wellness pages on VitaHomeo.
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
                    href="https://www.niams.nih.gov/health-topics/vitiligo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Arthritis and Musculoskeletal and Skin Diseases (NIAMS): Vitiligo Guide
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/vitiligo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Vitiligo Symptoms, Causes and Treatment Overview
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
                Take a Calm Step Towards Honest, Patient Skin Care
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing vitiligo starts with protecting sun-sensitive patches, clearing up food myths, and working calmly with verified doctors.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore vitiligo treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person medical visit. Do not stop prescribed thyroid tablets or dermatology creams suddenly, and seek clinic care promptly for rapid spreading or eye discomfort.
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

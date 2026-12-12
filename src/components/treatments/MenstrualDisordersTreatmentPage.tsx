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
  Calendar,
  Sparkles,
  ExternalLink,
  HeartPulse,
  FileText
} from "lucide-react";

export function MenstrualDisordersTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for menstrual disorders treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is menstrual disorders treatment in homeopathy?",
      paragraphs: [
        "Menstrual disorders treatment in homeopathy looks at your full cycle pattern instead of just dulling cramps for a few hours. A doctor asks about bleeding days, clots, mood swings, headaches, sleep, and daily stress.",
        "Using those personal details, gentle oral remedies are selected to support calmer cycles over time. This works alongside warm rest, iron-rich foods, and routine gynecology checkups."
      ]
    },
    {
      q: "What counts as a normal monthly cycle length?",
      paragraphs: [
        "Most healthy cycles run between 21 and 35 days from the first day of one period to the start of the next. Bleeding usually lasts between 2 and 7 days without leaving you faint.",
        "Occasional 2-day shifts happen from travel or exams. Repeated gaps over 35 days, bleeding between periods, or soaking pads every hour need medical review."
      ]
    },
    {
      q: "Can homeopathy ease severe period cramps without upset stomach?",
      paragraphs: [
        "Gentle oral remedies do not irritate the stomach lining the way frequent painkillers sometimes do. Doctors match remedies to whether your pain feels sharp, bearing-down, or eases with warm heating pads.",
        "Keeping a warm water bag over your lower belly and staying hydrated also helps cramped muscles relax calmly."
      ]
    },
    {
      q: "Why do some women experience heavy menstrual bleeding with clots?",
      paragraphs: [
        "Heavy bleeding can stem from thin uterine lining shifts, uterine fibroids, thyroid imbalance, or missed ovulation. Passing large blood clots or feeling dizzy signals your body is losing iron fast.",
        "Always get a hemoglobin test, thyroid check, and pelvic ultrasound if bleeding suddenly turns heavy so real causes are never missed."
      ]
    },
    {
      q: "How long does homeopathic care for irregular periods usually take?",
      paragraphs: [
        "Menstrual hormones adjust slowly across consecutive cycles, so steady care takes patience. Many patients notice lighter PMS cramps or less bloating within 1 to 2 months.",
        "Regulating long-standing delayed cycles or heavy flow commonly takes 3 to 6 months of follow-ups. Keeping simple date notes on your phone helps track steady gains."
      ]
    },
    {
      q: "Are homeopathic remedies helpful for mood swings and PMS headaches?",
      paragraphs: [
        "Premenstrual syndrome brings breast tenderness, sad moods, irritability, and water retention days before bleeding starts. Because homeopathic case-taking covers emotional shifts, remedies target both mood and body pain.",
        "Cutting salty packaged snacks and getting light walks before your period date also reduces puffiness and bloating."
      ]
    },
    {
      q: "Is spotting between periods something I should check?",
      paragraphs: [
        "Yes, light bleeding mid-cycle can happen around ovulation in some women, or from cervical irritation, polyps, or hormone pills. Repeated mid-cycle spotting should never be ignored.",
        "Share the exact timing and color of any spotting during your doctor call, and complete recommended pelvic exams in person."
      ]
    },
    {
      q: "Can fibroids or PCOD cause menstrual disorders?",
      paragraphs: [
        "Yes, benign uterine fibroids often bring heavy painful periods, while PCOD commonly causes skipped or delayed cycles. You can read more on our PCOS / PCOD care page.",
        "Both conditions need proper ultrasound diagnosis first so your doctor chooses safe, tailored guidance."
      ]
    },
    {
      q: "Should I stop prescribed iron tablets or thyroid medicine during homeopathy?",
      paragraphs: [
        "No, never stop iron supplements, thyroid pills, or prescribed gynecology medicines suddenly on your own. Iron protects your strength when monthly bleeding runs heavy.",
        "Share your full medicine list with our VitaHomeo doctor so all support fits together safely."
      ]
    },
    {
      q: "When does period pain or bleeding need urgent hospital care?",
      paragraphs: [
        "Seek urgent medical help if you soak through a pad every hour for two straight hours, pass very large clots with dizziness, or faint.",
        "Sudden severe one-sided lower belly pain, fever, foul discharge, or unexpected bleeding after menopause also requires immediate hospital review."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy",
        "name": "Menstrual Disorders Treatment in Homeopathy: Cramps, Cycles and Daily Care",
        "description": "Looking for menstrual disorders treatment in homeopathy? Learn about period cramps, heavy bleeding, late cycles, and consult verified doctors at VitaHomeo.",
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
            "name": "Menstrual Disorders",
            "alternateName": ["Dysmenorrhea", "Menorrhagia", "Irregular Periods", "PMS"],
            "code": {
              "@type": "MedicalCode",
              "code": "N92.6",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Iron-Rich Nutrition, Warm Rest & Cycle Tracking"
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
        "dateModified": "2026-12-12",
        "lastReviewed": "2026-12-12"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Menstrual Disorders Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Menstrual Disorders Treatment in Homeopathy</span>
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
                  Cycle &amp; Women&apos;s Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Menstrual Disorders Treatment in Homeopathy: Cramps, Cycles and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Ease Period Cramps, Balance Flow Naturally, and Support Steady Monthly Cycles
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Menstrual disorders treatment in homeopathy helps women manage painful cramps, heavy bleeding, and irregular periods with steady personal care. Missing college or work days every month because of backaches and nausea drains your routine.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here you can read plain answers about why monthly cycles shift, common period problems, and gentle comfort habits at home. You can also consult verified doctors online at VitaHomeo.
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
                  src="/treatments/menstrual-disorders/menstrual-disorders-treatment-homeopathy-consultation.jpg"
                  alt="Indian woman having a calm online video consultation for menstrual disorders treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Discussing cycle dates, cramps, heavy flow, and hormone balance calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT ARE MENSTRUAL DISORDERS? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Cycle Rhythm Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How a Normal Period Works and Why Cycles Go Off Track
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Every month, signals from your brain tell the ovaries to release estrogen and progesterone. Those hormones build up a soft uterine lining and shed it smoothly when pregnancy does not happen.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained by{" "}
              <a
                href="https://medlineplus.gov/menstruation.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                NIH MedlinePlus Menstruation Guide
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , tiny shifts in stress, thyroid levels, nutrition, or uterus health can speed up or delay that rhythm.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              When uterine muscles squeeze tightly to shed the lining, sharp cramps show up. Listening to cycle changes early protects your iron stores and daily strength.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Calendar className="w-5 h-5 text-brand" />
                  Hormone Timing
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Estrogen and progesterone balance decides whether bleeding arrives cleanly every month.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Prostaglandin Cramps
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  High local muscle signals squeeze the womb harder, triggering tummy and back spasms.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Iron &amp; Energy Loss
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Long or heavy bleeding drains hemoglobin gradually, leaving you pale and dizzy.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: COMMON TYPES OF MENSTRUAL DISORDERS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Conditions</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types of Menstrual Problems
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Period trouble feels different from one person to another. As outlined in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/periods/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Periods Overview
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , four main concerns appear most often.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  PAINFUL CRAMPS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Dysmenorrhea (Severe Cramps)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Throbbing aches across the lower belly, thighs, or lower back start right before or during flow. Some women also feel nauseous, loose-boweled, or exhausted on day one.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Cramps worsening year after year in adulthood should always be checked with a scan for fibroids or endometriosis.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  HEAVY BLEEDING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Menorrhagia (Heavy or Long Flow)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Periods lasting longer than 7 days, needing double pads, or passing large clots leave many women weak and short of breath from low iron.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Fibroids, polyps, or thyroid imbalances often sit behind heavy flow and improve when properly identified.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  SKIPPED OR LATE CYCLES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Irregular or Absent Periods
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Cycles arriving under 21 days or stretching past 45 days show ovulation is unsteady. Weight swings, thyroid trouble, or early perimenopause often contribute.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  See related hormone details on our{" "}
                  <Link href="/pcos-pcod-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                    PCOS / PCOD page
                  </Link>{" "}
                  and{" "}
                  <Link href="/treatments/menopause" className="text-brand underline hover:text-brand-dark font-semibold">
                    menopause guide
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  PRE-PERIOD FLARES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Premenstrual Syndrome (PMS &amp; PMDD)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Sore breasts, swollen fingers, sudden tearfulness, anger, and food cravings hit 5 to 10 days before bleeding and vanish once flow begins.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  If monthly sadness or worry feels overwhelming, read our{" "}
                  <Link href="/treatments/anxiety" className="text-brand underline hover:text-brand-dark font-semibold">
                    anxiety support guide
                  </Link>{" "}
                  and speak with a doctor.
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
                Common Period Symptoms and Everyday Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Noticing patterns across two or three months makes diagnosis far clearer. Most patients report several common symptoms and triggers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Lower Belly & Back Spasms", desc: "Cramping pain pulling down into thighs during the first two flow days." },
                { title: "Large Blood Clots", desc: "Passing clots larger than a coin or soaking pads every couple of hours." },
                { title: "Unpredictable Dates", desc: "Cycles jumping from 20 days one month to 50 days the next." },
                { title: "Low Iron Tiredness", desc: "Weakness, dizziness on standing, pale eyelids, and hair shedding." },
                { title: "Bloating & Breast Tenderness", desc: "Water weight, tight clothes, and sore chest days before bleeding starts." },
                { title: "Nausea & Headaches", desc: "Hormone drop headaches or stomach upset alongside heavy cramps." },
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
                Everyday Factors That Disrupt Monthly Cycles
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>High Stress &amp; Late Nights:</strong> Cortisol stress signals pause ovulation quickly. See <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care</Link>.</p>
                <p>&bull; <strong>Thyroid &amp; Iron Gaps:</strong> Both underactive and overactive thyroid alter period flow. Read <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark">thyroid support</Link>.</p>
                <p>&bull; <strong>Sudden Weight Drops or Crash Diets:</strong> Low body fuel switches off monthly hormone production temporarily.</p>
                <p>&bull; <strong>Excess Caffeine &amp; Salty Snacks:</strong> Heavy coffee and chips make PMS cramps and water bloating feel worse.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Red-Flag Signs That Need Urgent Hospital Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Visit a hospital quickly if bleeding soaks through pads every hour for two straight hours, or brings dizziness, faintness, or shortness of breath.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get checked urgently for sharp one-sided pelvic pain with fever, foul-smelling discharge, or unexpected bleeding after menopause.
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
                How Menstrual Disorders Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Menstrual disorders treatment in homeopathy studies the whole pattern of your cycle rather than giving every patient one routine pill. Your doctor takes time to listen carefully.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During consultation, the doctor notes whether cramps ease with warm packs, whether flow starts dark or heavy, and how stress or{" "}
              <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">poor sleep</Link> affect your mood before periods.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle constitutional remedies are chosen alongside iron-rich meals and regular checkups. Couples planning a family can also explore our{" "}
              <Link href="/treatments/fertility-support" className="text-brand underline hover:text-brand-dark font-semibold">
                fertility support guide
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Iron Tablets, Scans &amp; Hormone Medicines
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not drop prescribed thyroid medicines, iron-folic tablets, or doctor-prescribed hormonal therapy suddenly on your own. Complete pelvic ultrasound scans whenever advised.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share your latest hemoglobin report, thyroid test, and medicine bottles during your VitaHomeo visit for safe, coordinated guidance.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY COMFORT & NUTRITION HABITS (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps for Calmer, Healthier Periods
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Warmth, gentle stretching, and rebuilding iron stores keep cycle week much easier. Small daily habits back up steady medical care.
              </p>
            </div>

            {/* Habit 1: Warm Comfort & Tracking */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Warm Belly Comfort, Herbal Teas, and Cycle Notes
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Gentle warmth loosens tight womb muscles and eases back cramps smoothly on heavy days. Keeping quick notes helps spot patterns fast.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Use a warm heating bag:</strong> Rest a soft hot water bag over your lower tummy for 15 minutes during cramps.</p>
                  <p>&bull; <strong>Sip warm ginger or ajwain tea:</strong> Calm herbal sips ease nausea and bloating better than icy drinks.</p>
                  <p>&bull; <strong>Do slow hip stretches:</strong> Child pose or knee-to-chest stretches loosen stiff lower back tightness.</p>
                  <p>&bull; <strong>Log every cycle calmly:</strong> Write start day, pad count, pain level, and mood shifts for doctor visits.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/menstrual-disorders/menstrual-disorders-warm-comfort-herbal-care.jpg"
                      alt="Morning sunlight on wooden bedside table with knitted hot water bag, ginger chamomile tea, and cycle tracking diary"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Warm compression, soothing ginger tea, and simple date notes support comfort across menstrual days.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Iron-Rich Home Nutrition */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Iron-Rich Home Meals, Hydration, and Steady Rest
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Each bleed uses iron and fluids that regular meals need to put back. Eating simple iron and vitamin C pairs rebuilds strength steadily.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/menstrual-disorders/menstrual-disorders-iron-rich-meals-nutrition.jpg"
                      alt="Sunlit flat-lay of palak greens, pomegranate beetroot salad, soaked dates, sesame seeds, and warm jeera water for period nutrition"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Leafy greens, pomegranate, dates, black sesame, and vitamin C help replace iron lost during bleeding.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Pair iron with vitamin C:</strong> Add fresh lemon juice over palak, chana, or poha so iron absorbs well.</p>
                  <p>&bull; <strong>Include wholesome period snacks:</strong> Soaked dates, almonds, pomegranate, and roasted sesame seeds nourish blood gently.</p>
                  <p>&bull; <strong>Cut salty packaged foods:</strong> Lower sodium and sugary tea during PMS week to calm swelling and mood dips.</p>
                  <p>&bull; <strong>Respect extra rest days:</strong> Give yourself an earlier bedtime during heavy bleeding days instead of pushing late.</p>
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
                How Online Menstrual Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Consulting a verified specialist online gives you calm, private time without hurried clinic queues.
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
                  Message our team about your period concerns and select a time slot that suits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Reports &amp; Dates</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Discuss recent ultrasound scans, hemoglobin or thyroid labs, and cycle history openly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Cycle Follow-Ups</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, iron-friendly food tips, and monthly check-in reviews.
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
              conditionLabel="menstrual disorders treatment in homeopathy"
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
                Frequently Asked Questions About Period Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to common questions about menstrual disorders treatment in homeopathy, cramps, heavy flow, and tests:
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
                Explore Connected Women&apos;s Health &amp; Hormone Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Monthly cycles connect closely with ovary balance, thyroid levels, stress, and fertility. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/pcos-pcod-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormone Balance</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  PCOS / PCOD Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn why insulin resistance delays ovulation and how steady meals bring cycles back.
                </p>
              </Link>

              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Endocrine Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how high or low thyroid levels trigger heavy periods or missed cycles.
                </p>
              </Link>

              <Link
                href="/treatments/fertility-support"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Reproductive Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Fertility Support Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore whole-person guidance around ovulation tracking and natural reproductive health.
                </p>
              </Link>

              <Link
                href="/treatments/menopause"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Life Stages</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Menopause Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Navigate perimenopause period shifts, hot flashes, and sleep comfort smoothly.
                </p>
              </Link>

              <Link
                href="/treatments/anxiety"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mood &amp; Calm</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Anxiety &amp; Emotional Wellness
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Spot how stress and premenstrual tension affect mood and daily restful sleep.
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
                  Browse women&apos;s health, skin, hair, digestive, and chronic wellness pages on VitaHomeo.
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
                    href="https://medlineplus.gov/menstruation.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH MedlinePlus: Menstruation &amp; Period Health Overview
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/periods/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Periods, Cramps &amp; Heavy Flow Guide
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
                Take a Calm Step Towards Pain-Free, Steady Cycles
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Caring for your period starts with iron-rich meals, resting on heavy days, and talking openly with qualified doctors.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore menstrual disorders treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person gynecology visit. Do not stop prescribed thyroid or iron medicines suddenly, and seek urgent clinic care for very heavy bleeding or severe belly pain.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Rachamsetty Tejaswi, MD Homoeopathy, MSc Clinical Nutrition (Reg. No. 8809/H/2019)</span>
              <span>Last Medical Review: December 12, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

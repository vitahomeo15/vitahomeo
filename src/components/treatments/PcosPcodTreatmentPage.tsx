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
  Activity,
  Sparkles,
  ExternalLink,
  HeartPulse,
  FileText
} from "lucide-react";

export function PcosPcodTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for PCOS / PCOD treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is PCOS / PCOD treatment in homeopathy?",
      paragraphs: [
        "PCOS / PCOD treatment in homeopathy looks at your overall hormone rhythm rather than forcing one monthly bleed with short-term pills. A doctor notes cycle gaps, weight shifts, acne, hair thinning, sleep quality, and daily stress.",
        "Based on your whole story, gentle oral remedies are chosen to support natural ovulation over time. This care works best alongside balanced low-sugar meals, walking, and regular ultrasound checks."
      ]
    },
    {
      q: "What is the main difference between PCOD and PCOS?",
      paragraphs: [
        "Many doctors in India say PCOD when ovaries collect small immature eggs because of mild hormone imbalance. Everyday lifestyle changes often help mild PCOD settle smoothly.",
        "PCOS stands for Polycystic Ovary Syndrome, which involves deeper metabolic signals like insulin resistance and higher male hormones. Both respond to careful tracking and doctor review."
      ]
    },
    {
      q: "Can homeopathy bring back periods naturally without birth control pills?",
      paragraphs: [
        "Birth control pills create an artificial withdrawal bleed each month, while homeopathic care works gently to encourage your ovaries to release eggs on their own. Progress depends on age, weight, thyroid levels, and how long cycles were delayed.",
        "Never drop prescribed hormone pills overnight on your own. Share your full medicine history during consultation so any change stays planned and safe."
      ]
    },
    {
      q: "How does insulin resistance affect periods and weight in PCOS?",
      paragraphs: [
        "When body cells stop responding smoothly to insulin, extra insulin floats in your blood. High insulin signals the ovaries to produce excess testosterone instead of ripening eggs regularly.",
        "That shift triggers missed periods, stubborn tummy weight, and jawline pimples. Keeping refined sugar low and walking daily helps insulin work better."
      ]
    },
    {
      q: "How long does homeopathic care for PCOS / PCOD usually take?",
      paragraphs: [
        "Hormone cycles change gradually across menstrual months, so patience matters. Many women notice less bloating, calmer mood, or lighter skin breakouts within 8 to 12 weeks.",
        "Steadier cycle timing and improved egg release commonly take 4 to 8 months of regular follow-ups. Keep tracking dates in a simple phone calendar."
      ]
    },
    {
      q: "Does homeopathy also help with PCOS facial hair and stubborn chin acne?",
      paragraphs: [
        "Chin acne, oily skin, and unwanted coarse facial hair come from excess androgen hormones. As insulin balance and ovulation improve, skin oiliness often calms down too.",
        "Existing thick facial hairs grow slowly and fade less easily on remedies alone, so gentle grooming or dermatologist support can still be helpful."
      ]
    },
    {
      q: "Can women with PCOS still plan a healthy pregnancy later?",
      paragraphs: [
        "Yes, many women with PCOD or PCOS conceive naturally once egg release becomes regular. Managing weight, blood sugar, sleep, and thyroid numbers boosts fertility readiness.",
        "You can read more on our fertility support page or discuss pregnancy plans openly with your doctor."
      ]
    },
    {
      q: "Which blood tests and scans should I bring to my consultation?",
      paragraphs: [
        "Helpful basic reports include a pelvic ultrasound, thyroid profile (TSH, T3, T4), fasting blood sugar or HbA1c, and morning hormone tests if already done.",
        "If you do not have recent reports yet, talk to our doctor first so you only book tests you actually need."
      ]
    },
    {
      q: "What foods should I eat or skip with PCOS / PCOD?",
      paragraphs: [
        "Fill half your plate with fiber-rich vegetables, dal, paneer, eggs, sprouts, nuts, and whole grains. Fiber slows sugar absorption and prevents sudden insulin spikes.",
        "Cut back on sweet tea, packaged juices, bakery snacks, and deep-fried foods on most weekdays. Simple swaps stick far longer than strict crash diets."
      ]
    },
    {
      q: "When should someone with PCOD or PCOS see a doctor urgently?",
      paragraphs: [
        "Get checked promptly if you miss periods for more than 3 months straight, soak through pads hourly during heavy bleeding, or feel sharp one-sided lower belly pain.",
        "Sudden dizziness, severe hair loss, or darkening velvety neck skin also calls for quick in-person medical evaluation."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy",
        "name": "PCOS / PCOD Treatment in Homeopathy: Symptoms, Hormones and Daily Care",
        "description": "Looking for PCOS / PCOD treatment in homeopathy? Learn about irregular periods, hormone balance, simple daily habits, and consult verified doctors at VitaHomeo.",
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
            "name": "Polycystic Ovary Syndrome (PCOS / PCOD)",
            "alternateName": ["PCOS", "PCOD", "Polycystic Ovarian Disease"],
            "code": {
              "@type": "MedicalCode",
              "code": "E28.2",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Low-GI Nutrition, Daily Movement & Sleep Hygiene"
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
        "@id": "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy#breadcrumbs",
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
            "name": "PCOS / PCOD Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">PCOS / PCOD Treatment in Homeopathy</span>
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
                  Women&apos;s Health &amp; Hormones
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                PCOS / PCOD Treatment in Homeopathy: Symptoms, Hormones and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Support Natural Menstrual Cycles, Steady Blood Sugar, and Everyday Energy
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                PCOS / PCOD treatment in homeopathy helps women manage late periods, sudden acne, and hormone swings with steady personal care. Waiting months for a cycle or feeling tired every afternoon can quietly disrupt your routine.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you can learn in plain words how hormone signals shift, what food and movement habits help most, and when to get scanned. You can also consult verified doctors online at VitaHomeo.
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
                  src="/treatments/pcos-pcod/pcos-pcod-treatment-homeopathy-consultation.jpg"
                  alt="Indian woman having a calm online video consultation for PCOS / PCOD treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Reviewing cycle dates, ultrasound reports, and hormone balance calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS PCOS / PCOD? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Hormone Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Happens Inside the Ovaries in PCOD and PCOS?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Each month, healthy ovaries ripen one tiny egg inside a fluid sac and release it on schedule. That ovulation step keeps your monthly periods regular and predictable.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As outlined by the{" "}
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                World Health Organization (WHO) PCOS Fact Sheet
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , hormone signals get thrown off balance in PCOS, leaving eggs unripe along the outer rim of the ovary.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              On an ultrasound scan, those paused sacs look like tiny water-filled pearls. They are simply immature follicles, never dangerous growths or cancer.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Activity className="w-5 h-5 text-brand" />
                  Missed Ovulation
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Hormone timing slips, so eggs pause early instead of releasing smoothly every month.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Higher Androgens
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Extra male-type hormones trigger chin breakouts, oily scalp skin, or coarse hair.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Insulin Sensitivity
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Sluggish sugar processing drives energy crashes and pushes ovaries to make excess oil.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: PATTERNS OF PCOS / PCOD ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Common Patterns</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Different Ways PCOD and PCOS Show Up
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Two women with PCOS can look completely different at the clinic. According to{" "}
                <a
                  href="https://medlineplus.gov/polycysticovarysyndrome.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NIH MedlinePlus PCOS Overview
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , doctors check four main patterns.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  MOST FREQUENT
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Insulin-Driven PCOS
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Strong sugar cravings after lunch, weight gain around the waist, and dark velvety lines around the neck point toward high insulin levels.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Checking fasting sugar early helps protect against future{" "}
                  <Link href="/diabetes-support" className="text-brand underline hover:text-brand-dark font-semibold">
                    type 2 diabetes risk
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  LEAN BODY TYPE
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Lean PCOS (Normal Weight)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  PCOS does not happen only in heavier bodies. Many slim women still experience 45-day cycle gaps, jawline breakouts, or ovary cysts on scans.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Here, care focuses on stress hormones, muscle strength, and balanced iron and vitamin levels rather than weight loss.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  STRESS &amp; SLEEP LINK
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Stress-Linked &amp; Post-Pill Flares
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Late-night screen habits, tough exams, or stopping hormone pills can briefly throw adrenal signals off track and delay ovulation.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Calming daily stress and fixing sleep hours helps settle periods cleanly. Check our{" "}
                  <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark font-semibold">
                    stress care page
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  SKIN &amp; THYROID OVERLAP
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Thyroid &amp; Androgen Overlap
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Low thyroid function often mimics or worsens PCOD by slowing metabolism, delaying cycles, and causing heavy hair shedding.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Review related signs on our{" "}
                  <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark font-semibold">
                    thyroid guide
                  </Link>{" "}
                  and{" "}
                  <Link href="/acne-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                    acne care page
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
                Common Signs and Habits That Worsen PCOS / PCOD
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting early clues helps you act before cycles vanish for months. Most patients notice a few overlapping symptoms and everyday triggers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Irregular or Skipped Periods", desc: "Cycles longer than 35 days, fewer than 8 periods a year, or unexpected spotting." },
                { title: "Stubborn Jawline Acne", desc: "Deep painful bumps along the chin, lower cheeks, and neck before cycles." },
                { title: "Unwanted Facial Hair", desc: "Darker hair growth on the upper lip, chin, sideburns, or lower tummy." },
                { title: "Scalp Hair Thinning", desc: "Widening central hair parting or extra hair on the pillow and brush." },
                { title: "Afternoon Fatigue & Weight", desc: "Sleepy slump after carb meals and hard-to-budge midsection weight." },
                { title: "Mood Shifts & Poor Sleep", desc: "Irritable weeks, anxious spells, and light broken sleep before late cycles." },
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
                Everyday Sparks Behind Hormonal Imbalance
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Sugary Drinks &amp; White Flour:</strong> Quick glucose spikes push insulin up and confuse egg maturation.</p>
                <p>&bull; <strong>Long Desk Hours:</strong> Sitting 8 to 10 hours daily drops muscle insulin uptake quickly.</p>
                <p>&bull; <strong>Midnight Bedtimes:</strong> Irregular sleep turns up cortisol stress hormones. See <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep care</Link>.</p>
                <p>&bull; <strong>Crash Starvation Diets:</strong> Skipping whole meals triggers rebound cravings and worsens <Link href="/treatments/hair-fall" className="text-brand underline hover:text-brand-dark">hair fall</Link>.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Warning Signs That Need Prompt Clinic Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                See a gynecologist in person soon if periods stop completely for over 3 months, or if sudden heavy bleeding fills pads every hour for several hours.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get examined urgently for sharp one-sided lower tummy pain with fever, faintness, or unexpected pregnancy concerns.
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
                How PCOS / PCOD Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              PCOS / PCOD treatment in homeopathy looks at your entire hormone rhythm instead of masking late dates with artificial bleeds. Your doctor listens to your full health story first.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your visit, the doctor reviews bleeding flow, cramps, food cravings, digestion, mood before cycles, and{" "}
              <Link href="/treatments/menstrual-disorders" className="text-brand underline hover:text-brand-dark">period patterns</Link>. They also check existing thyroid, blood sugar, and scan findings.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle constitutional remedies are paired with clear meal timing and daily movement goals. If you are planning a family later, read our{" "}
              <Link href="/treatments/fertility-support" className="text-brand underline hover:text-brand-dark font-semibold">
                fertility support guide
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Prescribed Hormone &amp; Thyroid Medicines
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not stop prescribed thyroid pills, metformin, or gynecologist hormone courses suddenly on your own. Sudden stops can trigger heavy irregular bleeding or metabolic swings.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Bring every prescription, vitamin pill, and scan sheet to your VitaHomeo visit so all doctors stay aligned on safe next steps.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY NUTRITION & LIFESTYLE ROUTINE (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps to Support Hormone Balance
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Small steady changes in meals, walking, and sleep act like daily medicine for ovaries. Combining healthy habits with doctor checkups builds lasting progress.
              </p>
            </div>

            {/* Habit 1: Low-GI Meals */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Eat Protein-First Low-GI Indian Home Meals
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Balanced plates keep blood sugar smooth after eating instead of flooding your bloodstream with insulin. You do not need expensive imported diet foods.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Pair carbs with protein:</strong> Eat dal, moong chilla, paneer, eggs, or curd with roti or rice every time.</p>
                  <p>&bull; <strong>Start meals with fiber:</strong> Have a small bowl of cucumber, carrots, or greens before eating starchy main dishes.</p>
                  <p>&bull; <strong>Add healthy seeds &amp; nuts:</strong> Soaked walnuts, flaxseeds, and pumpkin seeds support smooth hormone pathways.</p>
                  <p>&bull; <strong>Sip warm herbal tea:</strong> Plain spearmint or cinnamon-ginger tea makes a soothing sugar-free evening break.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/pcos-pcod/pcos-balanced-low-gi-nutrition-meal.jpg"
                      alt="Sunlit Indian low-GI meal with sprouted moong salad, whole-grain chilla, greens, walnuts, and spearmint herbal tea for PCOS nutrition"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Protein-rich home meals with greens, seeds, and herbal tea help keep insulin swings calm.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Movement & Sleep */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Gentle Strength, Brisk Walks, and Steady Sleep
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Moving active muscles burns sugar directly without heavy stress. Calm yoga and early bedtimes also protect reproductive hormone balance.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/pcos-pcod/pcos-gentle-yoga-sleep-stress-care.jpg"
                      alt="Peaceful sunlit home living corner with sage organic cotton yoga mat, water carafe, and green plant for daily PCOS movement and rest"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Steady morning stretches, 15-minute after-meal walks, and deep rest soothe stress hormones naturally.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Walk after meals:</strong> Even 15 minutes of gentle walking after dinner lowers post-meal blood sugar nicely.</p>
                  <p>&bull; <strong>Practice pelvic yoga &amp; strength:</strong> Light squats, butterfly pose, and bodyweight stretches improve muscle insulin uptake.</p>
                  <p>&bull; <strong>Keep fixed sleep times:</strong> Going to sleep before 11:00 PM helps quiet nighttime cortisol hormone spikes.</p>
                  <p>&bull; <strong>Track periods calmly:</strong> Log start dates, cramps, and skin flares in a simple diary for follow-ups.</p>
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
                How Online PCOS / PCOD Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Talking with a verified practitioner from home gives you unhurried privacy without rushed clinic waiting rooms.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">01</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Explore Verified Doctors</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Check medical degrees, council registration numbers, languages, and clinical experience.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">02</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Book via WhatsApp</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Message our team with your menstrual concern and choose a time slot that suits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Scans &amp; Cycle Notes</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Discuss ultrasound scans, thyroid or sugar labs, and cycle dates privately during your call.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, meal habits, and regular cycle tracking follow-ups.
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
              conditionLabel="PCOS / PCOD treatment in homeopathy"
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
                Frequently Asked Questions About PCOS / PCOD Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Plain answers to everyday questions about PCOS / PCOD treatment in homeopathy, periods, diet, and medical scans:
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
                Explore Connected Hormone, Skin &amp; Metabolic Conditions
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                PCOS often connects with thyroid balance, acne breakouts, blood sugar, and hair health. Read these VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormones</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Check how slow thyroid numbers overlap with late cycles, fatigue, and weight gain.
                </p>
              </Link>

              <Link
                href="/acne-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Acne Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn gentle face-wash routines and hormone-friendly tips for stubborn jawline pimples.
                </p>
              </Link>

              <Link
                href="/treatments/menstrual-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Cycle Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Menstrual Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Read plain guidance on painful cramps, heavy bleeding, and irregular monthly cycles.
                </p>
              </Link>

              <Link
                href="/diabetes-support"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Metabolic Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Diabetes Care &amp; Insulin Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore practical low-GI food habits since insulin sensitivity directly drives PCOD flares.
                </p>
              </Link>

              <Link
                href="/treatments/hair-fall"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hair Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Hair Fall &amp; Thinning Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand hormone-linked hair shedding, iron checks, and gentle scalp nutrition.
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
                  Browse women&apos;s health, skin, hair, chronic care, and child wellness pages on VitaHomeo.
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
                    href="https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    World Health Organization (WHO): Polycystic Ovary Syndrome Fact Sheet
                  </a>
                </li>
                <li>
                  <a
                    href="https://medlineplus.gov/polycysticovarysyndrome.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH MedlinePlus: Polycystic Ovary Syndrome (PCOS) Symptoms &amp; Diagnosis Overview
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
                Take a Calm Step Towards Balanced Cycles &amp; Better Energy
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing PCOD and PCOS starts with simple home meals, daily walks, and working patiently with qualified doctors.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore PCOS / PCOD treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person gynecology visit. Do not stop prescribed thyroid or hormone medicines suddenly, and seek urgent clinic care for severe belly pain or heavy bleeding.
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

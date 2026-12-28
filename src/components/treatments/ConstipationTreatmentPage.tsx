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

export function ConstipationTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for Constipation Relief treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is Constipation Relief treatment in homeopathy?",
      paragraphs: [
        "Constipation relief treatment in homeopathy looks at your stool dryness, morning urge timing, water intake, and stress habits instead of giving a harsh purge pill. A doctor studies the full pattern behind sluggish bowels.",
        "Using those details, gentle oral remedies are matched to support natural gut muscle movement. Daily fiber balance, plain fluids, and better toilet posture work alongside the prescription."
      ]
    },
    {
      q: "Are homeopathic remedies for constipation habit-forming?",
      paragraphs: [
        "No, individualized homeopathic remedies do not rely on chemical gut irritation or harsh purgative herbs. They aim to support steady bowel rhythm without making the colon lazy over time.",
        "Always check any strong store-bought laxative powders or herbal teas with your doctor first, because daily stimulant laxatives often cause dependency if overused."
      ]
    },
    {
      q: "How many bowel movements per week count as normal?",
      paragraphs: [
        "Healthy bowel habits vary widely from person to person. Passing soft stools anywhere from three times a day to three times a week without pain or straining is generally normal.",
        "Constipation usually means fewer than three bowel movements a week, hard pellet-like stools, painful straining, or feeling like the lower bowel never empties fully."
      ]
    },
    {
      q: "Why do stools stay hard even when I eat salads?",
      paragraphs: [
        "Eating dry bran, raw salads, or psyllium husk without enough water makes fiber clump inside the large intestine like dry sponges. That can trap gas and harden stools further.",
        "Pair cooked vegetables, oats, soaked prunes, or chia seeds with steady water glasses spread across the morning and afternoon so stools stay moist."
      ]
    },
    {
      q: "Can thyroid problems or iron tablets cause chronic constipation?",
      paragraphs: [
        "Yes, an underactive thyroid gland slows down body metabolism and gut muscle waves across the whole colon. Iron supplements, calcium tablets, and some blood pressure medicines also dry stools.",
        "Never stop prescribed thyroid, iron, or blood pressure pills on your own. Share every tablet and recent TSH report during consultation so care stays safe."
      ]
    },
    {
      q: "How does a simple bathroom footstool help you pass stools?",
      paragraphs: [
        "When you sit flat on a modern western toilet, a muscle loop bends the lower rectum slightly closed. Raising your feet 6 to 8 inches on a small stool relaxes that muscle right away.",
        "Leaning gently forward with elbows near your knees mimics a natural squat and lowers straining pressure on anal veins."
      ]
    },
    {
      q: "Is homeopathic constipation care safe for young children or seniors?",
      paragraphs: [
        "Gentle oral remedies are widely used across children who hold back stools from toilet fear and older adults with slower gut transit. Every dose is adjusted carefully by a registered doctor.",
        "Before giving remedies to an infant, pregnant woman, or older adult with kidney or heart disease, confirm safety in a full medical consultation."
      ]
    },
    {
      q: "How long does constitutional care for sluggish bowels usually take?",
      paragraphs: [
        "Recent constipation from travel or low fluids often eases inside 2 to 4 weeks once water and daily routines settle. Long-standing sluggish bowels from years of laxatives take longer.",
        "Chronic cases commonly follow a 1 to 3 month plan with regular follow-ups to rebuild steady morning urges safely."
      ]
    },
    {
      q: "When is constipation an emergency or sign for hospital testing?",
      paragraphs: [
        "See a doctor promptly if you notice blood on toilet paper or mixed in stool, black tarry stools, sudden weight loss, or persistent anemia.",
        "New stubborn constipation starting after age 50, severe belly swelling, fever, or inability to pass gas alongside vomiting needs urgent medical care."
      ]
    },
    {
      q: "Can I book a VitaHomeo online consultation from anywhere in India?",
      paragraphs: [
        "Yes, VitaHomeo offers private 1-on-1 video and audio consultations across India with state-registered doctors. You receive a clear digital prescription and tailored meal routine on WhatsApp."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/constipation#webpage",
        "url": "https://www.vitahomeo.com/treatments/constipation",
        "name": "Constipation Relief Treatment in Homeopathy: Daily Habits, Causes & Safe Care",
        "description": "Looking for Constipation Relief treatment in homeopathy? Learn common triggers, gentle fiber and water habits, safe toilet posture, and consult doctors at VitaHomeo.",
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
            "name": "Constipation",
            "alternateName": ["Chronic Constipation", "Functional Constipation", "Sluggish Bowels"],
            "code": {
              "@type": "MedicalCode",
              "code": "K59.0",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Individualized Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Gradual Soluble Fiber, Hydration, Footstool Posture & Morning Walk"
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
        "dateModified": "2026-12-27",
        "lastReviewed": "2026-12-27"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/treatments/constipation#faq",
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
        "@id": "https://www.vitahomeo.com/treatments/constipation#breadcrumbs",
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
            "name": "Constipation Relief Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/constipation"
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
            <span className="text-ink dark:text-white font-bold">Constipation Relief Treatment in Homeopathy</span>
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
                  Bowel Comfort &amp; Gut Rhythm
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Constipation Relief Treatment in Homeopathy: Daily Habits, Causes &amp; Safe Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Ease Straining, Soften Hard Stools, and Rebuild Natural Morning Urges
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Constipation relief treatment in homeopathy focuses on regular, strain-free bowel movements through personal case review and calm daily habits.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you will learn why stools dry out, simple fiber and water pairings, footstool toilet posture, urgent red flags, and how to consult verified VitaHomeo doctors online.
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
                Online Consultations | Non-Habit-Forming Focus | Verified Doctors | Honest Care
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/constipation/constipation-relief-treatment-homeopathy.svg"
                  alt="Diagram showing sluggish dry bowel transit versus smooth hydrated bowel flow and VitaHomeo consultation checklist"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Bowel Rhythm Overview: Moving from hard dry straining to hydrated morning regularity.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT CAUSES CONSTIPATION? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Digestion Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Does the Large Bowel Let Stools Dry Out?
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
              <p>
                As digested food moves down your large intestine (colon), the gut wall absorbs leftover water and salt back into your bloodstream while muscle waves push waste forward.
              </p>
              <p>
                When those muscle waves slow down or you ignore a bathroom urge during a busy morning rush, waste sits in the colon longer. More water gets pulled out, turning stools hard, dry, and painful to pass.
              </p>
              <p>
                Sometimes sluggish bowels sit alongside gas and cramping from <Link href="/treatments/ibs" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">IBS</Link> or upper fullness like <Link href="/treatments/acidity-gerd" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">acidity and GERD</Link>.
              </p>
              <p>
                Other times, checking <Link href="/treatments/thyroid-disorders" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">thyroid hormone levels</Link> or reviewing daily medicines explains why stools turned stubborn in the first place.
              </p>
              <p className="text-sm text-muted-text dark:text-[#8ba389]">
                Reference overview:{" "}
                <a
                  href="https://www.niddk.nih.gov/health-information/digestive-diseases/constipation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand font-semibold underline inline-flex items-center gap-1"
                >
                  NIH NIDDK Constipation Guide <ExternalLink className="w-3.5 h-3.5" />
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: COMMON SYMPTOMS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Symptom Clues</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Everyday Signs of Ongoing Constipation
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                People often think constipation only means skipping days. Even daily trips can count if stools stay lumpy or need heavy pushing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Under Three Stools a Week",
                  text: "Going several days without any urge or feeling backed up after heavy meals points to slower colonic transit."
                },
                {
                  title: "Dry, Lumpy or Pellet Stools",
                  text: "Passing small hard marbles or dry cracked stools (Bristol types 1 and 2) usually signals low gut moisture or missed signals."
                },
                {
                  title: "Painful Straining on Toilet",
                  text: "Holding your breath and pushing hard strains rectal veins and can lead to painful anal fissures or bleeding piles."
                },
                {
                  title: "Incomplete Emptying Feeling",
                  text: "Standing up feeling like stool is still stuck low down often brings repeated quick trips that pass little or nothing."
                },
                {
                  title: "Bloating & Tight Lower Belly",
                  text: "Trapped stool blocks gas behind it, creating a heavy dull ache below the navel and tight waistbands by evening."
                },
                {
                  title: "Poor Appetite & Head Heaviness",
                  text: "Many people lose breakfast appetite, notice a coated tongue, or wake up sluggish after days without clear emptying."
                }
              ].map((item) => (
                <div
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-3"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                    <h3 className="font-bold text-ink dark:text-white text-lg font-display">{item.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: EVERYDAY DRIVERS & TRIGGERS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Hidden Triggers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Why Do Bowels Turn Sluggish in Daily Life?
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Most constipation comes from small daily habits piling up over months, though certain medicines and hormone shifts play a clear part too.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <Flame className="w-5 h-5 text-brand" />,
                  heading: "Low Water & Refined Flour Diet",
                  desc: "Living on white bread, maida biscuits, tea, and fried snacks leaves very little soft bulk for the colon to push cleanly."
                },
                {
                  icon: <AlertTriangle className="w-5 h-5 text-brand" />,
                  heading: "Ignoring the Morning Toilet Signal",
                  desc: "Holding back during office commutes or school runs teaches the rectum to dull its own urge signal over time."
                },
                {
                  icon: <HeartPulse className="w-5 h-5 text-brand" />,
                  heading: "Medicines & Slow Thyroid",
                  desc: "Iron pills, calcium tablets, opioid painkillers, aluminum antacids, pregnancy hormones, and low thyroid levels all slow gut movement."
                },
                {
                  icon: <Sparkles className="w-5 h-5 text-brand" />,
                  heading: "Long Desk Hours & Harsh Laxatives",
                  desc: "Sitting all day plus taking nightly senna or stimulant churans weakens natural bowel contractions once those pills wear off."
                }
              ].map((card) => (
                <div
                  key={card.heading}
                  className="p-6 sm:p-7 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center shrink-0">
                      {card.icon}
                    </div>
                    <h3 className="font-bold text-ink dark:text-white text-lg font-display">{card.heading}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm text-muted-text dark:text-[#8ba389]">
              Clinical self-care guide:{" "}
              <a
                href="https://www.nhs.uk/conditions/constipation/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold underline inline-flex items-center gap-1"
              >
                UK NHS Constipation Causes &amp; Relief Advice <ExternalLink className="w-3.5 h-3.5" />
              </a>
              .
            </p>
          </div>
        </section>

        {/* ================= SECTION 5: HOW HOMEOPATHIC CARE HELPS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Personal Care Approach</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Constipation Relief Treatment in Homeopathy Works
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Constipation relief treatment in homeopathy looks at your body&apos;s unique pattern instead of forcing watery stools overnight with irritating purges.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  What a Doctor Reviews in Your Visit
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Whether you feel a clear urge that stalls, or go days with zero urge at all.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Stool dryness, alternating loose days, bloating, hemorrhoid pain, and gas timing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Daily water intake, desk sitting hours, sleep quality, stress, and current pills.</span>
                  </li>
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  Safe &amp; Realistic Expectations
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Remedies aim to support natural gut muscle tone rather than laxative dependence.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Never quit prescribed thyroid, iron, or doctor-ordered laxatives overnight without review.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Food fiber, water habits, and bathroom posture stay essential alongside every dose.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: VISUAL DIET & POSTURE GUIDES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Relief Steps</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Meals, Water &amp; Toilet Habits That Help
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Two gentle changes make the biggest difference for most people: pairing moisture with cooked fiber, and fixing how you sit on the toilet.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Guide 1: Fiber & Water */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/constipation/constipation-fiber-hydration-meals.svg"
                    alt="Chart comparing hydrating fiber foods like warm water, soaked prunes, oats, and cooked greens against dry maida snacks"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    1. Add Fiber Slowly Alongside Water
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Start mornings with one or two glasses of plain or warm water. Eat cooked greens, oats, ripe papaya, or 3 soaked prunes or figs gradually over the week.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Sudden giant scoops of dry wheat bran without extra fluids often worsen trapped gas. Steady water keeps soft bulk moving through the colon smoothly.
                  </p>
                </div>
              </div>

              {/* Guide 2: Posture & Routine */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/constipation/constipation-toilet-posture-routine.svg"
                    alt="Diagram showing footstool squat toilet posture, morning bowel timing, walking, and avoiding harsh laxative loops"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    2. Fix Sitting Angle &amp; Morning Rhythm
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Place a small stool under your feet so knees sit higher than hips, then lean gently forward. Do not sit scrolling phones on the toilet for 20 minutes.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Answer morning urges calmly after breakfast, walk 25 minutes daily, and cut back slowly on unprescribed harsh stimulant laxatives with doctor advice.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 7: RED FLAGS & CONSULTATION PREP ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            {/* Red Flags */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[#FFF8F6] dark:bg-[#231412] border border-red-200 dark:border-red-900/40 space-y-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0" />
                <h2 className="text-2xl font-extrabold text-ink dark:text-white font-display">
                  When to See a Doctor Urgently
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#e2c6c2] leading-relaxed">
                Online consultations cannot treat blocked bowels or hidden bleeding. Go to a clinic or hospital right away if any warning sign below appears:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#e2c6c2]">
                <li>• Red blood in stool, on tissue, or dark black tarry stools</li>
                <li>• Severe belly pain, tight swelling, nausea, or vomiting</li>
                <li>• Inability to pass any gas or stool for several days</li>
                <li>• Unexplained weight drop or persistent low blood hemoglobin</li>
                <li>• Brand-new stubborn constipation starting after age 50</li>
              </ul>
            </div>

            {/* Prep for Consultation */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-brand shrink-0" />
                <h2 className="text-2xl font-extrabold text-ink dark:text-white font-display">
                  What to Keep Ready for Your Visit
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                A few simple notes help your VitaHomeo doctor spot hidden triggers quickly during your online consultation:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                <li>• How many days pass between stools and how dry or hard they feel</li>
                <li>• Current iron, calcium, thyroid, antacid, or laxative names</li>
                <li>• Any recent TSH, CBC (hemoglobin), blood sugar, or scan reports</li>
                <li>• Any history of bleeding piles (hemorrhoids) or anal fissure pain</li>
                <li>• Your daily wake-up time, water glasses, and main meal schedule</li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= SECTION 8: MEET VERIFIED DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Specialists</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Consult Verified VitaHomeo Doctors Online
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Book a private video or audio consultation with registered homeopathic doctors who review your diet, medicines, and bowel history carefully.
              </p>
            </div>

            <RandomTreatmentDoctors
              conditionLabel="Constipation relief treatment in homeopathy"
              cardTone="white"
            />
          </div>
        </section>

        {/* ================= SECTION 9: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Common Questions</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Constipation Relief
              </h2>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] p-6 open:border-brand/40 transition-colors"
                >
                  <summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-bold text-ink dark:text-white text-base sm:text-lg font-display">
                    <span>{faq.q}</span>
                    <ChevronDown className="w-5 h-5 text-brand shrink-0 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="pt-4 mt-4 border-t border-line-custom/60 dark:border-[#1d2a1a] space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    {faq.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 10: RELATED CARE & EXTERNAL SOURCES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Explore Related Care</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white font-display">
                Related Digestive, Thyroid &amp; Daily Wellness Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  See how constipation-predominant IBS causes bloating and cramps alongside sluggish stools.
                </p>
              </Link>

              <Link
                href="/treatments/acidity-gerd"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Upper Gut</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Acidity &amp; GERD Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Ease sour burps and upper fullness that often accompany backed-up digestion.
                </p>
              </Link>

              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Metabolism</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Check why low thyroid levels slow metabolism and cause dry skin plus constipation.
                </p>
              </Link>

              <Link
                href="/treatments/ulcerative-colitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Colon Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Ulcerative Colitis Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand inflammatory bowel warning signs and safe colon monitoring alongside GI care.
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
                  Calm tense workday routines and rushed travel schedules that stall normal bowel urges.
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
                  All Treatment Guides
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Browse digestive, hormonal, skin, respiratory, child health, and wellness guides.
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
                    href="https://www.niddk.nih.gov/health-information/digestive-diseases/constipation"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Diabetes and Digestive Diseases (NIDDK): Constipation Overview
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/constipation/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Constipation Causes, Diet &amp; Self-Help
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
                Take a Calm Step Towards Easy Mornings &amp; Regular Digestion
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing constipation begins with plain water throughout the day, gentle cooked fiber, better sitting posture, and advice you can trust.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore Constipation Relief treatment in homeopathy with a verified doctor, book an online visit at VitaHomeo.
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
                VitaHomeo makes verified homeopathic consultations easier and more affordable across India.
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
              This guide gives general health education and does not replace an in-person doctor exam. Seek prompt medical care for blood in stool, unexplained weight drop, severe abdominal pain, or sudden constipation after age 50.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Arun Kumar, BEMS, MBEH</span>
              <span>Last Medical Review: December 27, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

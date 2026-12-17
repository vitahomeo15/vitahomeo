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

export function IbsTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for IBS (Irritable Bowel Syndrome) treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is IBS (Irritable Bowel Syndrome) treatment in homeopathy?",
      paragraphs: [
        "IBS (Irritable Bowel Syndrome) treatment in homeopathy looks at your gut and stress habits together instead of treating gas alone. A doctor asks when cramps strike, what foods bloat you, and how worry affects stools.",
        "Using those personal details, gentle oral remedies are chosen to calm sensitive bowel signals over time. This care works best alongside simple home meals, paced eating, and routine medical checkups."
      ]
    },
    {
      q: "Does IBS damage the intestines permanently like ulcers or IBD?",
      paragraphs: [
        "No, IBS does not cause bleeding ulcers, intestinal holes, or permanent tissue scarring inside your bowel wall. Routine colonoscopy scans usually look normal in IBS.",
        "The discomfort comes from sensitive gut nerves and irregular bowel muscle squeezing. Still, warning signs like blood in stool or weight loss always need clinic tests."
      ]
    },
    {
      q: "Why does mental stress trigger tummy cramps or morning urgency right away?",
      paragraphs: [
        "Your brain and digestive tract stay wired together through thousands of nerve endings. When exams, travel, or work tension spike stress signals, gut muscles suddenly tighten or speed up.",
        "That quick nerve reaction explains why calm people often need the toilet urgently right before stressful meetings or early morning journeys."
      ]
    },
    {
      q: "What is the difference between IBS-D, IBS-C, and mixed IBS?",
      paragraphs: [
        "Doctors group IBS by your main stool pattern over recent months. IBS-D brings frequent loose stools and sudden morning urges, while IBS-C causes hard stools and straining.",
        "Mixed IBS swings back and forth between constipation days and loose watery days, often accompanied by loud gas and lower belly cramping."
      ]
    },
    {
      q: "How long does homeopathic care for IBS usually take?",
      paragraphs: [
        "Sensitive gut habits calm down step by step with steady follow-ups. Many patients notice gentler gas, less afternoon bloating, and calmer morning bowel trips within 4 to 8 weeks.",
        "Long-standing alternating IBS commonly benefits from 3 to 6 months of personal care alongside trigger tracking and steady sleep."
      ]
    },
    {
      q: "What is a simple low-FODMAP meal check for Indian kitchens?",
      paragraphs: [
        "FODMAPs are natural food sugars that ferment quickly inside sensitive guts and create painful gas. Common Indian culprits include raw onions, excess garlic, rajma, apples, and plain milk.",
        "Doctors rarely ban everything forever. Instead, you gently test soft moong khichdi, cooked gourds, ripe bananas, and oats, then slowly bring back tolerated foods."
      ]
    },
    {
      q: "Can a stomach infection trigger IBS months later?",
      paragraphs: [
        "Yes, doctors call this post-infectious IBS. Even after food poisoning or a bad tummy bug clears up completely, bowel nerves can stay overly twitchy for months afterward.",
        "Tell your doctor if your bloating and irregular motions started right after an old episode of diarrhea or travel infection."
      ]
    },
    {
      q: "How can I tell IBS apart from celiac disease, lactose intolerance, or IBD?",
      paragraphs: [
        "Milk intolerance clears noticeably when dairy is paused, while celiac sensitivity shows on specific blood tests when gluten wheat is eaten.",
        "Inflammatory bowel diseases like ulcerative colitis often bring fever, anemia, or bloody mucus in stool. Doctors use stool and blood checks to tell them apart safely."
      ]
    },
    {
      q: "Should I stop prescribed gut tablets when starting homeopathy?",
      paragraphs: [
        "No, do not stop doctor-prescribed gut medicines, thyroid pills, or iron supplements suddenly on your own. Share every tablet and antacid bottle during your consultation.",
        "Gradual, safe adjustments keep stomach discomfort from flaring while you review progress with your doctor."
      ]
    },
    {
      q: "When do tummy cramps or diarrhea need urgent hospital care?",
      paragraphs: [
        "Get evaluated promptly if bowel trouble starts after age 50, wakes you out of deep sleep at night, or comes with bright red or black stool.",
        "Unexplained weight loss, persistent fever, vomiting, or family history of colon disease also requires prompt gastroenterologist review."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/ibs#webpage",
        "url": "https://www.vitahomeo.com/treatments/ibs",
        "name": "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy: Symptoms, Triggers and Daily Care",
        "description": "Looking for IBS (Irritable Bowel Syndrome) treatment in homeopathy? Learn about cramps, bloating, triggers, gentle diet habits, and consult doctors at VitaHomeo.",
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
            "name": "Irritable Bowel Syndrome (IBS)",
            "alternateName": ["IBS", "IBS-D", "IBS-C", "Mixed IBS"],
            "code": {
              "@type": "MedicalCode",
              "code": "K58.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Low-FODMAP Guided Eating, Hydration & Mind-Gut Stress Relief"
              }
            ]
          }
        ],
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Arun Kumar",
          "medicalSpecialty": "Homeopathic Medicine & Chronic Gut Care",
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
        "@id": "https://www.vitahomeo.com/treatments/ibs#faq",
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
        "@id": "https://www.vitahomeo.com/treatments/ibs#breadcrumbs",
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
            "name": "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/ibs"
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
            <span className="text-ink dark:text-white font-bold">IBS (Irritable Bowel Syndrome) Treatment in Homeopathy</span>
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
                  Digestive &amp; Gut-Brain Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                IBS (Irritable Bowel Syndrome) Treatment in Homeopathy: Symptoms, Triggers and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Calm Tummy Cramps, Ease Daily Bloating, and Steady Sensitive Gut Habits
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                IBS (Irritable Bowel Syndrome) treatment in homeopathy helps people manage tummy cramps, bloating, and unpredictable bowel habits with gentle personal care. Planning travel around the nearest washroom wears down confidence quickly.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here you can read plain facts on how gut-brain signals behave, food and stress triggers, and calm Indian meal habits. You can also consult verified doctors online at VitaHomeo.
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
                  src="/treatments/ibs/ibs-treatment-homeopathy-consultation.jpg"
                  alt="Indian adult having a calm online video consultation for IBS treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Discussing food triggers, bowel rhythm, and stress patterns privately from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS IBS? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Gut-Brain Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is IBS and Why Does the Stomach React So Fast?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Normally, smooth muscle waves push food quietly along your intestines without pain. Your gut nerves and brain talk back and forth every minute to keep meals moving at a calm pace.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained by the{" "}
              <a
                href="https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                NIH National Institute of Diabetes and Digestive Diseases (NIDDK)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , IBS occurs when gut nerves turn overly sensitive and muscle waves move either too quickly or too slowly.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Because tiny pockets of ordinary gas feel much sharper inside sensitive intestines, even a light meal can bring tight bloating, belly pain, or a sudden rush to the bathroom.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Activity className="w-5 h-5 text-brand" />
                  Sensitive Nerves
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Intestinal wall nerves feel mild gas stretching as sharp twisting cramps or tightness.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Irregular Speed
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Food moves through too fast during loose motions or drags slowly into hard constipation.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Brain-Gut Loop
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Tense weeks or skipped sleep tighten gut muscles within minutes without causing ulcers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: MAIN TYPES OF IBS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Types</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types and Patterns of IBS
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Every patient sits slightly differently on the bowel scale. As outlined in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS IBS Overview
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , four distinct patterns appear most often.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  IBS-D (LOOSE MOTIONS)
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Diarrhea-Predominant IBS
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Urgent watery or soft motions strike repeatedly right after waking up or soon after eating breakfast or drinking hot morning tea.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Lower belly cramps usually settle slightly right after passing stool, yet sudden urges make busy morning commutes stressful.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  IBS-C (HARD STOOLS)
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Constipation-Predominant IBS
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Dry pellet-like stools stay sluggish for several days, leaving heavy lower tummy fullness, bloating, and straining pain in the bathroom.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  See gentle fiber and hydration steps on our{" "}
                  <Link href="/treatments/constipation" className="text-brand underline hover:text-brand-dark font-semibold">
                    constipation care guide
                  </Link>{" "}
                  for added relief.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  IBS-M (ALTERNATING)
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Mixed Bowel Habits (Swinging Pattern)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Three days of incomplete dry motions swing suddenly into a morning of loose, urgent cramps and clear mucus in the stool.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Harsh over-the-counter laxatives or strong anti-diarrhea pills often make these pendulum swings feel even sharper.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  POST-INFECTION &amp; ACIDITY OVERLAP
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Post-Infection &amp; Acid Reflux Overlap
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Some patients develop steady IBS months after stomach flu or antibiotic courses, while others face sour burps and upper tummy burn too.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Compare upper stomach burning on our{" "}
                  <Link href="/treatments/acidity-gerd" className="text-brand underline hover:text-brand-dark font-semibold">
                    acidity &amp; GERD guide
                  </Link>{" "}
                  and{" "}
                  <Link href="/treatments/ulcerative-colitis" className="text-brand underline hover:text-brand-dark font-semibold">
                    ulcerative colitis page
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
                Common IBS Symptoms and Everyday Flare Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting what sets off cramps or bloating puts control back in your hands. Most patients recognize several common signs and sparks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Lower Belly Cramps", desc: "Aching or twisting pain across the lower tummy that shifts after passing gas or stool." },
                { title: "Visible Afternoon Bloating", desc: "Tight waistbands by evening as swallowed air and gas build up steadily." },
                { title: "Incomplete Bowel Feeling", desc: "Feeling like you need a second or third bathroom trip right after finishing." },
                { title: "Clear Mucus in Stool", desc: "Whitish gel-like mucus on motions during stressed weeks without fresh blood." },
                { title: "Sudden Post-Meal Urge", desc: "Rushing to the washroom within 20 minutes of eating heavy, oily, or spicy dishes." },
                { title: "Tiredness & Mood Strain", desc: "Daytime fatigue, food fear, and interrupted sleep caused by lingering belly discomfort." },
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
                Everyday Factors That Quietly Trigger IBS Flares
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Fermenting Foods &amp; Dairy:</strong> Heavy milk, raw onion, rajma, and wheat gluten bloat sensitive guts. See <Link href="/treatments/food-allergies" className="text-brand underline hover:text-brand-dark">food allergies</Link>.</p>
                <p>&bull; <strong>Work Stress &amp; Social Worry:</strong> Tight deadlines or travel anxiety tighten bowel muscles fast. Read <Link href="/treatments/anxiety" className="text-brand underline hover:text-brand-dark">anxiety support</Link>.</p>
                <p>&bull; <strong>Period Hormone Shifts:</strong> Many women notice looser stools or bloating right before monthly bleeding. Check <Link href="/treatments/pcos-pcod" className="text-brand underline hover:text-brand-dark">PCOS care</Link>.</p>
                <p>&bull; <strong>Rushed Meals &amp; Coffee:</strong> Skipping breakfast, gulping iced soda, or drinking strong coffee on an empty stomach.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Red-Flag Signs That Are NOT Normal IBS
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Visit a gastroenterologist promptly if you see bright red blood or tar-black color in stool, lose weight without dieting, or feel severe fever and vomiting.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get examined in person if bowel changes begin after age 50, wake you out of deep midnight sleep, or come with low hemoglobin anemia.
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
                How IBS (Irritable Bowel Syndrome) Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              IBS (Irritable Bowel Syndrome) treatment in homeopathy looks at both your tummy habits and your emotional triggers together. Instead of giving one harsh binding pill to everyone, your doctor listens to your exact story.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your call, the doctor notes whether cramps happen right after waking, what foods spark loud gas, and how job stress or{" "}
              <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">poor sleep</Link> affect morning urgency.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Mild oral remedies are chosen alongside practical Indian meal swaps and breathing relaxation. If tense work weeks trigger stomach loops, also read our{" "}
              <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark font-semibold">
                stress &amp; burnout guide
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Gut Tests, Thyroid Checks &amp; Medicines
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not skip basic stool tests, celiac screening, or gastroenterologist exams when red-flag symptoms exist. Never stop prescribed heart, thyroid, or gut tablets abruptly on your own.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share every antacid, probiotic, and prescription pill you use during your VitaHomeo consultation so care stays completely coordinated.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY FOOD & MIND-GUT HABITS (WITH VISUAL GUIDES) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps to Calm an Irritable Bowel
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Gentle cooking habits and slow eating give sensitive gut muscles calm predictability. Daily routine works hand in hand with doctor follow-ups.
              </p>
            </div>

            {/* Habit 1: Gentle Meals */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Cook Soft Home Meals and Spot Real Trigger Foods
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Starving yourself or banning twenty foods out of fear leaves you tired and undernourished. Calm home-cooked meals settle digestion gently.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Choose easy warm meals:</strong> Soft yellow moong khichdi, lauki, carrots, steamed rice, and oats are gentle on sensitive guts.</p>
                  <p>&bull; <strong>Chew slowly on time:</strong> Swallowing huge bites quickly traps extra air in the stomach and sets off afternoon bloating.</p>
                  <p>&bull; <strong>Trim high-gas triggers briefly:</strong> Notice whether raw onions, extra garlic, heavy cream, or fizzy sodas bother you over two weeks.</p>
                  <p>&bull; <strong>Use fresh probiotic curd or buttermilk:</strong> Small amounts of plain homemade curd help if dairy does not cause cramps.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/ibs/ibs-gentle-low-fodmap-home-meals.svg"
                      alt="Visual guide comparing soothing low-FODMAP Indian foods like moong khichdi and steamed gourds against high-gas IBS triggers"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Comparing soothing easy-to-digest Indian dishes with common gas and urgency triggers.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Mind-Gut Calm & Food Diary */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Belly Breathing, Walking, and a Simple 7-Day Food Log
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Calming your nervous system lowers bowel spasm frequency smoothly. Keeping a quick 7-day note turns random flare days into clear clues.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/ibs/ibs-mind-gut-calm-routine.svg"
                      alt="Illustrated 7-day IBS symptom diary alongside daily belly breathing, gentle walking, and warm jeera hydration habits"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      A short 1-week meal diary, slow belly breathing, and daily walking help quiet reactive gut nerves.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Practice slow belly breaths:</strong> Five minutes of long slow exhales before lunch switches digestion into calm mode.</p>
                  <p>&bull; <strong>Walk gently after meals:</strong> A 20-minute easy stroll helps trapped gas move comfortably and eases constipation sluggishness.</p>
                  <p>&bull; <strong>Sip warm jeera water:</strong> Drink water steadily across the day between meals instead of gulping large iced glasses.</p>
                  <p>&bull; <strong>Keep a 7-day gut diary:</strong> Write down meals, stool rhythm, and stress days before your VitaHomeo consultation.</p>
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
                How Online IBS Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Consulting a verified specialist from home gives you calm privacy without long travel or uncomfortable clinic waits.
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
                  Message our team about your digestive pattern and choose a time slot that fits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Notes &amp; Reports</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Discuss food triggers, stool reports, colonoscopy history, and stress habits openly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Get your digital prescription, simple meal tweaks, and regular follow-up check-ins.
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
              conditionLabel="IBS (Irritable Bowel Syndrome) treatment in homeopathy"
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
                Frequently Asked Questions About IBS Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Plain answers to everyday questions about IBS (Irritable Bowel Syndrome) treatment in homeopathy, low-FODMAP food, stress, and tests:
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
                Explore Connected Digestive, Food &amp; Calm Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Digestive health closely connects with stomach acidity, food sensitivities, anxiety, and sleep. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/acidity-gerd"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Upper Gut</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Acidity &amp; GERD Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn calm evening meal spacing and acid relief steps if heartburn hits with bloating.
                </p>
              </Link>

              <Link
                href="/treatments/constipation"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Bowel Rhythm</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Constipation Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore safe soluble fiber, water timing, and morning habits for dry sluggish stools.
                </p>
              </Link>

              <Link
                href="/treatments/ulcerative-colitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Differential Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Ulcerative Colitis Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how bleeding inflammatory bowel disease differs from non-bleeding IBS.
                </p>
              </Link>

              <Link
                href="/treatments/food-allergies"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Food Triggers</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Food Allergies Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Spot true immune food allergies vs everyday tummy gas and lactose intolerance.
                </p>
              </Link>

              <Link
                href="/treatments/anxiety"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mind-Gut Link</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Anxiety &amp; Emotional Wellness
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Calm the gut-brain loop when travel worries or exams set off morning bathroom rushes.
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
                  Browse digestive, chronic, skin, women&apos;s health, and mental wellness guides.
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
                    href="https://www.niddk.nih.gov/health-information/digestive-diseases/irritable-bowel-syndrome"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Diabetes and Digestive Diseases (NIDDK): IBS Overview
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/irritable-bowel-syndrome-ibs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Irritable Bowel Syndrome Symptoms &amp; Diet Guide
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
                Take a Calm Step Towards Calmer Meals &amp; Steady Digestion
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing IBS starts with soft home meals, spotting stress sparks, and getting clear medical advice you can trust.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore IBS (Irritable Bowel Syndrome) treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person gastroenterology visit. Do not stop prescribed gut or thyroid medicines suddenly, and seek urgent clinic care for bloody stools or weight loss.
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

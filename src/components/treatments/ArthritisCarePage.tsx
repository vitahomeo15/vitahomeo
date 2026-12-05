import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { doctors, Doctor } from "@/data/doctorsData";
import {
  Check,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Stethoscope,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  Activity,
  FileText,
  Clock,
  ExternalLink,
  Flame,
  Sun,
  Snowflake,
  Bone
} from "lucide-react";

export function ArthritisCarePage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for arthritis care treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is arthritis care treatment in homeopathy?",
      paragraphs: [
        "Arthritis care treatment in homeopathy looks at your whole health picture instead of only one painful knee or finger. A doctor asks about your morning stiffness, sleep, digestion, and whether cold or damp weather makes your joints ache.",
        "Based on those personal clues, the doctor picks gentle remedies to ease daily discomfort and help you stay active. It works best alongside regular medical checkups, healthy food, and light movement."
      ]
    },
    {
      q: "Can homeopathy cure arthritis completely?",
      paragraphs: [
        "No medical system can promise to grow back worn-out joint cartilage or cure every kind of arthritis forever. Osteoarthritis comes from long-term wear on the joint cushion, and rheumatoid arthritis involves your immune system.",
        "Good care aims to calm joint swelling, reduce pain flare-ups, and protect your movement over time. Staying honest about what treatment can and cannot do keeps you safe."
      ]
    },
    {
      q: "Can I stop my regular painkillers or arthritis drugs once I start homeopathy?",
      paragraphs: [
        "No, you should never stop prescribed arthritis drugs on your own. Sudden stops in medicines for rheumatoid arthritis or gout can let joint swelling flare back up and damage bones.",
        "Always share your current prescription list with both your regular doctor and your homeopathic doctor. Any change in your tablet dose should only happen under your primary doctor's guidance."
      ]
    },
    {
      q: "How can I tell osteoarthritis apart from rheumatoid arthritis?",
      paragraphs: [
        "Osteoarthritis usually hits weight-bearing joints like one knee or hip after years of daily use. The stiffness in the morning often fades within 20 or 30 minutes once you start walking around.",
        "Rheumatoid arthritis tends to affect matching joints on both sides of the body, like both wrists or both hands. The morning stiffness often lasts over an hour, and joints may feel warm and puffy."
      ]
    },
    {
      q: "Does cold or rainy weather really make joint pain worse?",
      paragraphs: [
        "Many people with stiff joints notice deeper aches right before rain or during winter mornings. Lower air pressure outside lets tissues around an already sensitive joint expand slightly, pressing on nerves.",
        "Cold air also makes muscles tighten up. When you speak with a homeopathic doctor, they note these weather changes carefully because that helps narrow down the right remedy for your case."
      ]
    },
    {
      q: "Is walking or exercise safe when my knees hurt?",
      paragraphs: [
        "Light, low-impact movement is one of the best habits for stiff joints. Gentle walking on flat ground, swimming, or slow leg stretches push fresh joint fluid across the cartilage cushion.",
        "Rest is still right when a joint is suddenly hot, red, and badly swollen. Once the sharp flare settles, starting slow movement keeps the muscles around your knees strong."
      ]
    },
    {
      q: "How long does homeopathic care for joint pain usually take?",
      paragraphs: [
        "Joint trouble builds up slowly over months or years, so steady relief also takes time. Many people start noticing easier morning movement or fewer flare days after 6 to 12 weeks of regular follow-ups.",
        "Long-standing cases often need 4 to 9 months of steady care and lifestyle adjustments. Your age, daily workload, and weight all shape how fast your joints settle down."
      ]
    },
    {
      q: "Which foods help calm swollen joints naturally?",
      paragraphs: [
        "Simple home foods like turmeric, ginger, leafy spinach, soaked walnuts, and fresh berries carry natural plant compounds that quiet joint irritation. Drinking enough plain water also helps keep joint tissues hydrated.",
        "Try to cut back on sugary drinks, deep-fried snacks, and heavy refined flour. If you have gout, your doctor may also ask you to limit red meat, organ meats, and beer."
      ]
    },
    {
      q: "When should I use heat and when should I use ice on a sore joint?",
      paragraphs: [
        "Warmth works well for dull, stiff joints first thing in the morning. A warm shower or heating pad for 15 minutes relaxes tight muscles and makes bending easier.",
        "An ice pack wrapped in a clean cloth is better when a joint looks puffy, feels hot to the touch, or throbs after extra walking. Cold helps bring sudden swelling down."
      ]
    },
    {
      q: "When does joint pain need urgent hospital care?",
      paragraphs: [
        "Most arthritis flares build up slowly, so sudden dramatic changes are a warning sign. Seek prompt medical care if one single joint turns bright red, very hot, and painful within hours alongside a fever.",
        "You should also see a doctor quickly if a fall stops you from putting weight on a leg, or if pain wakes you up every single night."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy",
        "name": "Arthritis Care Treatment in Homeopathy: Joint Pain, Symptoms and Daily Relief",
        "description": "Learn about arthritis care treatment in homeopathy, types of joint pain, early warning signs, safe daily habits, and online consultations with verified doctors at VitaHomeo.",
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
            "name": "Arthritis",
            "alternateName": ["Osteoarthritis", "Rheumatoid Arthritis", "Joint Pain"],
            "code": {
              "@type": "MedicalCode",
              "code": "M19.90",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Gentle Mobility Exercise & Anti-Inflammatory Diet"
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
        "dateModified": "2026-12-05",
        "lastReviewed": "2026-12-05"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Arthritis Care Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Arthritis Care Treatment in Homeopathy</span>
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
                  Joint Pain &amp; Mobility Support
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Arthritis Care Treatment in Homeopathy: Joint Pain, Symptoms and Daily Relief
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Gentle Support for Stiff Knees, Swollen Fingers, and Everyday Movement
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Arthritis care treatment in homeopathy helps people handle daily joint pain, swelling, and morning stiffness in a gentle way. Walking up stairs, opening jars, or getting out of bed should not feel like a daily battle.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here you can read plain facts about different types of arthritis, common warning signs, and safe food and exercise habits. You can also connect with verified homeopathic doctors online at VitaHomeo.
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
                Online Consultations | Verified Doctor Profiles | Digital Prescriptions | Honest Guidance
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/arthritis/arthritis-care-treatment-homeopathy-consultation.jpg"
                  alt="Adult patient having an online video consultation for arthritis care treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Homeopathic Consultation: Discussing joint pain history and morning stiffness calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS ARTHRITIS? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Joint Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Arthritis and Why Do Joints Hurt?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              A joint is the hinge where two bones meet, like your knees, hips, shoulders, and finger knuckles. A smooth, rubbery cushion called cartilage covers the ends of those bones so they glide without scraping.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Around every joint sits a thin sac filled with thick fluid that works like oil in a bicycle chain. Arthritis happens when that cartilage wears down or the joint lining gets swollen and irritated.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Without that smooth cushion, bones rub closer together and muscles tighten up to guard the sore spot. Knowing which kind of arthritis you have helps your doctor pick the safest plan.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Bone className="w-5 h-5 text-brand" />
                  Cartilage Cushion
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Smooth tissue absorbs shock every time you walk, bend, or climb steps.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Activity className="w-5 h-5 text-brand" />
                  Joint Fluid
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Natural fluid feeds the cartilage and keeps bends smooth during movement.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Flame className="w-5 h-5 text-brand" />
                  Swelling &amp; Stiffness
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Inflammation brings extra heat, fluid buildup, and morning tightness.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF ARTHRITIS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Conditions</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types of Arthritis People Face
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                More than 100 joint conditions fall under the word arthritis, as noted by the{" "}
                <a
                  href="https://www.niams.nih.gov/health-topics/arthritis-and-rheumatic-diseases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NIH National Institute of Arthritis (NIAMS)
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                . Four main types show up most often in clinics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  TYPE 1 &bull; WEAR &amp; TEAR
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Osteoarthritis (OA)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Osteoarthritis is the most widespread joint problem worldwide, according to the{" "}
                  <a
                    href="https://www.who.int/news-room/fact-sheets/detail/osteoarthritis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand underline hover:text-brand-dark font-semibold"
                  >
                    World Health Organization (WHO)
                  </a>
                  . It happens when joint cartilage slowly thins out from age, heavy lifting, or old sports injuries.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  It mostly hits knees, hips, neck, lower back, and thumb joints. Morning stiffness usually eases within 30 minutes, though knees may ache more by evening.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  TYPE 2 &bull; IMMUNE SWELLING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Rheumatoid Arthritis (RA)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  In rheumatoid arthritis, your body&apos;s own immune cells attack the soft lining around joints by mistake. Both hands, wrists, or feet often swell at the same time.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Morning stiffness lasts longer than 45 to 60 minutes, accompanied by tiredness or mild fever. Early treatment from a rheumatologist helps stop permanent joint damage.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  TYPE 3 &bull; URIC ACID CRYSTALS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Gout
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Gout develops when extra uric acid in the blood turns into sharp little crystals inside a joint. It often strikes the base of the big toe suddenly at night.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  The toe can turn bright red, hot, and so tender that even a bedsheet feels heavy. Water intake, diet changes, and uric-acid tracking keep flares away.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  TYPE 4 &bull; SKIN &amp; JOINT LINK
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Psoriatic Arthritis
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Some people who live with scaly skin patches from{" "}
                  <Link href="/treatments/psoriasis" className="text-brand underline hover:text-brand-dark font-semibold">
                    psoriasis
                  </Link>{" "}
                  later notice swollen fingers, toes, or sore heels. Nails can also show tiny pits or lifting.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Spotting skin and joint symptoms early lets doctors calm both areas before tendons stay sore.
                </p>
              </div>
            </div>

            {/* Quick Comparison Table */}
            <div className="rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-[#F8FAF7] dark:bg-[#141e14] overflow-hidden mt-4">
              <div className="p-5 sm:p-6 bg-white dark:bg-[#101c0f] border-b border-line-custom dark:border-[#1d2a1a]">
                <span className="text-xs font-bold text-brand uppercase tracking-wider">Side-by-Side Guide</span>
                <h3 className="text-xl font-bold text-ink dark:text-white font-display mt-1">
                  Quick Comparison of Arthritis Patterns
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/50 dark:bg-black/20 text-xs font-bold text-muted-text dark:text-[#8ba389] uppercase tracking-wider">
                      <th className="py-4 px-4 sm:px-6">Type</th>
                      <th className="py-4 px-4 sm:px-6">Usual Joints</th>
                      <th className="py-4 px-4 sm:px-6">Morning Stiffness</th>
                      <th className="py-4 px-4 sm:px-6">Main Pattern</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line-custom/60 dark:divide-[#1d2a1a]">
                    <tr>
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">Osteoarthritis</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Knees, hips, lower back, thumbs</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Under 30 minutes</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Worse after walking or climbing</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">Rheumatoid Arthritis</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Both wrists, fingers, ankles</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Over 45 to 60 minutes</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Warm swelling on both sides</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">Gout</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Big toe, ankle, midfoot</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Severe sudden night attacks</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Sudden redness, heat, sharp pain</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">Psoriatic Arthritis</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Fingers, toes, heels, spine</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">30 minutes or more</td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be]">Whole finger swells like a sausage</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: COMMON SYMPTOMS & WARNING SIGNS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Symptoms to Spot Early</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Early Signs of Arthritis and When to Call a Doctor
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Arthritis rarely shows up at full strength overnight. Most people notice small signs first, like a clicking knee or tight fingers while holding a cup.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Morning Joint Stiffness", desc: "Fingers, knees, or back feel locked up right after waking." },
                { title: "Swelling Around Joints", desc: "Puffy skin around knuckles or knees that feels tight when bent." },
                { title: "Grinding or Clicking", desc: "A rough grating feeling inside the knee on stairs." },
                { title: "Warmth or Redness", desc: "Joint skin feels hotter than nearby skin during active flares." },
                { title: "Smaller Range of Motion", desc: "Trouble squatting, kneeling, or closing your hand into a fist." },
                { title: "Daytime Tiredness", desc: "Feeling worn out easily when immune swelling stays active." },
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

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Red Flags That Need Fast Hospital Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Visit a doctor or emergency clinic the same day if a joint turns suddenly hot, bright red, and badly swollen along with a fever or chills. This can point to a joint infection.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get checked quickly if pain wakes you every night, or if you lose feeling or strength in your legs and arms.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: CAUSES & DIAGNOSIS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Causes &amp; Checkups</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Why Arthritis Happens and How Doctors Test It
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Joint wear rarely has just one cause. Age, family traits, old injuries, and extra body weight often work together over time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <h3 className="font-bold text-ink dark:text-white text-base font-display">1. Extra Weight on Knees</h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Every extra kilogram puts roughly four kilograms of press force across your knees when you climb stairs.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <h3 className="font-bold text-ink dark:text-white text-base font-display">2. Past Joint Injuries</h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Torn knee ligaments, sports twists, or old bone fractures can wear cartilage out years later.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <h3 className="font-bold text-ink dark:text-white text-base font-display">3. Related Health Conditions</h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  High sugar in{" "}
                  <Link href="/diabetes-support" className="text-brand underline hover:text-brand-dark">diabetes</Link>
                  {" "}or low hormone levels in{" "}
                  <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark">thyroid disorders</Link>
                  {" "}often stiffen joints and tendons.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <h3 className="font-bold text-ink dark:text-white text-base font-display">4. Long-Term Painkillers &amp; Blood Pressure</h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Taking strong pain pills every week can strain your stomach, kidneys, and{" "}
                  <Link href="/hypertension" className="text-brand underline hover:text-brand-dark">high blood pressure</Link>.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand" />
                Common Tests Your Doctor May Order
              </h3>
              <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                A physical joint check usually comes first, followed by simple tests to separate wear-and-tear from immune arthritis or gout:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                {[
                  { name: "Joint X-Ray", detail: "Checks joint gap and bone edges" },
                  { name: "ESR & CRP", detail: "Measures body inflammation" },
                  { name: "RF & Anti-CCP", detail: "Screens for Rheumatoid Arthritis" },
                  { name: "Serum Uric Acid", detail: "Checks risk of gout crystals" },
                ].map((test, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] text-center space-y-1">
                    <div className="text-sm font-bold text-ink dark:text-white">{test.name}</div>
                    <div className="text-xs text-muted-text dark:text-[#7f997c]">{test.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: ARTHRITIS CARE TREATMENT IN HOMEOPATHY ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Individualized Care</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Arthritis Care Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Arthritis care treatment in homeopathy does not hand out the same pill to every person with knee pain. Two people can carry the same X-ray report yet feel pain in totally different ways.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During a consultation, the doctor checks whether your joints hurt more on first movement, after long rest, or before rainstorms. They also ask about sleep, stress, appetite, and bowel habits to map your full pattern.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Many people choose homeopathic supportive care because remedies are mild on the stomach. Still, honest medical care comes first.
            </p>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules When Using Homeopathy Alongside Medical Care
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Homeopathy is used as supportive care for mild stiffness, daily comfort, and better sleep. It has not been proven to cure autoimmune arthritis or replace disease-modifying medicines prescribed by a rheumatologist.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Keep taking any prescribed gout or rheumatoid arthritis medicines unless your treating specialist advises a change based on fresh lab tests.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 7: DAILY HABITS, EXERCISE & FOOD (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Relief Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Habits to Protect Your Joints
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Small daily habits make a big difference in how your knees and hands feel next year. Focus on gentle motion, warm food, and smart rest.
              </p>
            </div>

            {/* Guide 1: Gentle Movement */}
            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Gentle Movement and Safe Stretching
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Cartilage does not have its own blood vessels. Slow bending and flat walking pump fresh joint fluid in and keep leg muscles strong.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Start slow for 10 minutes:</strong> Short morning walks on level ground warm up stiff hips and knees safely.</p>
                  <p>&bull; <strong>Try seated leg lifts:</strong> Straighten one knee slowly while sitting on a chair to build thigh support without joint pressure.</p>
                  <p>&bull; <strong>Respect sharp pain:</strong> Mild muscle stretch is fine, while sharp pinching means you should stop and rest.</p>
                  <p>&bull; <strong>Protect sleep posture:</strong> Rest well at night, or read our <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep support guide</Link> if aches keep you awake.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/arthritis/arthritis-joint-care-gentle-exercise.jpg"
                      alt="Older adults doing gentle knee and hand stretching exercises on yoga mats at home for arthritis joint relief"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Low-impact daily stretching keeps stiff knees flexible without heavy joint shock.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Guide 2: Anti-Inflammatory Kitchen Foods */}
            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Joint-Friendly Food on Your Plate
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  What you eat every day can either stir up joint swelling or help calm it down. Fresh home-cooked meals keep weight and inflammation lighter.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/arthritis/arthritis-anti-inflammatory-diet-foods.jpg"
                      alt="Anti-inflammatory arthritis diet plate with turmeric dal, spinach, broccoli, walnuts, berries, and ginger tea"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Everyday Indian plate: turmeric lentils, greens, broccoli, walnuts, and ginger tea support joint comfort.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Cook with turmeric and ginger:</strong> Both spices hold gentle natural compounds that soothe sore joint linings.</p>
                  <p>&bull; <strong>Add walnuts and flaxseeds:</strong> Plant omega fats help ease morning finger stiffness over time.</p>
                  <p>&bull; <strong>Eat colourful greens and berries:</strong> Spinach, broccoli, and seasonal fruits bring vitamins that protect joint tissue.</p>
                  <p>&bull; <strong>Cut sweet sodas and deep-fried foods:</strong> Excess sugar and stale oils feed body inflammation and add weight.</p>
                </div>
              </div>
            </div>

            {/* Guide 3: Warmth vs Cold */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-lg font-display">
                  <Sun className="w-5 h-5 text-amber-500" />
                  When to Use Heat
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                  Use a warm water bag or warm shower for 15 minutes on stiff morning joints. Gentle heat loosens tight muscles before you walk.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-lg font-display">
                  <Snowflake className="w-5 h-5 text-sky-500" />
                  When to Use Ice
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                  Place a cloth-wrapped ice pack for 10 to 15 minutes if a knee feels hot, throbbing, or freshly swollen after chores.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 8: HOW VITAHOMEO CONSULTATION WORKS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Online Consultation Steps</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Online Arthritis Consultation Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                When knees hurt, travelling across town to sit in a clinic waiting room is hard. VitaHomeo lets you speak with a verified doctor from your living room.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">01</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Check Doctor Profiles</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Read verified degrees, registration numbers, and clinic experience before booking.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">02</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Book on WhatsApp</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Message our team with your main joint concern and pick a time slot that fits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Private Video Call</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Share X-rays, blood reports, and current tablets directly with your doctor.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Clear Digital Plan</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Get your digital prescription, diet pointers, and follow-up review dates on your phone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 9: MEET OUR DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Specialists</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Consult Verified Doctors at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Every practitioner listed on VitaHomeo goes through ID and medical board registration checks. Read about our{" "}
                <Link href="/about" className="text-brand underline hover:text-brand-dark font-semibold">verification standards</Link> or open a doctor&apos;s full profile below.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((doc: Doctor) => (
                <div
                  key={doc.slug}
                  className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-brand/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden relative shrink-0 border border-line-custom dark:border-[#1d2a1a]">
                        <Image
                          src={doc.image}
                          alt={`${doc.name}, verified practitioner for arthritis care consultation at VitaHomeo`}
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
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-brand-dark dark:text-white bg-white dark:bg-black/30 border border-line-custom dark:border-[#1d2a1a] hover:bg-brand/10 transition-colors"
                    >
                      View Doctor Profile
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/917765991145?text=${encodeURIComponent(
                        `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for arthritis care treatment in homeopathy.`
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

        {/* ================= SECTION 10: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Arthritis Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to common patient questions about arthritis care treatment in homeopathy, safe exercise, food, and red-flag symptoms:
              </p>
            </div>

            <div className="flex flex-col gap-5 pt-2">
              {faqs.map((faq, idx) => (
                <details
                  key={idx}
                  className="group bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 [&_summary::-webkit-details-marker]:hidden hover:border-brand/40 shadow-xs transition-all duration-300"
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

        {/* ================= SECTION 11: RELATED GUIDES & OUTBOUND REFERENCES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Connected Health Guides</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Explore Related Conditions at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Joint health connects closely with blood sugar, blood pressure, skin, and daily sleep. Browse these related guides across our site:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/psoriasis"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin &amp; Joints</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Psoriasis Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  See how skin flares can connect to joint swelling in psoriatic arthritis.
                </p>
              </Link>

              <Link
                href="/diabetes-support"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Metabolic Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Diabetes Care &amp; Management
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how steady blood sugar protects tendons, nerves, and joint tissues.
                </p>
              </Link>

              <Link
                href="/hypertension"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Heart &amp; Vessels</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Hypertension (High Blood Pressure)
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Stay active safely and understand why frequent pain pills affect blood pressure.
                </p>
              </Link>

              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormone Balance</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how low thyroid hormone causes morning stiffness and muscle soreness.
                </p>
              </Link>

              <Link
                href="/treatments/stress-burnout"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mental Wellness</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Stress &amp; Burnout Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Ongoing stress tightens shoulder and back muscles and worsens pain perception.
                </p>
              </Link>

              <Link
                href="/treatment"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Full Library</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Browse All 36+ Treatments
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  View every chronic, digestive, skin, and senior wellness area on VitaHomeo.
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
                    href="https://www.who.int/news-room/fact-sheets/detail/osteoarthritis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    World Health Organization (WHO): Osteoarthritis Global Fact Sheet and Care Guidance
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.niams.nih.gov/health-topics/arthritis-and-rheumatic-diseases"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Arthritis and Musculoskeletal and Skin Diseases (NIAMS): Arthritis Overview
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= SECTION 12: FINAL CALL TO ACTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="rounded-[32px] p-10 sm:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark dark:from-[#101710] dark:to-[#0a120a] text-center text-white shadow-floating-premium">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="max-w-3xl mx-auto space-y-6 relative z-10">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-200 bg-white/10 px-4 py-1.5 rounded-full border border-white/20">
                Daily Mobility &amp; Joint Care
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-display leading-tight">
                Take a Calm Step Towards Easier Joint Movement
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Good arthritis care starts with knowing what kind of joint pain you have, eating simple whole foods, and moving safely every day.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to try arthritis care treatment in homeopathy as supportive constitutional care, talk with a verified VitaHomeo doctor online.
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
            </div>
          </div>
        </section>

        {/* ================= SECTION 13: MEDICAL DISCLAIMER ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-900/60 text-xs sm:text-sm text-body-text dark:text-[#c4d4be] space-y-3">
            <div className="flex items-center gap-2 font-bold text-ink dark:text-white">
              <ShieldCheck className="w-4 h-4 text-brand" />
              Medical Disclaimer &amp; Patient Safety Notice
            </div>
            <p className="leading-relaxed">
              This page shares general health education and does not replace a personal medical diagnosis. Homeopathy has not been proven to cure rheumatoid arthritis, osteoarthritis, or gout. Do not stop prescribed arthritis drugs without asking your treating physician.
            </p>
            <div className="pt-2 border-t border-amber-500/20 dark:border-amber-900/40 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Rachamsetty Tejaswi, MD Homoeopathy, MSc Clinical Nutrition (Reg. No. 8809/H/2019)</span>
              <span>Last Medical Review: December 5, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

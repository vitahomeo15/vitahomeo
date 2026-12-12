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
  Droplets,
  FileText
} from "lucide-react";

export function UrticariaTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for urticaria treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is urticaria treatment in homeopathy?",
      paragraphs: [
        "Urticaria treatment in homeopathy looks at your full health picture instead of only calming one rash. A doctor asks when your hives start, what makes them itch worse, and what cools them down.",
        "They pick mild oral remedies based on your triggers, stress, and sleep. You also get simple skin habits to follow every day."
      ]
    },
    {
      q: "Why do hives pop up and disappear so fast?",
      paragraphs: [
        "Special skin cells release a body chemical called histamine when they get irritated. Histamine makes tiny blood vessels leak a bit of fluid under the top layer of skin.",
        "That extra fluid causes raised bumps that swell quickly and fade once the fluid clears. Single spots often shift to new areas within 24 hours."
      ]
    },
    {
      q: "Is urticaria contagious to family members?",
      paragraphs: [
        "No, urticaria is never contagious. You cannot pass hives to anyone by hugging, shaking hands, or sharing a bed.",
        "Hives happen inside your own skin when your immune system overreacts to a spark. Other people cannot catch that reaction from you."
      ]
    },
    {
      q: "What is the difference between acute and chronic urticaria?",
      paragraphs: [
        "Acute urticaria comes on suddenly and settles down within a few days or under six weeks. A new food, mild cold virus, or painkiller tablet often causes it.",
        "Chronic urticaria lasts longer than six weeks and keeps coming back. Doctors check hidden triggers like heat, tight clothes, stress, or thyroid health."
      ]
    },
    {
      q: "Can homeopathy cure urticaria permanently?",
      paragraphs: [
        "No honest doctor can promise an instant permanent cure for every person with hives. Some people recover fast once a food trigger stops, while chronic hives need steady care.",
        "Good care aims to lower how often welts appear and make itching much milder. Avoiding personal sparks like heat or tight belts also helps a lot."
      ]
    },
    {
      q: "Should I stop my antihistamine tablets right away?",
      paragraphs: [
        "No, do not stop prescribed antihistamines or allergy pills on your own overnight. Stopping sudden doses can bring back intense itching or swelling.",
        "Bring your full tablet list to your VitaHomeo video call. Your doctor will help plan safe care alongside your regular medicine."
      ]
    },
    {
      q: "How can I tell hives apart from eczema?",
      paragraphs: [
        "Hives look like smooth raised welts that move around and fade within a day without leaving dry skin. They often look like mosquito bites joined together.",
        "Eczema stays in one spot longer with dry, rough, or cracked skin patches. You can compare both clearly on our eczema treatment page."
      ]
    },
    {
      q: "Can heat, sweat, or tight clothes cause hives?",
      paragraphs: [
        "Yes, physical sparks set off hives in many teenagers and adults. Hot showers, heavy exercise sweat, cold wind, or tight waistbands can raise bumps within minutes.",
        "If scratching leaves raised red lines on your skin, doctors call that dermatographism. Loose cotton clothes and cool showers help keep it quiet."
      ]
    },
    {
      q: "How long does homeopathic care for hives take?",
      paragraphs: [
        "Short-term hives may settle in a few days once the main trigger passes. Long-standing hives take more time because your skin needs steadier calm.",
        "Many chronic patients notice fewer weekly flares after 6 to 12 weeks of follow-ups. Older cases often continue care for 3 to 6 months."
      ]
    },
    {
      q: "When are hives a medical emergency?",
      paragraphs: [
        "Go to a hospital right away if your lips, tongue, or throat start swelling fast. Trouble breathing, wheezing, or feeling dizzy also needs urgent care.",
        "These signs point to a severe allergic reaction that cannot wait for an online visit."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy",
        "name": "Urticaria Treatment in Homeopathy: Symptoms, Triggers and Daily Relief",
        "description": "Looking for urticaria treatment in homeopathy? Learn about itchy red hives, common flare triggers, cool daily care, and consult verified doctors at VitaHomeo.",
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
            "name": "Urticaria",
            "alternateName": ["Hives", "Nettle Rash", "Chronic Spontaneous Urticaria", "Welts"],
            "code": {
              "@type": "MedicalCode",
              "code": "L50.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Trigger Diary & Cool Skin Soothing Habits"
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
        "dateModified": "2026-12-11",
        "lastReviewed": "2026-12-11"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Urticaria Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Urticaria Treatment in Homeopathy</span>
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
                  Hives &amp; Itchy Welts Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Urticaria Treatment in Homeopathy: Symptoms, Triggers and Daily Relief
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Quiet Sudden Red Welts, Spot Flare Sparks, and Cool Itchy Skin
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Urticaria treatment in homeopathy helps people manage sudden, itchy red welts called hives with gentle personal care. Dealing with raised bumps that burn at night or pop up after heat can tire anyone out.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                On this page, you can read plain facts about why hives show up, common triggers to watch, and easy ways to cool your skin. You can also book an online visit with verified doctors at VitaHomeo.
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
                  src="/treatments/urticaria/urticaria-treatment-homeopathy-consultation.svg"
                  alt="Online doctor consultation plan for urticaria treatment in homeopathy at VitaHomeo"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Checking flare timing, daily food notes, and skin triggers calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS URTICARIA? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Skin Reaction Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Urticaria and Why Do Hives Pop Up?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Urticaria is the medical name for hives, which are raised, itchy bumps or patches that appear suddenly on the skin. People sometimes compare them to mosquito bites or a nettle sting.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained on{" "}
              <a
                href="https://medlineplus.gov/hives.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                MedlinePlus (U.S. National Library of Medicine)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , tiny cells in your skin release a chemical called histamine when they react to something.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Histamine makes small blood vessels open wider and leak a little fluid under the skin surface. That extra fluid forms soft, puffy welts that itch or sting until the body clears it.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Flame className="w-5 h-5 text-brand" />
                  Histamine Release
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Skin cells release histamine quickly, causing warm, raised bumps within minutes.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Moving Welts
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Single bumps often flatten and fade in a few hours while fresh ones pop up nearby.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Droplets className="w-5 h-5 text-brand" />
                  Not Contagious
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Hives happen inside your own body and never spread by touching another person.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF URTICARIA ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Forms</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types of Urticaria
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Doctors group hives by how long flares last and what sets them off. You can read more in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/hives/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Hives (Urticaria) Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                .
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  SHORT-TERM
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Acute Urticaria
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Acute hives flare up suddenly and clear completely within a few days or under six weeks. Most single episodes settle on their own.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  A recent viral fever, insect bite, new tablet, or{" "}
                  <Link href="/treatments/food-allergies" className="text-brand underline hover:text-brand-dark font-semibold">food allergy</Link>{" "}
                  often sparks this type.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  LONG-RUNNING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Chronic Spontaneous Urticaria
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  When hives keep coming back on most days for over six weeks, doctors call it chronic urticaria. Many times there is no single food allergy behind it.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  An overactive immune signal, stress, or <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark font-semibold">thyroid changes</Link> can keep skin cells jumpy.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  PHYSICAL SPARKS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Physical &amp; Pressure Hives
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Some people break out after simple physical contact like tight waistbands, heavy backpacks, hot sun, or cold winter water.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  If lightly scratching your arm leaves raised red lines, that common form is known as dermatographism.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  DEEPER SWELLING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Angioedema (Deep Swelling)
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Angioedema happens when fluid builds up deeper under the skin instead of on top. It often puffs up eyelids, lips, hands, or feet.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Deep swelling feels tight or warm rather than itchy. Swelling near the mouth or throat always needs urgent hospital care.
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
                Common Symptoms and Everyday Flare Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting your personal warning signs and daily sparks makes flares much easier to calm down. Here are the usual signs patients report.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Raised Itchy Welts", desc: "Soft red, pink, or skin-colored bumps that look like insect bites." },
                { title: "Changing Shapes", desc: "Small dots join into big rings or blotches, then vanish within 24 hours." },
                { title: "Stinging or Burning", desc: "Strong prickling heat across arms, legs, chest, or stomach." },
                { title: "Nighttime Flares", desc: "Itching often feels louder under warm blankets at bedtime." },
                { title: "Skin Writing Marks", desc: "Puffy lines show up right where fingernails or tight straps rub." },
                { title: "Puffy Eyes or Lips", desc: "Deep swelling around soft areas like eyelids, lips, or palms." },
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
                Everyday Sparks Behind Urticaria Flares
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Heat, Sweat &amp; Cold Wind:</strong> Hot showers, spicy meals, intense gym heat, or chilly rain can set off welts quickly.</p>
                <p>&bull; <strong>Foods &amp; Painkillers:</strong> Peanuts, shellfish, eggs, food dyes, or common pain pills sometimes spark sudden hives.</p>
                <p>&bull; <strong>Tight Clothes &amp; Friction:</strong> Tight jeans, bra straps, and heavy bags press on skin and raise bumps along the mark.</p>
                <p>&bull; <strong>Stress &amp; Infections:</strong> Viral colds and high exam or work stress keep histamine cells reactive. See our <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care guide</Link>.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Warning Signs That Need Emergency Hospital Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Go to an emergency room immediately if hives come with swelling of your lips, tongue, or throat. Trouble swallowing, hoarse voice, or wheezing means your airway needs fast help.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Sudden dizziness, fainting, or pale clammy skin are also emergency warning signs that must not wait.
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
                How Urticaria Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Urticaria treatment in homeopathy looks closely at why your skin keeps overreacting instead of giving one standard pill to everyone. Two people with hives often have totally different triggers.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your call, the doctor asks whether welts flare in heat, cold air, or after certain meals. They also check your digestion, <Link href="/treatments/allergic-rhinitis" className="text-brand underline hover:text-brand-dark">nasal allergies</Link>, sleep habits, and stress levels.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Based on those details, you get gentle oral remedies paired with plain cooling habits. If your skin also stays dry and cracked, compare it on our{" "}
              <Link href="/eczema-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                eczema treatment page
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Antihistamines &amp; Allergy Tablets
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Do not drop prescribed daily antihistamines, steroid tablets, or emergency inhalers suddenly on your own. Stopping fast can trigger heavy rebound hives.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share every tablet and cream you take during your VitaHomeo consultation so both your physicians can keep your plan safe.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY SKIN & LIFESTYLE ROUTINE (WITH ILLUSTRATIONS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps to Calm Hives
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Small cooling habits stop scratching from turning one bump into a bigger patch. Here are two simple routines you can start today.
              </p>
            </div>

            {/* Habit 1: Cool Skin Gently */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Cool Itchy Skin Without Scratching
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Scratching makes your skin release even more histamine right away. Cooling the skin gently breaks that itch cycle faster.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Press a cool damp cloth:</strong> Hold a clean cool towel on itchy welts for 10 minutes instead of using your nails.</p>
                  <p>&bull; <strong>Take lukewarm baths:</strong> Skip hot steamy showers, since high heat wakes up hives quickly.</p>
                  <p>&bull; <strong>Use plain unscented lotion:</strong> Smooth on fragrance-free moisturizer after drying off so skin stays calm.</p>
                  <p>&bull; <strong>Wear loose cotton clothes:</strong> Pick soft cotton shirts and skip tight elastic belts or rough wool.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/urticaria/urticaria-cooling-soothing-skin-care.svg"
                      alt="Cooling skin habits for urticaria relief including damp cloth, lukewarm shower, plain lotion, and loose cotton clothing"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Cool damp cloths, lukewarm showers, plain lotion, and loose cotton protect reactive skin.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Trigger Diary, Fresh Meals & Calm Sleep */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Keep a Trigger Diary and Eat Simple Fresh Meals
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  When hives show up out of nowhere, a short notebook helps you catch hidden patterns. Writing things down saves guesswork at your visit.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/urticaria/urticaria-calm-lifestyle-trigger-journal.svg"
                      alt="Seven-day urticaria trigger diary paired with fresh home meals, water hydration, and steady sleep habits"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Tracking meals, heat, and medicines for one week gives your doctor clear clues.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Track flares for 7 days:</strong> Write down what you ate, weather heat, exercise, and any painkillers before bumps started.</p>
                  <p>&bull; <strong>Choose fresh home food:</strong> Eat freshly cooked meals and avoid packaged snacks with bright dyes or heavy spice.</p>
                  <p>&bull; <strong>Drink plain water:</strong> Staying well hydrated helps keep body heat down during warm afternoons.</p>
                  <p>&bull; <strong>Keep sleep steady:</strong> Quiet breathing or an evening walk helps calm stress sparks before bedtime.</p>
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
                How Online Urticaria Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Since hives fade quickly before clinic visits, talking online with photos of your rash makes sharing symptoms much simpler.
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
                  Message our team about your hives and pick a video or audio slot that fits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Flare Photos</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Show clear daylight photos of recent welts, your 7-day diary, and any allergy tablets.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Get your digital prescription, cooling care steps, and regular progress check-ins.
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
              conditionLabel="urticaria treatment in homeopathy"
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
                Frequently Asked Questions About Urticaria Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to everyday questions about urticaria treatment in homeopathy, hives triggers, tablets, and safety signs:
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
                Explore Connected Skin, Allergy &amp; Stress Conditions
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Hives often overlap with food reactions, nasal allergies, stress, and sensitive skin. Check these related VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/eczema-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Eczema Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Tell fast-moving itchy welts apart from dry, rough eczema patches that stay longer.
                </p>
              </Link>

              <Link
                href="/treatments/food-allergies"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Allergies</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Food Allergies Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how certain foods trigger stomach discomfort or sudden itchy skin reactions.
                </p>
              </Link>

              <Link
                href="/treatments/allergic-rhinitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Respiratory</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Allergic Rhinitis Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Read simple tips if morning sneezing and dust allergies show up along with skin hives.
                </p>
              </Link>

              <Link
                href="/treatments/stress-burnout"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Mental Wellness</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Stress &amp; Burnout Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  See how tense weeks affect skin itching and simple ways to settle your nerves daily.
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
                  Compare temporary hive bumps with thick scaly skin patches on elbows and scalp.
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
                  Browse chronic, skin, hair, respiratory, and women&apos;s wellness guides on VitaHomeo.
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
                    href="https://www.nhs.uk/conditions/hives/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Hives (Urticaria) Symptoms, Triggers and Self-Care
                  </a>
                </li>
                <li>
                  <a
                    href="https://medlineplus.gov/hives.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    MedlinePlus (U.S. National Library of Medicine): Hives and Angioedema Overview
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
                Take a Calm Step Towards Cooler, Itch-Free Skin
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing hives starts with spotting what sets off your flares, keeping skin cool, and talking with a qualified doctor who listens.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore urticaria treatment in homeopathy for personal care, book an online visit with a verified VitaHomeo doctor.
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
              This guide shares general health education and does not replace an in-person doctor visit. Never stop prescribed allergy pills suddenly, and go to a hospital right away if hives appear with lip swelling or trouble breathing.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Rachamsetty Tejaswi, MD Homoeopathy, MSc Clinical Nutrition (Reg. No. 8809/H/2019)</span>
              <span>Last Medical Review: December 11, 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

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

export function AsthmaCareTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for Asthma Care treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is Asthma Care Treatment in Homeopathy?",
      paragraphs: [
        "Asthma Care Treatment in Homeopathy studies your full breathing pattern, including night cough timing, phlegm thickness, and dust or weather triggers. A doctor matches gentle oral remedies to reduce airway reactivity over time.",
        "Care works calmly alongside daily trigger control and prescribed rescue inhalers so flares grow milder and less frequent without harsh side effects."
      ]
    },
    {
      q: "Can I stop using my asthma inhaler right after starting homeopathy?",
      paragraphs: [
        "No, never stop a daily preventer or rescue inhaler suddenly on your own. Sudden stopping can trigger a dangerous asthma flare within days.",
        "Keep using prescribed inhalers as advised, and let your primary chest doctor step down doses safely only if breathing stays steady over follow-ups."
      ]
    },
    {
      q: "Why does asthma wheezing often worsen late at night or early morning?",
      paragraphs: [
        "Cooler bedroom air, lying flat, post-nasal drip, and house dust mites inside old pillows narrow sensitive bronchial tubes overnight.",
        "Natural airway hormones also dip slightly in the early morning hours, making coughing and chest tightness more noticeable between 2 AM and 5 AM."
      ]
    },
    {
      q: "Is homeopathic care safe for children with recurring wheeze?",
      paragraphs: [
        "Yes, oral homeopathic pills and drops prepared by qualified BHMS doctors are gentle, sweet-tasting, and free from steroid growth worries.",
        "Parents should still keep a prescribed pediatric inhaler and spacer chamber ready at home and watch closely for fast breathing or rib pulling."
      ]
    },
    {
      q: "Does nasal allergy make asthma symptoms harder to settle?",
      paragraphs: [
        "Yes, the nose and bronchial airways form one connected breathing tube. Untreated allergic rhinitis swells the nose, forcing cold dry dusty air straight through the mouth.",
        "Controlling sneezing fits and washing bedroom dust helps both nasal comfort and chest breathing settle faster together."
      ]
    },
    {
      q: "How long does constitutional homeopathic care for asthma take?",
      paragraphs: [
        "Mild seasonal triggers often start easing after 6 to 10 weeks of steady care alongside dust control. Long-standing adult asthma takes steadier patience.",
        "Most patients plan 4 to 8 months of structured follow-up across changing weather seasons while monitoring peak flow or rescue puff frequency."
      ]
    },
    {
      q: "Can adults with asthma still walk, cycle, or exercise safely?",
      paragraphs: [
        "Yes, well-controlled asthma should still let you stay active. Starting with a 10-minute gentle warm-up prevents sudden cold dry airflow from shocking the lungs.",
        "Breathing through the nose during warm-ups, avoiding smoggy roads, and carrying your rescue inhaler make movement much safer."
      ]
    },
    {
      q: "What foods or common medicines can unexpectedly trigger chest tightness?",
      paragraphs: [
        "Icy drinks during a flare, sulfite-heavy dried fruits, strong frying smoke, and painkillers like aspirin or ibuprofen can spark tightness in sensitive people.",
        "Always list every daily pain tablet or nasal drop during your consultation so your doctor checks safe options clearly."
      ]
    },
    {
      q: "Why should I use a spacer chamber with my metered inhaler?",
      paragraphs: [
        "A plastic spacer holds the mist briefly so medicine reaches deep bronchial tubes instead of sticking onto your tongue and throat.",
        "Always rinse your mouth and spit after using a steroid preventer inhaler to prevent hoarse voice or oral thrush."
      ]
    },
    {
      q: "When is an asthma attack an immediate hospital emergency?",
      paragraphs: [
        "Go to the nearest hospital right away if speaking full sentences becomes hard, rescue puffs fail to calm wheezing, chest skin sucks inward, or lips look pale blue."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/asthma#webpage",
        "url": "https://www.vitahomeo.com/treatments/asthma",
        "name": "Asthma Care Treatment in Homeopathy: Breathing Relief, Triggers & Safety",
        "description": "Exploring Asthma Care Treatment in Homeopathy? Learn triggers, non-sedating airway support, safe inhaler rules, clean air habits, and consult VitaHomeo doctors.",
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
            "name": "Bronchial Asthma",
            "alternateName": ["Allergic Asthma", "Childhood Wheezing", "Asthma Care"],
            "code": {
              "@type": "MedicalCode",
              "code": "J45.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Allergen Control, Clean Indoor Air & Guided Inhaler Safety"
              }
            ]
          }
        ],
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Arun Kumar",
          "medicalSpecialty": "Homeopathic Medicine & Respiratory Allergy Care",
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
        "@id": "https://www.vitahomeo.com/treatments/asthma#faq",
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
        "@id": "https://www.vitahomeo.com/treatments/asthma#breadcrumbs",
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
            "name": "Asthma Care Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/asthma"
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
            <span className="text-ink dark:text-white font-bold">Asthma Care Treatment in Homeopathy</span>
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
                  Airway Calm &amp; Respiratory Support
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Asthma Care Treatment in Homeopathy: Breathing Relief, Triggers &amp; Safety
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Ease Nighttime Wheezing, Protect Sensitive Airways, and Breathe Steadily
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Asthma Care Treatment in Homeopathy supports children and adults dealing with chest tightness, whistling wheeze, and recurring night coughs over time.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you will learn why airways tighten around dust or winter air, safe inhaler habits, trigger control at home, and how to consult verified doctors at VitaHomeo.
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
                Online Consultations | Safe Alongside Inhalers | Verified Doctors | Digital Prescriptions
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/asthma/asthma-care-treatment-homeopathy.svg"
                  alt="Diagram showing tight inflamed bronchial tubes versus relaxed open airways and VitaHomeo asthma consultation steps"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Asthma Care Overview: Tracking trigger patterns, inhaler readiness, and steady breathing.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT HAPPENS IN ASTHMA? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Airway Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Happens Inside the Lungs During an Asthma Flare?
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
              <p>
                Asthma makes the small breathing tubes inside your lungs extra sensitive and swollen, so even ordinary dust, smoke, or chilly morning air irritates them quickly.
              </p>
              <p>
                During a flare, three things happen together: the inner tube lining swells up, tiny muscles wrap tightly around the airway, and sticky mucus narrows the space left for air.
              </p>
              <p>
                Upper nasal allergies often feed lower lung irritation closely, which is why calming <Link href="/treatments/allergic-rhinitis" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">allergic rhinitis</Link> and <Link href="/treatments/sinusitis" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">sinusitis</Link> helps breathing feel smoother too.
              </p>
              <p>
                Families with asthma frequently notice inherited allergy traits on the skin as well, including <Link href="/treatments/eczema" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">eczema</Link> or sensitive food reactions.
              </p>
              <p className="text-sm text-muted-text dark:text-[#8ba389]">
                Reference overview:{" "}
                <a
                  href="https://www.nhs.uk/conditions/asthma/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand font-semibold underline inline-flex items-center gap-1"
                >
                  UK NHS Asthma Symptoms &amp; Treatments Guide <ExternalLink className="w-3.5 h-3.5" />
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
                Everyday Signs of Sensitive Airways
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Symptoms often come and go, feeling calm for weeks before flaring sharply after a viral cold, smoky festival air, or monsoon dampness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "High-Pitched Wheezing",
                  text: "A soft whistling sound when breathing out makes tight air flow noticeable, especially when resting quietly at night."
                },
                {
                  title: "Dry Night & Early Morning Cough",
                  text: "A nagging dry or frothy cough wakes you around 3 AM, right after laughing hard, or on cool misty mornings."
                },
                {
                  title: "Band-Like Chest Tightness",
                  text: "It feels like a heavy strap is sitting across the ribs, making deep relaxed breaths feel blocked halfway."
                },
                {
                  title: "Shortness of Breath on Effort",
                  text: "Climbing stairs, brisk walking, or school playground running leaves you pausing quickly to catch your breath."
                },
                {
                  title: "Slow Recovery After Viral Colds",
                  text: "While friends clear a mild cold in five days, your cough lingers into tight chest congestion for three weeks."
                },
                {
                  title: "Frequent Throat Clearing & Fatigue",
                  text: "Broken sleep from nighttime wheezing leaves both kids and working adults sluggish and tired during daytime hours."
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

        {/* ================= SECTION 4: TRIGGERS & COMPLICATIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Flare Triggers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Airway Irritants &amp; Weather Sparks
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Different lungs react to different triggers. Tracking the hours just before wheezing starts reveals clear patterns fast.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <Flame className="w-5 h-5 text-brand" />,
                  heading: "Smoke, Smog & Strong Scents",
                  desc: "Cigarette smoke, firecrackers, mosquito coils, kitchen tadka fumes, and heavy winter smog irritate bronchial linings rapidly."
                },
                {
                  icon: <Sparkles className="w-5 h-5 text-brand" />,
                  heading: "Dust Mites, Pet Fur & Mold",
                  desc: "Pillows, plush curtains, pet dander, and damp monsoon wall mold set off allergic inflammation overnight."
                },
                {
                  icon: <HeartPulse className="w-5 h-5 text-brand" />,
                  heading: "Cold Drafts & Viral Chest Colds",
                  desc: "Sudden AC temperature drops, foggy morning bike rides, and viral flu infections trigger quick muscle spasms around airways."
                },
                {
                  icon: <AlertTriangle className="w-5 h-5 text-brand" />,
                  heading: "Reflux & Certain Painkillers",
                  desc: "Late spicy dinners pushing acid upward or pain tablets like ibuprofen and beta-blockers can tighten breathing in sensitive adults."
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
              Clinical reference guide:{" "}
              <a
                href="https://medlineplus.gov/asthma.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold underline inline-flex items-center gap-1"
              >
                NIH MedlinePlus: Asthma Causes, Triggers &amp; Care <ExternalLink className="w-3.5 h-3.5" />
              </a>
              .
            </p>
          </div>
        </section>

        {/* ================= SECTION 5: HOW HOMEOPATHIC CARE HELPS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Constitutional Care</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Asthma Care Treatment in Homeopathy Supports Breathing
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Asthma Care Treatment in Homeopathy looks closely at your symptom clock, relief postures, sputum character, and full allergy history rather than treating every patient alike.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  What a Doctor Studies in Case Taking
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Exact attack timing, such as midnight waking, humid monsoon days, or dusty house chores.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Whether sitting bent forward, fresh open window breeze, or warm sips ease tight breathing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Associated eczema, chronic nose blockage, acidity reflux, or stress around breathlessness.</span>
                  </li>
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  Safe Coordination With Inhalers
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Oral homeopathic doses are gentle and work safely alongside prescribed asthma inhalers.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Never replace an emergency rescue puffer during an acute breathing crisis; keep it close by.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Any reduction in preventer doses is guided strictly by your regular chest doctor over time.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: VISUAL HABIT & INHALER SAFETY GUIDES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Breathing Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Cleaner Indoor Air &amp; Safe Inhaler Technique
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Small bedroom upgrades and steady inhaler habits protect inflamed bronchial tubes every single day.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Guide 1: Trigger Control */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/asthma/asthma-triggers-airway-control.svg"
                    alt="Guide comparing hot-washing bedding, cold wind scarves, and nasal care against smoke, pollution, and damp mold triggers"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    1. Reduce Dust, Smoke &amp; Cold Shocks
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Wash sheets weekly in hot water, keep incense coils and tobacco smoke out of living spaces, and wear a breathable scarf over your nose in cold winds.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Check damp cupboard walls and AC mesh filters monthly so hidden mold spores stay clear of sleeping areas.
                  </p>
                </div>
              </div>

              {/* Guide 2: Inhaler & Breathing Safety */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/asthma/asthma-inhaler-breathing-habits.svg"
                    alt="Chart covering steady rescue inhaler access, spacer use, pursed-lip calm exhale, exercise warm-ups, and emergency red flags"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    2. Use Spacers &amp; Calm Exhale Pacing
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Pair metered inhalers with a spacer chamber for fuller delivery, and rinse your mouth after steroid preventers to protect throat comfort.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Practice unhurried pursed-lip breathing when resting, warm up gently before workouts, and always carry your rescue inhaler outdoors.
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
                  When to Seek Emergency Hospital Care
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#e2c6c2] leading-relaxed">
                Severe asthma attacks need prompt hospital oxygen and emergency inhalers. Seek urgent medical help right away for any of these signs:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#e2c6c2]">
                <li>• Difficulty speaking a full sentence or walking across a room</li>
                <li>• Rescue inhaler gives little relief or wears off under 3 hours</li>
                <li>• Lips, tongue, or fingernails turning pale, gray, or bluish</li>
                <li>• Chest muscles, neck, or ribs sucking inward with every breath</li>
                <li>• Sudden extreme drowsiness, confusion, or silent tight chest</li>
              </ul>
            </div>

            {/* Prep for Consultation */}
            <div className="p-7 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6 text-brand shrink-0" />
                <h2 className="text-2xl font-extrabold text-ink dark:text-white font-display">
                  What to Share During Your Online Visit
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Keeping simple breathing notes ready helps your VitaHomeo doctor understand your trigger pattern and design clear support:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                <li>• Weekly count of rescue inhaler puffs and nighttime waking episodes</li>
                <li>• Names and strengths of daily preventers, syrups, or allergy sprays</li>
                <li>• Any spirometry lung test, peak flow readings, or chest X-ray notes</li>
                <li>• Exact sparks like monsoon humidity, AC air, dust, or exercise</li>
                <li>• History of childhood allergies, eczema patches, or nasal polyps</li>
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
                Schedule a calm video or audio review with state-registered homeopathic doctors experienced in childhood and adult respiratory sensitivity.
              </p>
            </div>

            <RandomTreatmentDoctors
              conditionLabel="Asthma Care treatment in homeopathy"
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
                Frequently Asked Questions About Asthma Care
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
                Related Airway, Allergy &amp; Skin Care Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/allergic-rhinitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Upper Airway</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Allergic Rhinitis Treatment
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Calm morning sneezing fits, runny noses, and dust sensitivity linked with asthma.
                </p>
              </Link>

              <Link
                href="/treatments/sinusitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Sinus Relief</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Sinusitis Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Ease post-nasal throat drip and cheek heaviness that trigger nighttime coughs.
                </p>
              </Link>

              <Link
                href="/treatments/eczema"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Atopic Link</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Eczema Treatment
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Gentle daily skin barrier support for families living with allergic skin tendencies.
                </p>
              </Link>

              <Link
                href="/treatments/acidity-gerd"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Reflux Trigger</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Acidity &amp; GERD Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Manage late-night acid reflux that silently irritates sensitive airways during sleep.
                </p>
              </Link>

              <Link
                href="/treatments/urticaria"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Histamine Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Urticaria (Hives) Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore itch and wheal relief options when immune sensitivity shows up on skin.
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
                  Browse respiratory, digestive, hormonal, skin, child health, and wellness pages.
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
                    href="https://www.nhs.uk/conditions/asthma/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Asthma Symptoms, Diagnosis &amp; Treatment
                  </a>
                </li>
                <li>
                  <a
                    href="https://medlineplus.gov/asthma.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH MedlinePlus: Asthma Health Topics &amp; Trigger Prevention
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
                Build Steadier Breathing Comfort Across Every Season
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Good asthma care blends cleaner bedroom air, steady prescribed inhalers, knowing your weather or dust sparks, and patient medical follow-up.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore Asthma Care Treatment in Homeopathy for individualized support, schedule an online consultation with a verified VitaHomeo doctor.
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
                VitaHomeo makes verified homeopathic consultations easier and safer to access across India.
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
              This guide gives general health education and does not replace emergency care or a regular doctor visit. Keep your rescue inhaler close at all times, and go to a hospital fast for severe breathlessness.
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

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

export function AllergicRhinitisTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for Allergic Rhinitis treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is Allergic Rhinitis treatment in homeopathy?",
      paragraphs: [
        "Allergic rhinitis treatment in homeopathy studies when sneezing fits start, whether nose discharge burns or stays watery, and which dust or weather triggers wake it up. A doctor chooses gentle oral remedies for your full pattern.",
        "Instead of only giving sleepy antihistamine pills for one afternoon, care aims to calm nasal hyper-reactivity steadily alongside clean bedroom dust habits and sterile saline rinses."
      ]
    },
    {
      q: "How can I tell allergic rhinitis apart from a viral cold?",
      paragraphs: [
        "A common viral cold usually brings body aches, sore throat, low fever, and clears up in 5 to 7 days. Discharge often turns thick yellow after a couple of days.",
        "Allergic rhinitis keeps repeating for weeks right when dust, sweeping, AC drafts, or pollen hits, bringing sudden sneezing bursts and itchy eyes without body fever."
      ]
    },
    {
      q: "Why do sneezing and nose blockage feel worst right after waking up?",
      paragraphs: [
        "Bedroom pillows, cotton mattresses, and heavy blankets trap microscopic house dust mites close to your nose for eight hours overnight.",
        "Stepping onto cool bathroom tiles or turning off the fan changes nasal air temperature suddenly, setting off a morning wave of ten or more sneezes."
      ]
    },
    {
      q: "Are fast-acting decongestant nose drops safe to use every day?",
      paragraphs: [
        "No, over-the-counter vasoconstrictor sprays (such as oxymetazoline or xylometazoline) should only be used for 3 to 5 days. Using them daily creates rebound swelling that leaves the nose even more stuffed.",
        "If you already rely on nasal drops every night, tell your doctor during your visit so you can step off them gradually using gentle saline sprays."
      ]
    },
    {
      q: "Can homeopathic remedies make me feel sleepy at school or work?",
      paragraphs: [
        "No, oral homeopathic remedies do not contain sedating antihistamine chemicals that make students or drivers feel drowsy during the afternoon.",
        "They are easy to take alongside work schedules, study hours, and regular outdoor commutes without mental fog."
      ]
    },
    {
      q: "Is allergic rhinitis linked to asthma or recurring sinus headaches?",
      paragraphs: [
        "Yes, doctors treat the nose and lungs as one linked airway. Persistent nose swelling often triggers mouth breathing at night, dry throat cough, or forehead sinus pressure.",
        "If you already use a prescribed asthma inhaler or allergy spray, keep using it steadily while your doctor monitors any improvement carefully."
      ]
    },
    {
      q: "Is saline nasal rinsing (jal neti) safe for allergic rhinitis?",
      paragraphs: [
        "Yes, flushing the nose gently with warm isotonic saline washes out trapped dust and pollen grains cleanly before bed. Always use sterile bottled water or water boiled and cooled cleanly.",
        "Never pour raw untreated tap water into your nose, and wash your neti pot or squeeze bottle thoroughly after every rinse."
      ]
    },
    {
      q: "How long does homeopathic care for allergic rhinitis usually take?",
      paragraphs: [
        "Recent seasonal sneezing often settles down noticeably inside 4 to 8 weeks when dust triggers are reduced too. Perennial allergies lasting years take steadier work.",
        "Long-standing allergic rhinitis with sinus congestion commonly benefits from 3 to 5 months of regular follow-ups to reduce flare strength across changing seasons."
      ]
    },
    {
      q: "Which indoor changes help cut morning sneezing the fastest?",
      paragraphs: [
        "Wash pillowcases and bedsheets weekly in hot water, swap dry broom sweeping for damp mopping, clean AC mesh filters monthly, and skip burning strong incense or mosquito coils in closed bedrooms."
      ]
    },
    {
      q: "When should nose allergies be checked urgently by a hospital doctor?",
      paragraphs: [
        "Seek prompt medical care if nose swelling brings audible chest wheezing, shortness of breath, high fever, blood-stained mucus from one nostril, or swelling around the eyes, lips, or throat."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/allergic-rhinitis#webpage",
        "url": "https://www.vitahomeo.com/treatments/allergic-rhinitis",
        "name": "Allergic Rhinitis Treatment in Homeopathy: Sneezing, Triggers & Nasal Care",
        "description": "Looking for Allergic Rhinitis treatment in homeopathy? Learn morning sneezing triggers, dust control, safe saline rinses, and consult verified VitaHomeo doctors.",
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
            "name": "Allergic Rhinitis",
            "alternateName": ["Hay Fever", "Dust Allergy", "Nasal Allergy"],
            "code": {
              "@type": "MedicalCode",
              "code": "J30.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Dust Mite Control, Clean Indoor Air & Sterile Saline Nasal Rinses"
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
        "@id": "https://www.vitahomeo.com/treatments/allergic-rhinitis#faq",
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
        "@id": "https://www.vitahomeo.com/treatments/allergic-rhinitis#breadcrumbs",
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
            "name": "Allergic Rhinitis Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/allergic-rhinitis"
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
            <span className="text-ink dark:text-white font-bold">Allergic Rhinitis Treatment in Homeopathy</span>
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
                  Nasal Allergy &amp; Breathing Comfort
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Allergic Rhinitis Treatment in Homeopathy: Sneezing, Triggers &amp; Nasal Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Calm Morning Sneezing Fits, Ease Itchy Eyes, and Breathe Clearly
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Allergic rhinitis treatment in homeopathy helps people manage morning sneezing fits, runny noses, and itchy watery eyes safely over time.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you will learn why house dust and pollen spark flares, safe bedroom fixes, sterile saline rinse steps, and how to consult verified doctors online at VitaHomeo.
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
                Online Consultations | Non-Drowsy Care Focus | Verified Doctors | Digital Prescriptions
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/allergic-rhinitis/allergic-rhinitis-treatment-homeopathy.svg"
                  alt="Illustration showing histamine nasal flare versus settled clear airways and VitaHomeo consultation checklist"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Nasal Allergy Overview: Tracking allergen sparks, sinus overlap, and calm daily breathing.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS ALLERGIC RHINITIS? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Nose Allergy Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Why Does Your Nose React So Fast to Harmless Dust?
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
              <p>
                Allergic rhinitis (often called hay fever or dust allergy) happens when your immune system mistakes tiny harmless particles like dust mites or plant pollen for germs.
              </p>
              <p>
                Special cells in your nose lining release histamine within minutes. Blood vessels swell, mucus glands flood clear water, and nerves spark rapid sneezing fits to wash the particles away.
              </p>
              <p>
                Repeated swelling easily blocks nearby air pockets, leading to forehead heaviness seen in <Link href="/treatments/sinusitis" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">sinusitis</Link> or dry chest wheezing linked with <Link href="/treatments/asthma" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">asthma</Link>.
              </p>
              <p>
                Many people with nasal allergies also carry sensitive skin or skin hive flare tendencies such as <Link href="/treatments/eczema" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">eczema</Link> or <Link href="/treatments/urticaria" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">urticaria</Link>.
              </p>
              <p className="text-sm text-muted-text dark:text-[#8ba389]">
                Reference overview:{" "}
                <a
                  href="https://www.nhs.uk/conditions/allergic-rhinitis/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand font-semibold underline inline-flex items-center gap-1"
                >
                  UK NHS Allergic Rhinitis Guide <ExternalLink className="w-3.5 h-3.5" />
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
                Everyday Signs of Nasal Allergy Flares
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Symptoms can show up seasonally when trees bloom or stay active year-round in humid homes and dusty city traffic.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Morning Sneezing Chains",
                  text: "Waking up to five or twenty non-stop sneezes right after leaving warm sheets or opening a dusty cupboard is classic."
                },
                {
                  title: "Clear Watery Nose Drip",
                  text: "Thin clear water drips freely whenever cold AC air, broom dust, or strong kitchen tadka smoke hits the nostrils."
                },
                {
                  title: "Alternating Stuffy Nostrils",
                  text: "One nostril blocks tight while lying on your side at night, forcing mouth breathing and leaving your throat dry by dawn."
                },
                {
                  title: "Itchy Nose, Palate & Eyes",
                  text: "An annoying tickle deep inside the ear canal, roof of the mouth, or red watery eyes makes people rub their nose upward repeatedly."
                },
                {
                  title: "Post-Nasal Throat Clearing",
                  text: "Clear mucus slides silently down the back of the throat, causing constant throat clearing and dry cough after lying flat."
                },
                {
                  title: "Tiredness & Dark Eye Rings",
                  text: "Broken sleep from a stuffed nose often brings daytime brain fog and pale purplish shadows under the lower eyelids."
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
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Allergy Triggers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Household &amp; Seasonal Sparks Behind Flares
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Airway sensitivity often runs in families, yet spotting everyday triggers cuts how fiercely symptoms flare each morning.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <Flame className="w-5 h-5 text-brand" />,
                  heading: "House Dust Mites & Old Pillows",
                  desc: "Microscopic dust mites live inside warm mattresses, curtains, and old pillows, triggering daily sneezing as soon as sheets shake."
                },
                {
                  icon: <Sparkles className="w-5 h-5 text-brand" />,
                  heading: "Seasonal Grass & Tree Pollen",
                  desc: "Spring mornings and dry windy afternoons carry fine outdoor pollen onto clothes, hair, and open window screens."
                },
                {
                  icon: <HeartPulse className="w-5 h-5 text-brand" />,
                  heading: "Damp Mold & AC Filter Spores",
                  desc: "Unserviced air conditioner filters and damp bathroom walls grow mold spores that quietly keep year-round congestion going."
                },
                {
                  icon: <AlertTriangle className="w-5 h-5 text-brand" />,
                  heading: "Smoke, Perfumes & Sudden Cold Air",
                  desc: "Agarbatti smoke, strong deodorant sprays, vehicle fumes, and icy drinks do not count as true allergens yet irritate sensitive noses fast."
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
                href="https://medlineplus.gov/ency/article/000813.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold underline inline-flex items-center gap-1"
              >
                NIH MedlinePlus Medical Encyclopedia: Allergic Rhinitis <ExternalLink className="w-3.5 h-3.5" />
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
                How Allergic Rhinitis Treatment in Homeopathy Works
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Allergic rhinitis treatment in homeopathy looks at your exact sneezing pattern, climate sensitivity, and general health instead of blocking symptoms for six hours.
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
                    <span>Whether nose fluid burns the upper lip, stays watery, or turns thick after cold air.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Exact flare timing, such as 6 AM bedroom waking, open-air wind, or humid monsoons.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Family history of asthma, eczema, sinus headaches, and sensitivity to foods or cold water.</span>
                  </li>
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  Safe Coordination &amp; Expectations
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Gentle non-sedating remedies fit smoothly around school, work, and driving routines.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Never stop prescribed asthma inhalers, steroid nasal sprays, or emergency pills suddenly.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Honest progress builds over seasons alongside bedroom dust control and saline hygiene.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: VISUAL ALLERGEN & NASAL HYGIENE GUIDES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Home Allergy Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Lower Indoor Dust &amp; Rinse Airways Safely
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Cutting the allergen load in your sleeping room gives sensitive nasal passages space to calm down faster.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Guide 1: Dust & Pollen Control */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/allergic-rhinitis/allergic-rhinitis-dust-pollen-control.svg"
                    alt="Chart showing hot-washing pillow covers, damp mopping, and AC filter cleaning to lower dust mite allergies"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    1. Trim Bedroom Dust &amp; Smoke
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Wash pillow covers weekly in hot water, use damp mopping instead of dry sweeping, and clean AC mesh filters monthly so dust mites and mold stay low.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Keep pets off bed pillows and avoid strong incense smoke, perfumed room sprays, or burning mosquito coils inside closed bedrooms.
                  </p>
                </div>
              </div>

              {/* Guide 2: Saline Rinse & Spray Safety */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/allergic-rhinitis/allergic-rhinitis-saline-rinse-care.svg"
                    alt="Guide illustrating boiled-cooled sterile saline nasal rinse, warm drinks, limiting OTC decongestant sprays, and asthma checks"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    2. Rinse Cleanly &amp; Avoid Spray Rebound
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Flush dust and pollen gently using saline mixed with boiled-and-cooled or sterile water before bedtime, never untreated tap water.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Avoid using fast decongestant drops beyond 4 or 5 days, because daily use triggers rebound swelling that makes congestion harder to clear.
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
                  When to Seek Urgent Medical Care
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#e2c6c2] leading-relaxed">
                Get examined in person right away if allergy symptoms turn into severe breathing trouble or sinus infection warning signs:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#e2c6c2]">
                <li>• Audible wheezing, chest tightness, or difficulty catching breath</li>
                <li>• Sudden swelling of lips, tongue, face, or throat (allergic emergency)</li>
                <li>• High fever with painful swelling around one eye or severe cheek pain</li>
                <li>• Persistent blockage or blood-streaked discharge from just one nostril</li>
                <li>• Thick foul-smelling discharge lasting past 10 days without relief</li>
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
                Sharing simple details helps your VitaHomeo doctor understand your airway sensitivity and choose a clear care plan:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                <li>• Time of day and seasons when sneezing or nose blockage peak</li>
                <li>• Names of allergy tablets, nasal sprays, or asthma inhalers in use</li>
                <li>• Any IgE blood allergy panel, eosinophil count, or sinus CT notes</li>
                <li>• Whether cold drinks, AC drafts, dust, or pets spark flares fast</li>
                <li>• Any associated eczema, ear pressure, snoring, or throat cough</li>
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
                Book a private video or audio consultation with state-registered homeopathic doctors experienced in chronic nasal allergies and respiratory comfort.
              </p>
            </div>

            <RandomTreatmentDoctors
              conditionLabel="Allergic Rhinitis treatment in homeopathy"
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
                Frequently Asked Questions About Allergic Rhinitis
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
                Related Respiratory, Sinus &amp; Skin Allergy Guides
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  Manage facial pressure, blocked drainage, and headaches linked with chronic nasal swelling.
                </p>
              </Link>

              <Link
                href="/treatments/asthma"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Lower Airway</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Asthma &amp; Breathing Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how upper nasal allergies interact with tight chests and nighttime coughing.
                </p>
              </Link>

              <Link
                href="/treatments/urticaria"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Histamine</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Urticaria (Hives) Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Explore itch and wheal calm strategies when immune histamine sensitivity affects skin too.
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
                  Gentle daily skin barrier protection for families living with allergic skin tendencies.
                </p>
              </Link>

              <Link
                href="/treatments/food-allergies"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Sensitivity</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Food Allergies &amp; Sensitivities
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Spot mild oral tickles or food reactions linked with seasonal plant pollen allergies.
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
                  Browse digestive, hormonal, skin, respiratory, child health, and wellness pages.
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
                    href="https://www.nhs.uk/conditions/allergic-rhinitis/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Allergic Rhinitis Symptoms, Causes &amp; Prevention
                  </a>
                </li>
                <li>
                  <a
                    href="https://medlineplus.gov/ency/article/000813.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH MedlinePlus Medical Encyclopedia: Allergic Rhinitis Overview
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
                Take a Calm Step Towards Clear Mornings &amp; Easy Breathing
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing allergic rhinitis starts with cleaner bedroom air, safe saline rinses, knowing your triggers, and getting steady medical advice you can trust.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore Allergic Rhinitis treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person doctor visit. Keep prescribed asthma inhalers steady, and go to a hospital right away for wheezing, tight chest, or facial swelling.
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

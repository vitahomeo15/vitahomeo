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

export function UlcerativeColitisTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for Ulcerative Colitis support treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is Ulcerative Colitis support treatment in homeopathy?",
      paragraphs: [
        "Ulcerative Colitis support treatment in homeopathy uses detailed case review to look at bowel patterns, food sensitivities, stress, and energy levels. A doctor selects gentle oral remedies for personal comfort.",
        "This care works alongside your regular gastroenterologist plan. It focuses on daily gut ease, sleep quality, and emotional steadiness rather than replacing hospital IBD medicines."
      ]
    },
    {
      q: "Can homeopathy cure Ulcerative Colitis completely?",
      paragraphs: [
        "No medical system guarantees a permanent cure for Ulcerative Colitis because it is a chronic immune-linked bowel illness. Honest doctors focus on helping you reach and hold calm remission safely.",
        "Long-term healing relies on regular gastroenterologist checkups, steady prescribed medicines, calm eating habits, and individualized supportive care."
      ]
    },
    {
      q: "Should I stop mesalamine, steroids, or biologics when starting homeopathy?",
      paragraphs: [
        "Never stop prescribed mesalamine, steroid tapers, immunomodulators, or biologic infusions on your own. Stopping standard IBD drugs abruptly can spark a dangerous colon flare.",
        "Bring your complete prescription list to your VitaHomeo consultation so homeopathic support fits safely beside your treating specialist's plan."
      ]
    },
    {
      q: "How is Ulcerative Colitis different from IBS?",
      paragraphs: [
        "IBS causes tummy pain, gas, and loose or hard stools without tissue sores or bleeding inside the colon wall. Colonoscopy scans look normal in people who only have IBS.",
        "Ulcerative Colitis causes real lining swelling and tiny ulcers in the large bowel. That is why rectal bleeding, mucus, high fecal calprotectin, and anemia can appear."
      ]
    },
    {
      q: "What foods feel safest during an Ulcerative Colitis flare-up?",
      paragraphs: [
        "During active flares, warm low-residue food is easier on sore colon tissue. Soft moong dal khichdi, white rice kanji, ripe banana, and stewed peeled apple sit gently in most tummies.",
        "Skip raw salads, spicy chili, deep-fried snacks, whole corn, seeds, fizzy soda, and strong milk coffee until bowel urgency slows down."
      ]
    },
    {
      q: "Can milk or dairy make colitis flares feel worse?",
      paragraphs: [
        "Many adults lose gut enzymes that digest milk sugar while the bowel lining is inflamed. Plain cow milk, ice cream, and heavy paneer can trigger gas and watery trips right away.",
        "Some patients handle small bowls of fresh homemade curd better once stools settle. Test tiny amounts during calm remission instead of active flare weeks."
      ]
    },
    {
      q: "How does daily stress affect colon flares?",
      paragraphs: [
        "Worry and sleepless nights do not cause Ulcerative Colitis by themselves, yet strong stress hormones speed up bowel muscle spasms quickly. Many patients notice loose motions right after family or work tension.",
        "Protecting regular sleep hours, quiet breathing routines, and slower mealtimes helps keep the brain-gut nerve loop calmer between doctor visits."
      ]
    },
    {
      q: "Which blood and stool tests help doctors track colitis safely?",
      paragraphs: [
        "Doctors watch stool fecal calprotectin to see how much swelling sits inside the colon without doing scans every month. Blood tests check hemoglobin, ferritin, CRP, ESR, and vitamin B12.",
        "Sharing recent lab printouts and colonoscopy summaries during an online VitaHomeo visit gives your doctor clear facts right from day one."
      ]
    },
    {
      q: "Are over-the-counter painkillers safe with Ulcerative Colitis?",
      paragraphs: [
        "Common NSAID pain pills like ibuprofen, diclofenac, or aspirin can irritate both the stomach and the colon lining, sometimes lighting up a fresh colitis flare.",
        "Always check with your gastroenterologist before taking joint or headache painkillers, and use safer doctor-approved alternatives whenever possible."
      ]
    },
    {
      q: "When does Ulcerative Colitis need emergency hospital care?",
      paragraphs: [
        "Go to a hospital right away if you pass heavy blood or clots, run a fever above 100.4 F, feel dizzy when standing, or notice tight belly swelling.",
        "Severe nonstop pain, extreme weakness, or passing six or more bloody stools in 24 hours are warning signs that need fast inpatient specialist care."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/ulcerative-colitis#webpage",
        "url": "https://www.vitahomeo.com/treatments/ulcerative-colitis",
        "name": "Ulcerative Colitis Support Treatment in Homeopathy: Flare Care & Diet",
        "description": "Looking for Ulcerative Colitis support treatment in homeopathy? Learn safe flare habits, diet stages, lab monitoring, and consult verified VitaHomeo doctors.",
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
            "name": "Ulcerative Colitis",
            "alternateName": ["UC", "Inflammatory Bowel Disease", "Ulcerative Proctitis"],
            "code": {
              "@type": "MedicalCode",
              "code": "K51.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Supportive Constitutional Homeopathic Care alongside Gastroenterology"
              },
              {
                "@type": "LifestyleModification",
                "name": "Low-Residue Flare Diet, Electrolyte Hydration & Regular GI Lab Tracking"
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
        "dateModified": "2026-12-12",
        "lastReviewed": "2026-12-12"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/treatments/ulcerative-colitis#faq",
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
        "@id": "https://www.vitahomeo.com/treatments/ulcerative-colitis#breadcrumbs",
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
            "name": "Ulcerative Colitis Support Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/treatments/ulcerative-colitis"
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
            <span className="text-ink dark:text-white font-bold">Ulcerative Colitis Support Treatment in Homeopathy</span>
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
                  Chronic IBD Supportive Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Ulcerative Colitis Support Treatment in Homeopathy: Flare Care &amp; Daily Comfort
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Steady Supportive Habits, Gentle Meal Planning, and Honest Specialist Coordination
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Ulcerative Colitis support treatment in homeopathy helps people manage colon flares, tummy cramps, and fatigue alongside their regular gastroenterologist care.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you will find clear steps on flare versus remission foods, safe lab tracking, urgent warning signs, and online consultations with verified VitaHomeo doctors.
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
                Online Consultations | Keep GI Medicines Safe | Lab-Aware Reviews | Verified Doctors
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/ulcerative-colitis/ulcerative-colitis-support-treatment-homeopathy.svg"
                  alt="Illustration comparing active ulcerative colitis flare lining with calm remission goals and VitaHomeo consultation steps"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Supportive Care Overview: Active flare comfort, lab monitoring, and calm remission goals alongside GI medicine.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: UNDERSTANDING ULCERATIVE COLITIS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Colitis Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Happens Inside the Colon in Ulcerative Colitis?
              </h2>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
              <p>
                Ulcerative Colitis is a long-term condition where the inner lining of your large intestine (colon and rectum) becomes red, swollen, and sore with tiny shallow ulcers.
              </p>
              <p>
                Unlike <Link href="/treatments/ibs" className="font-semibold text-brand underline decoration-brand/40 hover:text-brand-dark">IBS</Link>, where the bowel looks healthy on scans, ulcerative colitis shows real surface inflammation under a colonoscopy scope and raises inflammatory lab markers.
              </p>
              <p>
                Most people go through two repeating phases: quiet months of remission with normal stools, and sudden flare-up weeks when urgency, cramping, blood streaks, and tiredness return.
              </p>
              <p>
                Doctors group the condition by where swelling sits, such as the lower rectum (proctitis), the left side of the belly, or across the whole colon (pancolitis).
              </p>
              <p className="text-sm text-muted-text dark:text-[#8ba389]">
                Reference overview:{" "}
                <a
                  href="https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand font-semibold underline inline-flex items-center gap-1"
                >
                  NIH NIDDK Ulcerative Colitis Guide <ExternalLink className="w-3.5 h-3.5" />
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: COMMON SYMPTOMS & EXTRA-INTESTINAL SIGNS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Symptom Recognition</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Daily Symptoms Patients Experience During Flares
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Symptoms often start slowly over a few weeks, though stomach infections or skipped medicines can make them spike faster.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Blood & Mucus in Stools",
                  text: "Bright red blood streaks, dark clots, or jelly-like mucus appear when raw ulcers inside the lower colon shed fluid during a bowel movement."
                },
                {
                  title: "Sudden Bowel Urgency",
                  text: "People often feel a sharp rush to reach the bathroom within seconds, sometimes waking up two or three times during the night."
                },
                {
                  title: "Left-Side Belly Cramps",
                  text: "Squeezing pain across the lower left abdomen before stools pass is classic, accompanied by a heavy feeling of incomplete emptying (tenesmus)."
                },
                {
                  title: "Tiredness & Low Iron",
                  text: "Steady blood loss and poor nutrient uptake drain iron stores quietly, leaving legs heavy, skin pale, and daily concentration weak."
                },
                {
                  title: "Low Appetite & Weight Drop",
                  text: "Fear of stomach cramps makes many people skip full meals, leading to unintentional weight loss and weaker muscle strength over months."
                },
                {
                  title: "Joint Aches & Mouth Sores",
                  text: "Swelling can show outside the gut too, causing sore knees or ankles, painful mouth cankers, or mild red tender bumps on the shins."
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

        {/* ================= SECTION 4: WHAT DRIVES FLARES? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Flare Triggers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Why Does Ulcerative Colitis Flare Up Suddenly?
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                An overactive immune signal mistakes helpful gut bacteria for invaders. Everyday habits do not create this illness, yet several clear triggers wake up quiet inflammation.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  icon: <Flame className="w-5 h-5 text-brand" />,
                  heading: "Stopping Maintenance Meds Early",
                  desc: "Once stools look clear, many patients stop daily tablets too soon. Without steady upkeep prescribed by your GI specialist, silent lining swelling returns weeks later."
                },
                {
                  icon: <AlertTriangle className="w-5 h-5 text-brand" />,
                  heading: "Stomach Bugs & Food Infections",
                  desc: "Traveler diarrhea, tainted street water, or courses of strong antibiotics upset gut bacteria balance and frequently spark a weeks-long colitis relapse."
                },
                {
                  icon: <HeartPulse className="w-5 h-5 text-brand" />,
                  heading: "NSAID Painkillers",
                  desc: "Over-the-counter pain tablets like ibuprofen, diclofenac, or naproxen thin out protective bowel mucus and can trigger fresh bleeding within days."
                },
                {
                  icon: <Sparkles className="w-5 h-5 text-brand" />,
                  heading: "High Stress & Sleep Loss",
                  desc: "Exam stress, bereavement, or repeated late shifts disturb gut-brain nerves. While stress alone does not cause colitis, it frequently worsens cramps and urgency."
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
              Clinical symptom overview:{" "}
              <a
                href="https://www.nhs.uk/conditions/ulcerative-colitis/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand font-semibold underline inline-flex items-center gap-1"
              >
                UK NHS Ulcerative Colitis Causes &amp; Living Guide <ExternalLink className="w-3.5 h-3.5" />
              </a>
              .
            </p>
          </div>
        </section>

        {/* ================= SECTION 5: HOW SUPPORTIVE HOMEOPATHY HELPS SAFELY ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Honest Care Approach</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Ulcerative Colitis Support Treatment in Homeopathy Works Safely
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Ulcerative Colitis support treatment in homeopathy centers on whole-person comfort, realistic targets, and close respect for your gastroenterology care.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  What Homeopathic Support Focuses On
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Tracking exact stool frequency, mucus timing, cramp warmth/cold relief, and night waking patterns.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Choosing gentle constitutional remedies matched to stress reactivity, weak appetite, and poor sleep.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Encouraging steady hydration, soft low-residue flare foods, and calm nervous system recovery.</span>
                  </li>
                </ul>
              </div>

              <div className="p-7 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
                <h3 className="font-bold text-ink dark:text-white text-xl font-display">
                  Non-Negotiable Safety Guardrails
                </h3>
                <ul className="space-y-3 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Never pause prescribed mesalamine, steroid tapers, or biologic infusions without your gastroenterologist.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Keep up with scheduled colonoscopies, fecal calprotectin tests, and blood hemoglobin reviews.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
                    <span>Use emergency hospital services quickly whenever high fever, heavy bleeding, or dehydration starts.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: VISUAL DIET & DAILY ROUTINE GUIDES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-12">
            <div className="max-w-3xl space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Eating Gently &amp; Protecting Daily Energy
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Food does not cause Ulcerative Colitis, yet adjusting meal texture between active flares and calm remission lowers painful cramping sharply.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Guide 1: Flare vs Remission Meals */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/ulcerative-colitis/ulcerative-colitis-flare-vs-remission-meals.svg"
                    alt="Chart showing soft low-residue foods during an ulcerative colitis flare versus gentle nourishing foods in remission"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    1. Switch Food Texture by Phase
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    During flare weeks, small meals of well-cooked moong khichdi, rice kanji, peeled ripe banana, or stewed apple rest a tender colon lining cleanly.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Once stools settle, rebuild protein slowly with soft eggs, boiled fish, thin dal, and well-cooked pumpkin or bottle gourd while watching tolerance.
                  </p>
                </div>
              </div>

              {/* Guide 2: Hydration, Tracking & Stress */}
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-3xl overflow-hidden shadow-xs flex flex-col">
                <div className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30">
                  <Image
                    src="/treatments/ulcerative-colitis/ulcerative-colitis-hydration-stress-care.svg"
                    alt="Diagram highlighting electrolyte hydration, stool and lab logs, restful sleep, and coordinated IBD care"
                    width={800}
                    height={600}
                    className="w-full h-auto object-cover"
                  />
                </div>
                <div className="p-7 space-y-3 flex-1">
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                    2. Hydrate, Log Labs &amp; Guard Sleep
                  </h3>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Frequent watery trips drain fluids and salt fast. Sip plain water, ORS, or fresh coconut water slowly rather than gulping cold fizzy drinks.
                  </p>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                    Keep a neat notebook of bathroom counts, bleeding days, calprotectin scores, and blood iron checks so every specialist sees the clear trend.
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
                  When to Seek Urgent Hospital Care
                </h2>
              </div>
              <p className="text-sm sm:text-base text-body-text dark:text-[#e2c6c2] leading-relaxed">
                Online consultations cannot treat severe acute colitis flares. Go to an emergency hospital department immediately if any warning sign below appears:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#e2c6c2]">
                <li>• Heavy rectal bleeding or toilet bowls filled with bright red blood</li>
                <li>• Six or more bloody bowel movements inside 24 hours</li>
                <li>• Fever over 100.4 F, chills, or racing heartbeat while resting</li>
                <li>• Hard, swollen, painful belly or inability to pass gas</li>
                <li>• Dizziness, faintness, or dry mouth from fast fluid loss</li>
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
                Good notes help your VitaHomeo doctor understand your gut history smoothly and give honest guidance alongside your specialist:
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                <li>• Your latest colonoscopy report and biopsy notes</li>
                <li>• Recent hemoglobin, ferritin, CRP, vitamin D, B12, and calprotectin labs</li>
                <li>• Exact doses of mesalamine, suppositories, steroids, or biologics</li>
                <li>• A 7-day note of stool frequency, urgency, pain times, and trigger foods</li>
                <li>• Your main daily concerns, fatigue level, and sleep pattern</li>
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
                Speak privately with registered homeopathic doctors who review your gastroenterology reports, symptom timeline, and nutrition needs carefully.
              </p>
            </div>

            <RandomTreatmentDoctors
              conditionLabel="Ulcerative Colitis support treatment in homeopathy"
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
                Frequently Asked Questions About Ulcerative Colitis Care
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
                Related Digestive, Joint &amp; Stress Support Guides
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
                  See how IBS spasms and gas differ from inflammatory bowel flares and learn daily calm meals.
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
                  Learn gentle evening meal habits when medicine courses stir up sour reflux or throat burning.
                </p>
              </Link>

              <Link
                href="/treatments/arthritis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Joint Comfort</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Arthritis &amp; Joint Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand knee or ankle aches linked with bowel flares and gentle NSAID-free comfort options.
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
                  Ease nervous tension that often amplifies urgent bathroom trips during busy seasons.
                </p>
              </Link>

              <Link
                href="/treatments/sleep-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Rest &amp; Recovery</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Sleep Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Rebuild deep nighttime sleep after steroid courses or overnight tummy urgency interrupt rest.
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
                  Browse digestive, autoimmune, skin, women&apos;s health, and respiratory wellness pages.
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
                    href="https://www.niddk.nih.gov/health-information/digestive-diseases/ulcerative-colitis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Diabetes and Digestive Diseases (NIDDK): Ulcerative Colitis Patient Guide
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/ulcerative-colitis/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Ulcerative Colitis Symptoms, Causes &amp; Care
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
                Take a Calm Step Towards Steadier Bowel Comfort &amp; Remission Care
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing colitis takes patient teamwork with your gastroenterologist, steady prescribed treatment, gentle food choices, and clear everyday support.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore Ulcerative Colitis support treatment in homeopathy alongside your regular medical plan, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace gastroenterologist care. Never stop prescribed IBD medicines abruptly, and go to a hospital right away for heavy bleeding, fever, or severe belly pain.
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

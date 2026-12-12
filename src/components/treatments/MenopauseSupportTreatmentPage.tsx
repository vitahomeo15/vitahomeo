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
  Thermometer,
  Sparkles,
  ExternalLink,
  HeartPulse,
  FileText
} from "lucide-react";

export function MenopauseSupportTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for menopause support treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is menopause support treatment in homeopathy?",
      paragraphs: [
        "Menopause support treatment in homeopathy helps ease hot flashes, night sweats, and sleep trouble without synthetic hormones. A doctor checks your bleeding timeline, stress, joint pain, and digestion first.",
        "Using those personal clues, gentle oral remedies are matched to calm everyday discomfort. This pairs cleanly with cool cotton sleep habits, strength walks, and calcium-rich home foods."
      ]
    },
    {
      q: "At what age does menopause usually happen in Indian women?",
      paragraphs: [
        "Menopause is reached when you go 12 straight months without a period. For many women in India, that happens between ages 45 and 52.",
        "Perimenopause starts several years earlier as estrogen drops unevenly, bringing skipped dates, sudden heat waves, and lighter or heavier bleeds."
      ]
    },
    {
      q: "Is homeopathy a type of Hormone Replacement Therapy (HRT)?",
      paragraphs: [
        "No, homeopathic remedies do not contain estrogen, progesterone, or synthetic steroid hormones. Doctors use personalized micro-doses meant to help your body adjust more comfortably during hormone shifts.",
        "Always check with your gynecologist if HRT is medically recommended for early menopause or bone protection."
      ]
    },
    {
      q: "Why do sudden hot flashes and night sweats hit even inside cool rooms?",
      paragraphs: [
        "Lower estrogen briefly confuses your brain's temperature thermostat. It misreads tiny normal body warmth as overheating and opens skin blood vessels rapidly to cool you down.",
        "That quick reaction triggers flushing across the face and neck, followed by sweating and sudden chills afterward."
      ]
    },
    {
      q: "How long does homeopathic menopause support usually take?",
      paragraphs: [
        "Body adjustment varies from person to person depending on sleep, stress, and thyroid health. Many women notice milder hot flashes and calmer sleep within 4 to 8 weeks.",
        "Steady emotional balance and long-term comfort commonly build over 3 to 6 months of regular follow-ups."
      ]
    },
    {
      q: "Why does menopause affect bone strength and heart health later on?",
      paragraphs: [
        "Estrogen quietly protects calcium inside bones and keeps blood vessels flexible. Once levels stay low after menopause, bone loss speeds up and cholesterol can drift higher.",
        "Weight-bearing walks, calcium-rich foods, vitamin D checks, and blood pressure monitoring protect long-term strength cleanly."
      ]
    },
    {
      q: "Are perimenopause symptoms sometimes confused with thyroid trouble?",
      paragraphs: [
        "Yes, tiredness, sudden sweating, weight gain, hair shedding, and mood changes look very similar in both menopause and thyroid imbalance.",
        "A quick TSH blood test clears up whether thyroid support is needed alongside midlife care. Read our thyroid care guide to compare signs."
      ]
    },
    {
      q: "What triggers make hot flashes happen more often?",
      paragraphs: [
        "Hot chai, strong coffee, spicy dinner masala, alcohol, tight synthetic clothes, and stressful rush often set off warm flushing waves within minutes.",
        "Dressing in light cotton layers and sipping cool plain water helps settle sudden heat spikes fast."
      ]
    },
    {
      q: "Can vaginal dryness and bladder frequency also happen during menopause?",
      paragraphs: [
        "Yes, thinning tissue from lower estrogen causes vaginal dryness, discomfort during intimacy, and more frequent urine urges or urinary infections.",
        "Tell your gynecologist or VitaHomeo doctor openly without hesitation, as safe local moisturizers or medical options ease these symptoms well."
      ]
    },
    {
      q: "When is bleeding around menopause a red flag that needs quick doctor checks?",
      paragraphs: [
        "Any vaginal bleeding or even light spotting that shows up after 12 full period-free months must be checked promptly by a gynecologist.",
        "Also book an early clinic review for very heavy bleeding with clots, bleeding after intimacy, or new pelvic pain."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy",
        "name": "Menopause Support Treatment in Homeopathy: Hot Flashes, Sleep and Daily Care",
        "description": "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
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
            "name": "Menopause & Perimenopause Symptoms",
            "alternateName": ["Menopause", "Perimenopause", "Vasomotor Hot Flashes"],
            "code": {
              "@type": "MedicalCode",
              "code": "N95.1",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Calcium-Rich Diet, Strength Walks & Cool Sleep Hygiene"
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
        "@id": "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Menopause Support Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Menopause Support Treatment in Homeopathy</span>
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
                  Midlife &amp; Women&apos;s Wellness
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Menopause Support Treatment in Homeopathy: Hot Flashes, Sleep and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Cool Sudden Sweats, Protect Bone Strength, and Navigate Midlife Calmly
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Menopause support treatment in homeopathy helps women manage hot flashes, broken sleep, and mood shifts through midlife with calm personal care. Waking up drenched in sweat or feeling drained at work takes a quiet toll.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you can learn in plain words how perimenopause changes your body, everyday triggers behind heat surges, and protective bone habits. You can also consult verified doctors online at VitaHomeo.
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
                  src="/treatments/menopause/menopause-support-treatment-homeopathy-consultation.jpg"
                  alt="Indian woman in her late 40s having a calm online video consultation for menopause support treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Discussing hot flashes, sleep quality, joint stiffness, and bone nutrition comfortably from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT HAPPENS IN PERIMENOPAUSE & MENOPAUSE ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Natural Transition</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Happens Inside the Body During Perimenopause and Menopause?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Menopause is a natural biological milestone rather than a disease. Over several transition years called perimenopause, ovaries slowly wind down egg release and lower estrogen and progesterone levels.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As explained in the{" "}
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/menopause"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                World Health Organization (WHO) Menopause Fact Sheet
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , menopause is marked once a woman completes 12 consecutive months with zero menstrual periods.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Because estrogen receptors sit inside your brain, skin, joints, bladder, and bones, this hormonal shift touches temperature control, sleep depth, mood, and bone renewal all at once.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Thermometer className="w-5 h-5 text-brand" />
                  Body Thermostat
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Shifting estrogen narrows your comfort zone, setting off quick waves of heat and sweating.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Uneven Cycles First
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  In early perimenopause, periods can turn shorter, longer, or heavier before stopping fully.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Bone &amp; Heart Shift
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Lower post-menopause estrogen means bones and blood pressure need steadier routine care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: STAGES & AREAS OF MENOPAUSE CHANGE ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Transition Areas</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Main Ways Menopause Affects Body and Mind
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Every woman crosses menopause on her own path. As detailed in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/menopause-and-perimenopause/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Menopause and Perimenopause Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , four key areas show up most often.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  HEAT &amp; SWEATING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Hot Flashes &amp; Night Sweats
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Sudden warmth rushes up your chest, neck, and face for a few minutes, often followed by racing heartbeats or cold shivers at night.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Waking repeatedly to change damp bedclothes leaves deep daytime exhaustion.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  SLEEP &amp; EMOTIONS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Mood Swings, Anxiety &amp; Brain Fog
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Hormone dips combined with 3:00 AM wakeups trigger sudden irritability, low mood, anxious spells, and annoying forgetfulness with names or keys.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Compare connected emotional support on our{" "}
                  <Link href="/treatments/anxiety" className="text-brand underline hover:text-brand-dark font-semibold">
                    anxiety care page
                  </Link>{" "}
                  and{" "}
                  <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark font-semibold">
                    sleep guide
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  BONES &amp; JOINTS
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Achy Morning Joints &amp; Bone Thinning
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Dry stiffness across knees, hips, and knuckles commonly shows up around midlife. Bones also shed calcium faster over the first five years after final periods.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Read practical joint tips on our{" "}
                  <Link href="/arthritis-care-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                    arthritis care guide
                  </Link>{" "}
                  and plan vitamin D checks.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  SKIN, BLADDER &amp; METABOLISM
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Dryness, Weight Shift &amp; Urinary Urgency
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Thinning moisture barrier brings dry skin, vaginal soreness, urinary tract leaks when laughing, and slower calorie burn around the waistline.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Keep routine checks on{" "}
                  <Link href="/hypertension" className="text-brand underline hover:text-brand-dark font-semibold">
                    blood pressure
                  </Link>{" "}
                  and{" "}
                  <Link href="/diabetes-support" className="text-brand underline hover:text-brand-dark font-semibold">
                    blood sugar
                  </Link>{" "}
                  after age 45.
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
                Common Menopause Symptoms and Daily Triggers
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Spotting which daily habits set off heat flushes gives you calm control right away. Most women recognize several of these signs and sparks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Sudden Face Flushing", desc: "Warm waves spreading across cheeks, ears, and chest lasting 1 to 5 minutes." },
                { title: "Interrupted 3 AM Sleep", desc: "Waking sweaty or restless and struggling to drift back asleep comfortably." },
                { title: "Skipped or Erratic Bleeding", desc: "Longer gaps between periods or unpredictable spotting during transition years." },
                { title: "Mood Shifts & Brain Fog", desc: "Quick tears, low patience, and slower concentration on busy work mornings." },
                { title: "Vaginal Dryness & Bladder Leaks", desc: "Thinning sensitive tissues making intimacy sore or coughing leaks frequent." },
                { title: "Joint Ache & Hair Thinning", desc: "Stiff fingers on waking alongside drier skin and finer scalp hair." },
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
                Everyday Sparks Behind Strong Hot Flashes
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Hot Chai, Coffee &amp; Spices:</strong> Piping-hot drinks, chili masala, and alcohol open skin vessels quickly.</p>
                <p>&bull; <strong>Tight Synthetic Fabrics:</strong> Polyester kurtas trap body heat compared to airy light cotton or linen layers.</p>
                <p>&bull; <strong>Mental Rushing &amp; Stress:</strong> High adrenaline narrows your temperature buffer. See <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care</Link>.</p>
                <p>&bull; <strong>Stuffy Warm Bedrooms:</strong> Sleeping in heavy blankets without fan airflow worsens midnight sweat episodes.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  Post-Menopause Signs That Need Prompt Gynecologist Review
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                See a gynecologist promptly if any vaginal bleeding or pink spotting starts after going 12 full months without a period. Post-menopausal bleeding always needs a quick check.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also get urgent medical care for chest tightness, racing dizziness, sudden heavy clotting bleeds, or painful bone fractures from tiny falls.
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
                How Menopause Support Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Menopause support treatment in homeopathy looks at your whole symptom map instead of offering one standard hormone pill. Your doctor takes time to understand how midlife feels for you.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During your visit, the doctor notes what time hot flashes strike, how sleep breaks, whether anxiety or tearfulness rises, and any{" "}
              <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark">thyroid changes</Link> or joint stiffness.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Gentle non-hormonal remedies support your transition alongside calcium-rich Indian foods and simple movement. If periods are still irregular or heavy before stopping, read our{" "}
              <Link href="/menstrual-disorders-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                menstrual disorders page
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Thyroid, Calcium &amp; Gynecologist Checkups
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Never stop prescribed thyroid medicines, calcium-vitamin D supplements, blood pressure tablets, or gynecologist care suddenly. Keep yearly preventive health checks and bone density scans on track.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Share every prescription and supplement with your VitaHomeo doctor so all supportive care fits together safely.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY COMFORT & BONE NUTRITION HABITS (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Steps for Cool Sleep and Strong Bones
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Small cooling tweaks at night and calcium-rich plates during the day keep midlife energy bright and steady.
              </p>
            </div>

            {/* Habit 1: Cool Sleep Hygiene */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Cool Bedding, Cotton Layers, and Calm Bedtime Rituals
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Keeping your sleeping corner cool and breathable cuts midnight sweat awakenings smoothly without disturbing your partner or routine.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Choose crisp cotton sheets:</strong> Light organic cotton bedding lets body warmth escape much faster than polyester covers.</p>
                  <p>&bull; <strong>Keep cool water bedside:</strong> Sip small sips of room-temperature or cool water right when a heat wave begins.</p>
                  <p>&bull; <strong>Pause hot spicy dinners:</strong> Keep evening meals light and avoid late caffeine or fiery chili before sleep.</p>
                  <p>&bull; <strong>Practice slow breathing:</strong> Five minutes of paced deep belly breathing eases sudden flushing and calms racing thoughts.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/menopause/menopause-cool-sleep-hot-flash-care.jpg"
                      alt="Bright minimalist bedroom corner with light-sage cotton bedding, ceramic water carafe, glass, and airy curtains for cool menopause sleep"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Breathable cotton sheets, fresh air, and cool water nearby make night sweats far easier to manage.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Calcium, Protein & Strength Walks */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Calcium-Rich Home Foods, Protein, and Strength Walks
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Protecting bone density and muscle tone becomes twice as helpful after age 45. Indian everyday ingredients deliver great calcium naturally.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/menopause/menopause-bone-heart-nutrition-meals.jpg"
                      alt="Sunlit table flat-lay with ragi flatbread, paneer and spinach bowl, soaked almonds, black sesame seeds, curd, and herbal tea for bone health"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Ragi, sesame seeds, paneer, curd, and leafy greens nourish bones and steady midlife metabolism gently.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Eat daily calcium sources:</strong> Include ragi roti, roasted sesame seeds, fresh curd, paneer, and leafy greens cleanly.</p>
                  <p>&bull; <strong>Get mild morning sunlight:</strong> Ten to fifteen minutes of soft early sun plus vitamin D checks keeps calcium absorbing into bone.</p>
                  <p>&bull; <strong>Do weight-bearing walks:</strong> Brisk outdoor walks, stairs, and gentle hand weights keep hips, spine, and heart strong.</p>
                  <p>&bull; <strong>Add clean protein daily:</strong> Dal, sprouts, soy tofu, nuts, and eggs protect lean muscle as metabolism slows slightly.</p>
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
                How Online Menopause Support Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Speaking calmly with a verified specialist from home gives you attentive support without clinic rushing.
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
                  Message our team with your menopause questions and pick a time slot that suits your day.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Health Reports</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Review thyroid labs, vitamin D levels, blood pressure logs, and hot flash triggers on video.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Review</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, calcium-rich food habits, and scheduled check-in reviews.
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
              conditionLabel="menopause support treatment in homeopathy"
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
                Frequently Asked Questions About Menopause Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to common patient questions about menopause support treatment in homeopathy, hot flashes, sleep, and bone safety:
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
                Explore Connected Midlife, Bone &amp; Sleep Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Menopause touches sleep depth, thyroid health, joint strength, and blood pressure. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/menstrual-disorders-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Cycle Transition</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Menstrual Disorders Treatment
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Navigate irregular or heavy perimenopausal bleeds safely with iron and scan checks.
                </p>
              </Link>

              <Link
                href="/treatments/sleep-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Restful Sleep</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Sleep Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Build cooler bedroom routines to reduce 3:00 AM wakeups and daytime fatigue.
                </p>
              </Link>

              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Hormone Check</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Tell overlapping midlife tiredness and heat waves apart from thyroid imbalance.
                </p>
              </Link>

              <Link
                href="/arthritis-care-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Bone &amp; Joints</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Arthritis Care in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn gentle movement and joint-soothing habits for stiff midlife knees and hands.
                </p>
              </Link>

              <Link
                href="/hypertension"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Heart Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Hypertension &amp; Blood Pressure Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Monitor midlife heart numbers smoothly through steady salt habits and walks.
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
                  Browse women&apos;s health, joint, skin, metabolic, and mental wellness pages on VitaHomeo.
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
                    href="https://www.who.int/news-room/fact-sheets/detail/menopause"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    World Health Organization (WHO): Menopause Fact Sheet &amp; Healthy Ageing Guidance
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/menopause-and-perimenopause/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Menopause &amp; Perimenopause Symptoms Overview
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
                Take a Calm Step Towards Cooler Nights &amp; Stronger Days
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing menopause starts with cool sleep habits, calcium-rich Indian meals, and supportive doctor advice.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore menopause support treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person gynecology visit. Do not stop prescribed thyroid, bone, or blood pressure medicines suddenly, and seek prompt care for post-menopausal bleeding.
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

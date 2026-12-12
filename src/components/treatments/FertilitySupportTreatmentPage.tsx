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

export function FertilitySupportTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for fertility support treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is fertility support treatment in homeopathy?",
      paragraphs: [
        "Fertility support treatment in homeopathy looks at both partners' overall health instead of focusing on lab numbers alone. A doctor asks about cycle regularity, ovulation signs, stress levels, sleep quality, digestion, and past medical reports.",
        "Using those personal details, gentle oral remedies are chosen to support general wellness and hormone steadiness. This works best alongside healthy nutrition, fertile-window tracking, and routine medical scans."
      ]
    },
    {
      q: "When should a couple book a fertility checkup?",
      paragraphs: [
        "Doctors usually suggest an evaluation if you have tried to conceive naturally for 12 months without success. If the female partner is 35 or older, seeing a specialist after 6 months is wise.",
        "Book earlier right away if periods are very irregular, if you have PCOD or thyroid trouble, or if there is a past pelvic infection."
      ]
    },
    {
      q: "Does fertility evaluation check both male and female partners?",
      paragraphs: [
        "Yes, conception takes healthy inputs from both partners equally. Roughly one in three fertility struggles connects partly or mostly to male sperm count, shape, or movement.",
        "Simple semen analysis, basic female hormone blood work, and ultrasound scans save months of guesswork before starting any care plan."
      ]
    },
    {
      q: "Can homeopathy fix blocked fallopian tubes or replace IVF?",
      paragraphs: [
        "No medical home remedy can truthfully promise to reopen physical scar tissue or completely blocked tubes by itself. Structural tube blockages or severe male-factor issues need honest in-person gynecology or fertility clinic care.",
        "Homeopathy serves safely as general supportive wellness care to ease stress, back up cycle balance, or support body health alongside medical guidance."
      ]
    },
    {
      q: "Is it safe to take homeopathy while planning IUI or IVF?",
      paragraphs: [
        "Many couples ask about supportive stress and sleep care while going through fertility procedures. Always share every pill, hormone shot, or supplement with both your fertility doctor and your homeopathic practitioner.",
        "Never mix unverified powders or strong herbal mixes during an IVF stimulation cycle without clear approval from your fertility specialist."
      ]
    },
    {
      q: "How do irregular periods or PCOD affect chances of conceiving?",
      paragraphs: [
        "Conception depends on one healthy egg releasing each month around mid-cycle. When PCOD or thyroid imbalance delays periods, eggs may not release on a predictable schedule.",
        "Steadying insulin, sleeping well, and addressing irregular cycles often improves monthly ovulation timing gently."
      ]
    },
    {
      q: "How long does constitutional fertility support usually take?",
      paragraphs: [
        "Egg maturation and new sperm development each take about 3 months from start to finish. Because of that natural timeline, consistent wellness care usually spans 4 to 9 months.",
        "Tracking fertile signs cleanly and keeping regular 4-week follow-ups lets your doctor watch steady shifts without guesswork."
      ]
    },
    {
      q: "What lifestyle habits hurt male and female fertility most?",
      paragraphs: [
        "Smoking, regular alcohol, poor sleep, high scrotal heat from tight laptops, and uncontrolled blood sugar lower egg and sperm quality quickly.",
        "Stopping tobacco, staying hydrated, eating leafy greens, and maintaining a calm moderate weight make a real measurable difference."
      ]
    },
    {
      q: "Which medical reports should we keep ready before our VitaHomeo call?",
      paragraphs: [
        "Keep recent pelvic ultrasound scans, thyroid (TSH) results, fasting sugar or HbA1c, AMH if done, and a recent semen analysis ready to share.",
        "If no tests have been done yet, speak with our doctor first so you only book standard screening tests relevant to your case."
      ]
    },
    {
      q: "When should fertility concerns be checked urgently in person?",
      paragraphs: [
        "Seek prompt in-person care for severe pelvic pain, fever, unusual vaginal bleeding, or sudden testicular swelling or pain.",
        "Also visit a clinic immediately if a positive pregnancy test comes with sharp one-sided belly pain, shoulder tip pain, or dizziness."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy",
        "name": "Fertility Support Treatment in Homeopathy: Ovulation, Causes and Daily Care",
        "description": "Looking for fertility support treatment in homeopathy? Learn about ovulation health, couple evaluation, daily nutrition, and consult verified doctors at VitaHomeo.",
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
            "name": "Fertility & Ovulatory Support",
            "alternateName": ["Subfertility", "Ovulation Support", "Couple Fertility Wellness"],
            "code": {
              "@type": "MedicalCode",
              "code": "N97.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Fertility Nutrition, Stress Reduction & Ovulation Tracking"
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
        "@id": "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Fertility Support Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Fertility Support Treatment in Homeopathy</span>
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
                  Reproductive &amp; Couple Wellness
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Fertility Support Treatment in Homeopathy: Ovulation, Causes and Daily Care
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Support Reproductive Vitality, Calm Conception Stress, and Plan With Clarity
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Fertility support treatment in homeopathy helps couples understand hormone balance, ovulation timing, and whole-body health with calm personal care. Waiting month after month for good news can bring quiet pressure into daily life.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here you can read plain facts on how conception works, factors doctors check in both partners, and gentle daily nutrition habits. You can also consult verified doctors online at VitaHomeo.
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
                  src="/treatments/fertility-support/fertility-support-treatment-homeopathy-consultation.jpg"
                  alt="Indian couple having a calm online video consultation for fertility support treatment in homeopathy with a verified VitaHomeo doctor"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Reviewing cycle records, thyroid reports, and both partners&apos; health calmly from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: HOW CONCEPTION & FERTILITY WORK ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Conception Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Healthy Fertility Depends On in Both Partners
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Pregnancy happens when several delicate steps line up on time: a healthy egg is released, sperm travels safely through open tubes, and the womb lining stays welcoming.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              As reported by the{" "}
              <a
                href="https://www.who.int/news-room/fact-sheets/detail/infertility"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                World Health Organization (WHO) Infertility Fact Sheet
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , fertility challenges affect around one in six adults worldwide and involve male or female factors fairly equally.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              When either partner carries unchecked hormone shifts, thyroid trouble, low iron, or daily exhaustion, those monthly timing steps slow down naturally.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Calendar className="w-5 h-5 text-brand" />
                  Steady Ovulation
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Regular monthly cycles usually reflect balanced brain, thyroid, and ovarian signals.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Sperm Health
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Healthy count, forward movement, and normal shape play an equal half in every cycle.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <HeartPulse className="w-5 h-5 text-brand" />
                  Pelvic &amp; Tube Health
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Open fallopian tubes and a nourished uterine lining allow safe embryo implantation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: COMMON FACTORS BEHIND DELAYED CONCEPTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Common Causes</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Main Reasons Couples Face Delays in Conceiving
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Finding the clear reason saves months of worry. As outlined in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/infertility/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Infertility Overview
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , four key areas explain most cases.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  EGG RELEASE TIMING
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Ovulation &amp; Hormone Irregularities
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Delayed egg release is a leading cause of subfertility. Missed ovulation happens often with PCOD, thyroid disorders, very low body weight, or ongoing stress.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Explore related signs on our{" "}
                  <Link href="/pcos-pcod-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                    PCOS / PCOD care page
                  </Link>{" "}
                  and{" "}
                  <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark font-semibold">
                    thyroid guide
                  </Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  MALE PARTNER HEALTH
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Male Factor Semen Quality
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Low sperm count, sluggish swimming speed, or enlarged scrotal veins (varicocele) frequently delay conception quietly without causing pain.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Heat exposure, smoking, poor sleep, and desk sitting can dip semen parameters, yet healthy changes over 90 days often boost numbers.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  PHYSICAL PATHWAY
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Uterine Lining &amp; Tube Conditions
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Endometriosis, pelvic scarring, fibroids, or blocked tubes can physically stop egg and sperm from meeting or keep embryos from settling cleanly.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  In-person gynecology scans check structural issues clearly. Read our{" "}
                  <Link href="/menstrual-disorders-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                    menstrual disorders page
                  </Link>{" "}
                  for painful period signs.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  UNEXPLAINED &amp; LIFESTYLE
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Stress, Age &amp; Unexplained Delays
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Sometimes all basic blood tests and scans look normal yet pregnancy takes longer. Ongoing worry, missed timing windows, or hidden metabolic strain often add up.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Calming pressure and checking sugar balance can help. Check our{" "}
                  <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark font-semibold">
                    stress support guide
                  </Link>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: SIGNS & FACTORS TO WATCH ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Clues &amp; Factors</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Early Clues and Everyday Habits Worth Checking
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Subfertility rarely shows obvious pain, yet small cycle and vitality signs give early clues for your doctor review.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Irregular Cycle Length", desc: "Periods skipping past 35 days or arriving unpredictably each month." },
                { title: "Severe Period Cramps", desc: "Deep pelvic aching during periods or pain during intimacy needing scans." },
                { title: "Missed Fertile Window", desc: "Confusion tracking clear egg-white cervical mucus around ovulation days." },
                { title: "Chronic Fatigue & Low Iron", desc: "Daytime tiredness linked to low hemoglobin, vitamin D, or B12 gaps." },
                { title: "Metabolic or Thyroid Clues", desc: "Rapid waist weight gain, neck swelling, or unexpected jawline acne." },
                { title: "Emotional Strain Around Dates", desc: "Rising monthly stress that tightens sleep and drains natural intimacy." },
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

            {/* Lifestyle Triggers Matrix */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand" />
                Modifiable Habits That Quietly Lower Conception Odds
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Tobacco, Vaping &amp; Alcohol:</strong> Both nicotine and alcohol harm egg reserve quality and reduce healthy sperm shape.</p>
                <p>&bull; <strong>Uncontrolled Blood Sugar:</strong> High insulin disrupts ovulation signals. See <Link href="/diabetes-support" className="text-brand underline hover:text-brand-dark">blood sugar care</Link>.</p>
                <p>&bull; <strong>Chronic Late-Night Sleep:</strong> Under 6 hours of broken rest shifts reproductive hormone timing. Read <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep care</Link>.</p>
                <p>&bull; <strong>Laptop Heat &amp; Tight Gear:</strong> Keeping hot laptops directly on the lap or tight sauna habits lowers sperm movement.</p>
              </div>
            </div>

            {/* Urgent Alert Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  When to Seek Urgent In-Person Medical Evaluation
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Visit a hospital promptly if a missed period or positive pregnancy test brings sharp one-sided tummy pain, vaginal bleeding, dizziness, or faintness.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Also see a specialist quickly for repeated miscarriages, pelvic fever with discharge, or sudden testicular pain and swelling.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: HOW HOMEOPATHY HELPS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Individualized Support</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Fertility Support Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Fertility support treatment in homeopathy looks at both partners&apos; overall vitality instead of forcing one short-term fix. Your doctor maps physical and emotional health calmly together.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              During consultation, the doctor checks menstrual rhythm, pre-period pain, stress, sleep, appetite, and existing semen or hormone labs. Honest boundaries stay clear when structural surgery or IVF is appropriate.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Mild constitutional remedies support daily balance alongside food timing and folate-rich meals. If cycles stay irregular from hormone shifts, compare notes on our{" "}
              <Link href="/pcos-pcod-treatment-in-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                PCOS / PCOD treatment page
              </Link>.
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Safe Rules With Folic Acid, Thyroid Pills &amp; Fertility Clinics
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Never stop daily folic acid, prenatal vitamins, thyroid pills, or prescribed fertility clinic medicines without your gynecologist&apos;s approval. Keep scheduled blood tests and scans on time.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Inform your fertility team of everything you take so supportive care stays safe, transparent, and well coordinated.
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
                Simple Everyday Steps to Nourish Fertility Health
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Both eggs and sperm respond closely to daily fuel, sleep rhythm, and stress relief over a 90-day window. Gentle habits build strong foundations.
              </p>
            </div>

            {/* Habit 1: Folate & Antioxidant Nutrition */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Folate, Zinc, and Antioxidant-Rich Indian Home Meals
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Colorful home foods supply natural folate, zinc, iron, and healthy fats needed for healthy cell growth in both men and women.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Eat daily greens &amp; sprouts:</strong> Spinach, methi, moong sprouts, and lentils give natural folate and iron cleanly.</p>
                  <p>&bull; <strong>Snack on walnuts &amp; seeds:</strong> Soaked walnuts, pumpkin seeds, and flaxseeds provide omega fats and zinc for egg and sperm quality.</p>
                  <p>&bull; <strong>Choose whole grains over sugar:</strong> Swap sweet bakery biscuits and soft drinks for bajra, ragi, dal, and fresh seasonal fruit.</p>
                  <p>&bull; <strong>Check vitamin D &amp; B12:</strong> Ask your doctor about quick blood checks before trying so hidden shortages are topped up early.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/fertility-support/fertility-support-folate-antioxidant-meals.jpg"
                      alt="Sunlit flat-lay of cooked spinach greens, pomegranate, soaked walnuts and almonds, pumpkin seeds, sprouted lentils, and herbal tea"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Greens, soaked nuts, pumpkin seeds, lentils, and fresh fruit supply steady folate, zinc, and antioxidants.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Habit 2: Calm Sleep, Tracking & Stress Relief */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  DAILY HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Calm Ovulation Tracking, Restful Sleep, and Gentle Yoga
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Turning bedroom schedules into stressful homework drains joy fast. Gentle routines keep both mind and hormones much calmer.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/fertility-support/fertility-support-calm-yoga-sleep-wellness.jpg"
                      alt="Peaceful sunlit home corner with cycle diary, folded sage organic cotton yoga mat, water carafe, and sheer curtains"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Unwinding gently, noting cycle cues without obsession, and sleeping soundly protect natural hormone rhythm.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Learn simple fertile signs:</strong> Intimacy every 2 to 3 days across mid-cycle covers ovulation smoothly without clock stress.</p>
                  <p>&bull; <strong>Protect 7.5 hours of sleep:</strong> Deep sleep keeps melatonin and reproductive signals aligned smoothly overnight.</p>
                  <p>&bull; <strong>Move gently together:</strong> Morning walks, mild stretching, or breathing yoga lift circulation and lower tension.</p>
                  <p>&bull; <strong>Avoid excess scrotal heat:</strong> Keep laptops on desks rather than directly on the lap and choose breathable cotton wear.</p>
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
                How Online Fertility Support Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Speaking together with a verified doctor from your home gives you privacy, patience, and honest guidance.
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
                  Message our team with your query and pick a time slot when both partners can join calmly.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Review Reports Together</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Discuss ultrasound scans, hormone labs, semen reports, and daily habits in complete privacy.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Monthly Follow-Up</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Get your digital prescription, nutrition checklist, and steady 4-week progress check-ins.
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
              conditionLabel="fertility support treatment in homeopathy"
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
                Frequently Asked Questions About Fertility Support
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Honest answers to common couple questions about fertility support treatment in homeopathy, reports, IVF support, and habits:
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
                Explore Connected Hormone, Cycle &amp; Wellness Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Healthy conception builds on balanced cycles, thyroid health, blood sugar, and calm rest. Read these connected VitaHomeo guides:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/pcos-pcod-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Ovulation</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  PCOS / PCOD Treatment in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how insulin balance and steady cycles encourage healthy egg release naturally.
                </p>
              </Link>

              <Link
                href="/menstrual-disorders-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Cycle Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Menstrual Disorders Treatment
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand cycle timing, period cramps, iron stores, and healthy endometrial flow.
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
                  Check why keeping thyroid TSH levels optimal is vital when planning pregnancy.
                </p>
              </Link>

              <Link
                href="/diabetes-support"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Metabolism</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Diabetes Care &amp; Blood Sugar Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  See how steady glucose protects both egg quality and male reproductive vitality.
                </p>
              </Link>

              <Link
                href="/treatments/stress-burnout"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Calm Mind</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Stress &amp; Burnout Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Simple ways to ease conception worry and keep daily sleep deep and steady.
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
                  Browse women&apos;s health, skin, metabolic, mental wellness, and child health pages.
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
                    href="https://www.who.int/news-room/fact-sheets/detail/infertility"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    World Health Organization (WHO): Infertility Key Facts &amp; Global Guidance
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/infertility/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Infertility Causes, Tests &amp; Treatment Overview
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
                Take a Calm Step Towards Informed Reproductive Health
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Supporting fertility starts with understanding both partners&apos; health reports, nourishing daily habits, and honest doctor guidance.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore fertility support treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general health education and does not replace an in-person fertility clinic review. Do not stop prescribed thyroid, folate, or fertility drugs suddenly, and seek urgent clinic care for acute pelvic pain or bleeding.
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

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { doctors, Doctor } from "@/data/doctorsData";
import { 
  Check, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  Stethoscope, 
  CheckCircle2, 
  AlertTriangle,
  ChevronDown,
  Activity,
  Heart,
  Droplet,
  FileText,
  UserCheck,
  Calendar,
  ExternalLink,
  BookOpen,
  Info,
  Sparkles,
  AlertOctagon,
  HeartPulse,
  Scale,
  Apple,
  Gauge,
  HelpCircle,
  Eye
} from "lucide-react";

export function HypertensionPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I would like to book an online doctor consultation regarding high blood pressure (hypertension) management and supportive homeopathic care. Could you please share the available specialist slots?"
  )}`;

  // Comprehensive Clinical FAQs from User Request & Clinical Guidelines
  const faqs = [
    {
      q: "What is hypertension?",
      a: "Hypertension is the clinical term for persistently elevated high blood pressure. Your heart pumps oxygenated blood through a vast network of arterial vessels to nourish every organ in your body. Blood pressure is the physical hydrodynamic force that flowing blood exerts outward against the elastic walls of these arterial vessels. When this intravascular pressure stays consistently above normal thresholds (systolic pressure of 140 mmHg or higher, and/or diastolic pressure of 90 mmHg or higher on repeated clinic visits), it is diagnosed as hypertension. Over time, sustained high pressure damages arterial walls, accelerates atherosclerosis, and significantly increases the workload on your heart, brain, and kidneys."
    },
    {
      q: "What are the common symptoms of high blood pressure?",
      a: "High blood pressure is widely known in clinical medicine as a 'silent condition' because the vast majority of individuals experience zero perceptible symptoms during early and moderate stages. Many live with elevated blood pressure for years without realizing it until standard routine screening or secondary organ complications arise. When blood pressure becomes acutely or severely elevated, patients may report dull morning occipital headaches (at the back of the head), lightheadedness or dizziness, blurred or double vision, unprovoked epistaxis (nosebleeds), shortness of breath during routine exertion, and heart palpitations. You should never wait for symptoms to appear before checking your blood pressure."
    },
    {
      q: "What causes high blood pressure?",
      a: "Hypertension develops through an interplay of non-modifiable genetic factors and modifiable environmental triggers. Primary (essential) hypertension, which represents 90% to 95% of adult cases, stems from gradual vascular stiffening, age-related arterial remodeling, autonomic nervous system hyperactivity, insulin resistance, and polygenic inheritance. Secondary hypertension (5% to 10% of cases) has an identifiable underlying medical etiology such as renal artery stenosis, chronic kidney disease, endocrine conditions (like primary hyperaldosteronism, Cushing's syndrome, or pheochromocytoma), obstructive sleep apnea, and medications like chronic NSAIDs or oral contraceptives. Lifestyle drivers including excessive dietary sodium, low potassium intake, sedentary habits, obesity, tobacco use, and chronic psychological stress play a pivotal role in accelerating blood pressure elevation."
    },
    {
      q: "Can high blood pressure be managed?",
      a: "Yes, high blood pressure can be successfully managed and controlled in the majority of individuals. Effective hypertension control relies on a multidisciplinary, evidence-based approach combining lifestyle modifications—such as the DASH (Dietary Approaches to Stop Hypertension) diet, sodium restriction, structured aerobic physical activity, weight normalization, and stress reduction—with prescribed allopathic antihypertensive medications (such as ACE inhibitors, ARBs, calcium channel blockers, or thiazide diuretics) when indicated. Complementary constitutional homeopathic consultations can provide supportive care for stress modulation and overall constitutional vitality, provided they are coordinated alongside conventional medical care."
    },
    {
      q: "Can homeopathy cure high blood pressure?",
      a: "No. There is currently no reliable scientific or clinical trial evidence demonstrating that homeopathy can cure chronic hypertension or independently lower arterial blood pressure to safe physiological targets. High blood pressure is a chronic vascular hemodynamic disorder. Homeopathy must never be used as a replacement for proven antihypertensive medications, regular blood pressure monitoring, or standard medical cardiology care. In reputable clinical practice, qualified homeopathic practitioners work supportively to address constitutional stressors, sleep quality, and lifestyle well-being, while emphasizing complete adherence to conventional blood pressure prescriptions."
    },
    {
      q: "Can I stop my BP medicines if I feel better?",
      a: "Absolutely not. You must never stop, taper, or skip your prescribed blood pressure medications simply because you feel healthy or energetic. High blood pressure rarely causes symptoms; feeling fine does not mean your blood pressure has normalized without medication. In fact, feeling well is often proof that your prescribed antihypertensives are working effectively to protect your arterial walls. Abruptly discontinuing blood pressure medicines can trigger dangerous 'rebound hypertension'—a rapid, severe blood pressure spike that dramatically elevates the immediate risk of stroke, myocardial infarction, or acute aortic dissection. Any medication adjustments must be evaluated and authorized solely by your primary treating physician."
    },
    {
      q: "How often should I check my blood pressure?",
      a: "The recommended frequency depends on your blood pressure category, overall cardiovascular risk, and whether your doctor has recently started or changed medications. For individuals diagnosed with hypertension or initiating treatment, doctors typically recommend checking twice daily—once in the morning before eating or taking medications, and once in the evening—for 7 consecutive days, recording the numbers in a BP diary. For individuals with stable, well-controlled blood pressure, checking 1 to 2 times per week at home, coupled with regular quarterly or bi-annual clinic reviews, is generally sufficient. If your blood pressure has always been normal (<120/<80 mmHg), an annual screening by a healthcare professional is standard."
    },
    {
      q: "Is high blood pressure dangerous?",
      a: "Yes. Uncontrolled, chronic high blood pressure is one of the leading global causes of preventable premature mortality, cardiovascular disease, and disability. Because arteries throughout the entire human body are subjected to excessive hydrodynamic stress, sustained hypertension leads to mechanical micro-tears in endothelial linings, accelerated plaque buildup (atherosclerosis), and target organ damage. Key life-threatening complications include ischemic stroke, intracranial hemorrhage, coronary artery disease, heart attacks, left ventricular hypertrophy leading to congestive heart failure, chronic kidney disease requiring dialysis, and hypertensive retinopathy causing permanent visual impairment."
    },
    {
      q: "Can stress increase blood pressure?",
      a: "Yes. Acute psychological or physical stress triggers your sympathetic nervous system ('fight-or-flight' response), prompting your adrenal glands to surge hormones like adrenaline and cortisol into the bloodstream. These hormones cause your heart to beat faster and your peripheral blood vessels to constrict, resulting in temporary, sharp spikes in blood pressure. While acute stress spikes usually subside once the stressor passes, chronic unmanaged stress contributes to persistent endothelial inflammation, arterial stiffness, disrupted sleep architecture, and adverse lifestyle behaviors—such as poor dietary choices, excess salt consumption, smoking, or alcohol intake—that directly elevate long-term baseline blood pressure."
    },
    {
      q: "Which foods should I limit if I have high blood pressure?",
      a: "To protect your blood vessels and support healthy blood pressure, clinical guidelines recommend strictly limiting sodium intake to less than 2,000 mg per day (approximately 1 level teaspoon of salt). Major dietary triggers to reduce include ultra-processed foods, packaged snacks, commercial bakery goods, canned soups, processed meats (sausages, bacon, salami), pickles, commercial sauces (soy sauce, ketchup), and salted cheeses. You should also limit deep-fried foods high in trans fats, refined carbohydrates, and sugary beverages. Additionally, restrict alcoholic drinks and avoid excessive caffeine consumption, as both can provoke acute blood pressure elevations and interfere with restorative sleep."
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/hypertension#webpage",
        "url": "https://www.vitahomeo.com/treatments/hypertension",
        "name": "High Blood Pressure (Hypertension): Symptoms, Causes and Management",
        "description": "Comprehensive clinical guide to hypertension symptoms, diagnostic criteria, WHO blood pressure stages, home monitoring protocol, DASH diet, and verified online doctor consultations at VitaHomeo.",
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
            "name": "Hypertension",
            "alternateName": ["High Blood Pressure", "Arterial Hypertension"],
            "code": {
              "@type": "MedicalCode",
              "code": "I10",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Supportive Consultation"
              },
              {
                "@type": "LifestyleModification",
                "name": "DASH Diet & Sodium Reduction"
              }
            ]
          }
        ],
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Rachamsetty Tejaswi",
          "medicalSpecialty": "Homeopathic Medicine & Clinical Nutrition",
          "alumniOf": "NTR University of Health Sciences",
          "hasCredential": [
            {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "degree",
              "name": "BHMS, MD (Homoeopathy), MSc (Clinical Nutrition)"
            }
          ],
          "identifier": "Andhra Board for Homoeopathy Reg. No. 8809/H/2019"
        },
        "dateModified": "2026-11-30",
        "lastReviewed": "2026-11-30"
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/treatments/hypertension#faq",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://www.vitahomeo.com/treatments/hypertension#breadcrumbs",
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
            "name": "Hypertension Care",
            "item": "https://www.vitahomeo.com/treatments/hypertension"
          }
        ]
      }
    ]
  };

  return (
    <div className="min-h-screen flex flex-col bg-bg-custom relative transition-colors duration-300">
      {/* Schema Injection */}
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
            <span className="text-ink dark:text-white font-bold">Hypertension (High Blood Pressure)</span>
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
                  Cardiovascular Health &amp; Chronic Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Evidence-Based Clinical Overview
                </span>
              </div>

              {/* Exact H1 for SEO */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                High Blood Pressure (Hypertension): Symptoms, Causes and Management
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                High Blood Pressure: Understand It, Manage It and Take Care of Your Health
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                High blood pressure, also called hypertension, is a common health condition. It happens when the pressure of blood against the walls of your blood vessels stays persistently too high. Because hypertension frequently develops without noticeable early symptoms, regular blood pressure checks are essential to knowing your BP levels.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Learn about hypertension, its causes, warning signs, and ways to manage it through proper medical care, DASH nutrition, and healthy daily habits. You can also explore online consultations with verified homeopathic doctors through VitaHomeo.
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
                Online Consultations | Verified Doctor Profiles | Digital Prescriptions | Zero Hidden Fees
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/hypertension/doctor-checking-patient-blood-pressure-digital-bp-monitor.jpg"
                  alt="Doctor checking an adult patient's blood pressure with a modern digital BP monitor in a bright consultation clinic"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Clinical Setting: A verified physician checking an adult patient&apos;s blood pressure with a digital BP monitor.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS HYPERTENSION? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Vascular Hemodynamics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Hypertension? Understanding High Blood Pressure
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Hypertension is another name for high blood pressure. Your heart pumps blood through blood vessels to different parts of your body. Blood pressure is the force of blood pushing outward against the walls of these blood vessels.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              When this pressure stays too high over time, it is called hypertension. High blood pressure can affect your heart, brain, kidneys and other vital organs if it is not managed properly.
            </p>

            <div className="space-y-4 pt-2">
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                Why is it important to know your blood pressure?
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                    <Activity className="w-5 h-5 text-brand" />
                    It helps you understand your heart health
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                    Your blood pressure readings provide an immediate, accurate window into how easily blood is flowing through your arteries and the workload placed on your heart muscle.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                    <ShieldCheck className="w-5 h-5 text-brand" />
                    It can help identify health risks early
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                    Because high blood pressure often produces zero physical symptoms in its early stages, regular screenings identify subtle elevations before organ damage develops.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                    <FileText className="w-5 h-5 text-brand" />
                    It helps your doctor plan the right care
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                    Accurate blood pressure trends enable your treating physician to recommend the right combination of dietary adjustments, exercise, and medical prescriptions.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                    <CheckCircle2 className="w-5 h-5 text-brand" />
                    Regular checks help track your progress
                  </div>
                  <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                    Keeping a regular log of your numbers confirms whether lifestyle interventions and prescribed therapies are keeping your vascular system in safe ranges.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: UNDERSTANDING BP READINGS ================= */}
        <section id="bp-reading-guide" className="max-w-6xl mx-auto px-6 scroll-mt-20">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Diagnostic Values</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Understanding Blood Pressure Readings: The Reading Guide
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              A blood pressure reading has two numbers, written in millimeters of mercury (mmHg), such as <strong className="text-ink dark:text-white font-bold">120/80 mmHg</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  TOP NUMBER
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Systolic Blood Pressure
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  This shows the pressure in your blood vessels when your heart beats and pumps blood into the body. It reflects the maximum force exerted against your arterial walls during cardiac contraction.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  BOTTOM NUMBER
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Diastolic Blood Pressure
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  This shows the pressure in your blood vessels when your heart rests between beats to refill with blood. It reflects peripheral vascular resistance when your cardiovascular system is relaxed.
                </p>
              </div>
            </div>

            {/* Responsive Clinical Blood Pressure Staging Table */}
            <div className="rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-[#F8FAF7] dark:bg-[#141e14] overflow-hidden">
              <div className="p-5 sm:p-6 bg-white dark:bg-[#101c0f] border-b border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold text-brand uppercase tracking-wider">Clinical Action Matrix</span>
                  <h3 className="text-xl font-bold text-ink dark:text-white font-display mt-1">
                    Blood Pressure Categories &amp; Clinical Action Guide
                  </h3>
                </div>
                <span className="text-xs text-muted-text dark:text-[#7f997c] font-medium">
                  WHO &amp; AHA/ACC Practice Guidelines
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm sm:text-base">
                  <thead>
                    <tr className="border-b border-line-custom dark:border-[#1d2a1a] bg-bg-soft/50 dark:bg-black/20 text-xs font-bold text-muted-text dark:text-[#8ba389] uppercase tracking-wider">
                      <th className="py-4 px-4 sm:px-6">BP Category</th>
                      <th className="py-4 px-4 sm:px-6">Systolic (Top #)</th>
                      <th className="py-4 px-4 sm:px-6">Diastolic (Bottom #)</th>
                      <th className="py-4 px-4 sm:px-6">Recommended Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line-custom/60 dark:divide-[#1d2a1a]">
                    <tr className="hover:bg-white dark:hover:bg-[#101c0f] transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          <Check className="w-3 h-3 text-emerald-600" />
                          Normal
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-brand-dark dark:text-brand">
                        Less than 120 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-brand-dark dark:text-brand">
                        and Less than 80 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be] text-xs sm:text-sm">
                        Maintain healthy dietary habits, regular physical activity, and annual routine check-ups.
                      </td>
                    </tr>

                    <tr className="hover:bg-white dark:hover:bg-[#101c0f] transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                          Elevated
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-amber-700 dark:text-amber-400">
                        120 – 129 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-body-text dark:text-[#c4d4be]">
                        and Less than 80 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be] text-xs sm:text-sm">
                        Adopt the DASH diet, curb salt intake, increase aerobic exercise, and re-check in 3 to 6 months.
                      </td>
                    </tr>

                    <tr className="hover:bg-white dark:hover:bg-[#101c0f] transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border border-orange-200 dark:border-orange-800">
                          Stage 1 Hypertension
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-orange-700 dark:text-orange-400">
                        130 – 139 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-semibold text-orange-700 dark:text-orange-400">
                        or 80 – 89 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be] text-xs sm:text-sm">
                        Clinical doctor consultation, comprehensive lifestyle intervention, and medication if risk is high.
                      </td>
                    </tr>

                    <tr className="hover:bg-white dark:hover:bg-[#101c0f] transition-colors">
                      <td className="py-4 px-4 sm:px-6 font-bold text-ink dark:text-white">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border border-red-200 dark:border-red-800">
                          Stage 2 Hypertension
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-bold text-red-700 dark:text-red-400">
                        140 mmHg or Higher
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-bold text-red-700 dark:text-red-400">
                        or 90 mmHg or Higher
                      </td>
                      <td className="py-4 px-4 sm:px-6 text-body-text dark:text-[#c4d4be] text-xs sm:text-sm">
                        Requires prescribed antihypertensive medication alongside strict daily monitoring and follow-ups.
                      </td>
                    </tr>

                    <tr className="bg-red-50/70 dark:bg-red-950/20 border-t-2 border-red-300 dark:border-red-800">
                      <td className="py-4 px-4 sm:px-6 font-bold text-red-950 dark:text-red-100">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black bg-red-600 text-white animate-pulse">
                          <AlertOctagon className="w-3.5 h-3.5" />
                          Hypertensive Crisis
                        </span>
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-black text-red-600 dark:text-red-400">
                        Higher than 180 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-black text-red-600 dark:text-red-400">
                        and/or Higher than 120 mmHg
                      </td>
                      <td className="py-4 px-4 sm:px-6 font-bold text-red-900 dark:text-red-200 text-xs sm:text-sm">
                        EMERGENCY: Re-test after 5 min rest. If still elevated, seek immediate emergency hospital care (112).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-white dark:bg-[#101c0f] border-t border-line-custom dark:border-[#1d2a1a] text-xs text-muted-text dark:text-[#7f997c] text-center">
                According to the World Health Organization, hypertension in adults is diagnosed when readings on two different days show systolic pressure of 140 mmHg or higher and/or diastolic pressure of 90 mmHg or higher. Do not diagnose yourself using a single reading.
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 4: TYPES OF HYPERTENSION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Classification</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Types of Hypertension
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                High blood pressure can be divided into different types:
              </p>
            </div>

            <div className="space-y-6">
              {/* Primary */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-sm">
                    1
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                    Primary Hypertension
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  This is also called essential hypertension. It develops gradually over time and does not have one clear, single cause. Age, family history, diet, lifestyle, and arterial stiffness all play a role. It accounts for about 90% to 95% of adult high blood pressure cases.
                </p>
              </div>

              {/* Secondary */}
              <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold flex items-center justify-center text-sm">
                    2
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                    Secondary Hypertension
                  </h3>
                </div>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  This type is caused directly by another underlying health condition or certain medicines. Kidney problems, hormonal conditions (such as hyperaldosteronism, Cushing&apos;s syndrome, or <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark">thyroid imbalances</Link>), obstructive <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep apnea</Link>, and certain drugs can lead to secondary hypertension. Finding and treating the underlying cause is important for proper care.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: COMMON SYMPTOMS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Warning Signals</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Symptoms of High Blood Pressure
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              High blood pressure is often called a silent condition because many people do not experience clear symptoms. Some people may have symptoms when their blood pressure becomes very high.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Severe headache", desc: "Throbbing discomfort, particularly prominent in the morning." },
                { title: "Blurred vision", desc: "Visual disturbances or haziness from retinal strain." },
                { title: "Chest pain", desc: "Tightness or pressure in the chest area under stress." },
                { title: "Dizziness", desc: "Lightheadedness or instability during daily tasks." },
                { title: "Difficulty breathing", desc: "Shortness of breath during exertion or at rest." },
                { title: "Nausea or vomiting", desc: "Sudden nausea accompanied by severe pressure spikes." },
                { title: "Confusion", desc: "Cognitive fog or disorientation during acute BP surges." },
              ].map((item, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] flex items-start gap-3">
                  <div className="p-2 rounded-xl bg-brand/10 text-brand shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-ink dark:text-white text-base">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8] mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Red Alert Emergency Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  When to Seek Emergency Medical Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                <strong>Important:</strong> Do not wait for symptoms to check your blood pressure. Regular monitoring is important even when you feel completely healthy.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                If you have a very high reading, around <strong>180/120 mmHg or higher</strong>, repeat the measurement after a short rest. If it remains very high, seek urgent medical advice. If you also have chest pain, difficulty breathing, severe headache, confusion, or vision changes, seek emergency medical care immediately (call 112).
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: CAUSES AND RISK FACTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Etiology &amp; Risk Profile</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Causes and Risk Factors of Hypertension
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                There can be many reasons behind high blood pressure. Some factors can be changed through lifestyle habits. Others cannot be changed.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: "1. Family History", desc: "Having close family members with high blood pressure can increase your risk." },
                { title: "2. Increasing Age", desc: "The risk of hypertension often increases as people get older due to natural vascular stiffening." },
                { title: "3. High Salt Intake", desc: "Eating too much salt causes fluid retention and increases pressure in blood vessels." },
                { title: "4. Lack of Physical Activity", desc: "A lifestyle with very little physical exercise can increase your cardiovascular risk." },
                { title: "5. Excess Body Weight", desc: "Being overweight forces your heart to work harder to circulate blood throughout the body." },
                { title: "6. Tobacco Use", desc: "Smoking and tobacco use harm blood vessels and increase heart health risks immediately." },
                { title: "7. Alcohol Consumption", desc: "Drinking excessive alcohol can cause sharp and sustained increases in blood pressure." },
                { 
                  title: "8. Other Health Conditions", 
                  desc: (
                    <>
                      Kidney disease, metabolic syndrome, <Link href="/diabetes-support" className="text-brand underline hover:text-brand-dark">diabetes</Link>, and <Link href="/treatments/thyroid-disorders" className="text-brand underline hover:text-brand-dark">hormonal imbalances</Link> can directly elevate cardiovascular strain.
                    </>
                  ) 
                },
              ].map((rf, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-1">
                  <h3 className="font-bold text-ink dark:text-white text-base font-display">{rf.title}</h3>
                  <p className="text-sm text-body-text dark:text-[#aebba8]">{rf.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 7: POSSIBLE COMPLICATIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Health Implications</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Possible Complications of High Blood Pressure
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                High blood pressure should not be ignored. If it remains uncontrolled, it can damage blood vessels and important organs over time:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[
                { name: "Heart Disease", desc: "Coronary artery disease and angina" },
                { name: "Heart Attack", desc: "Acute myocardial infarction" },
                { name: "Stroke", desc: "Ischemic and hemorrhagic stroke risks" },
                { name: "Kidney Disease", desc: "Damage to delicate renal filtering units" },
                { name: "Eye Damage", desc: "Hypertensive retinopathy and vision loss" },
                { name: "Heart Failure", desc: "Strained cardiac muscle over time" },
              ].map((comp, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] text-center space-y-1">
                  <h3 className="font-bold text-ink dark:text-white text-base font-display">{comp.name}</h3>
                  <p className="text-xs text-muted-text dark:text-[#7f997c]">{comp.desc}</p>
                </div>
              ))}
            </div>

            <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal pt-2">
              Regular medical check-ups, early detection, and proper treatment can help reduce these risks significantly.
            </p>
          </div>
        </section>

        {/* ================= SECTION 8: HOW IS HYPERTENSION DIAGNOSED? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Testing</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Is Hypertension Diagnosed?
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                A blood pressure check is the main way to identify high blood pressure. The test is simple and usually takes only a few minutes.
              </p>
            </div>

            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                What Happens During a BP Check?
              </h3>
              <ol className="space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">1</span>
                  <span>You sit comfortably and relax for a few minutes before the test.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">2</span>
                  <span>A cuff is placed around your upper arm at heart level.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">3</span>
                  <span>The BP machine measures your systolic and diastolic blood pressure.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">4</span>
                  <span>Your doctor checks and explains the reading to you.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs shrink-0 mt-0.5">5</span>
                  <span>More readings across separate days may be needed to confirm the diagnosis.</span>
                </li>
              </ol>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display">
                Additional Tests Your Doctor May Suggest
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {["Blood tests", "Urine tests", "Kidney function tests", "Cholesterol tests", "Electrocardiogram (ECG)"].map((test, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] text-center text-xs font-bold text-ink dark:text-white">
                    {test}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 9: MANAGEMENT & PRACTICAL GUIDES ================= */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Care &amp; Protocols</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How to Manage High Blood Pressure: Practical Guides
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Healthy daily habits can play an important role in blood pressure management alongside medical advice:
              </p>
            </div>

            {/* Practical Guide 1: Home Blood Pressure Monitoring */}
            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  PRACTICAL GUIDE 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Home BP Monitoring Guide: How to Measure Accurately
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Checking your blood pressure at home gives valuable real-world records to your doctor. Follow these guidelines:
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Avoid triggers:</strong> Avoid caffeine, smoking, alcohol, and exercise for 30 minutes before taking a reading.</p>
                  <p>&bull; <strong>Sit correctly:</strong> Sit quietly with your back supported, feet flat on the floor, and legs uncrossed for 5 minutes before checking.</p>
                  <p>&bull; <strong>Arm position:</strong> Rest your arm on a table so the cuff is at the same level as your heart.</p>
                  <p>&bull; <strong>Use validated monitors:</strong> Use a digital upper-arm cuff monitor rather than wrist or finger monitors for greater accuracy.</p>
                  <p>&bull; <strong>Log duplicate readings:</strong> Take two readings 1 minute apart and record your results in a notebook or app.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/hypertension/home-blood-pressure-monitoring-guide.jpg"
                      alt="Adult patient measuring blood pressure at home with digital upper arm monitor"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Home BP monitoring: Back supported, feet flat, and arm rested at heart level.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Practical Guide 2: High BP Diet Guide (DASH) */}
            <div className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  PRACTICAL GUIDE 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  High BP Diet Guide: Heart-Healthy Nutrition
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  The DASH diet (Dietary Approaches to Stop Hypertension) focuses on fresh fruits, vegetables, whole grains, and lean proteins while lowering salt:
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/hypertension/dash-diet-plate-hypertension-nutrition.jpg"
                      alt="DASH heart healthy plate showing steamed greens, lentils, paneer, brown rice, avocado, walnuts, and blueberries"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Heart-Healthy Nutrition: Low in sodium, rich in potassium and dietary fiber.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Reduce excess salt:</strong> Limit sodium to less than 2,000 mg/day (about 1 level teaspoon of salt). Avoid pickles, papads, and processed foods.</p>
                  <p>&bull; <strong>Eat potassium-rich foods:</strong> Include spinach, bananas, sweet potatoes, and lentils to help balance sodium levels.</p>
                  <p>&bull; <strong>Choose whole grains:</strong> Oats, brown rice, and whole wheat provide magnesium and fiber that support vascular elasticity and smooth bowel transit (see our <Link href="/treatments/constipation" className="text-brand underline hover:text-brand-dark">digestive care guide</Link>).</p>
                  <p>&bull; <strong>Avoid tobacco and limit alcohol:</strong> Protect your blood vessels from unnecessary toxic stress.</p>
                </div>
              </div>
            </div>

            {/* Practical Guide 3: Daily Habits Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <h4 className="font-bold text-ink dark:text-white text-base font-display">Stay Physically Active</h4>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Walking, cycling, swimming, and other suitable activities support heart health. Choose an activity that suits your fitness level.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <h4 className="font-bold text-ink dark:text-white text-base font-display">Manage Stress</h4>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Try relaxation activities such as breathing exercises, meditation, and yoga. Explore our <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">Stress Management Guide</Link>.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <h4 className="font-bold text-ink dark:text-white text-base font-display">Take Prescribed Medicines</h4>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  If your doctor has prescribed blood pressure medicines, take them as directed. Never stop or change medicines without medical advice.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 10: HOMEOPATHY AND HIGH BLOOD PRESSURE ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Transparency</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Homeopathy and High Blood Pressure: What Should You Know?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Many people search for homeopathy for high blood pressure because they want to understand different healthcare options. However, it is important to know what scientific evidence says.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal font-semibold text-brand-dark dark:text-brand">
              There is currently little reliable evidence that homeopathy is effective for treating any specific health condition. It has not been proven to lower or control high blood pressure.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Homeopathy should not replace prescribed blood pressure medicines, regular BP monitoring or standard medical treatment. If you are considering homeopathic products, discuss them with your healthcare provider. Some products may contain active ingredients and can cause side effects or interact with other medicines.
            </p>

            <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
              <h4 className="font-bold text-ink dark:text-white text-base font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Your Safety Comes First
              </h4>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Continue your prescribed treatment and follow your treating doctor&apos;s advice. Homeopathic consultations provide constitutional evaluation for general wellness, but cannot substitute for conventional cardiovascular care.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 11: HOW VITAHOMEO TELEMEDICINE WORKS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Consultation Process</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How VitaHomeo Can Help You Connect with Doctors
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Finding the right healthcare professional is an important step in taking care of your health. VitaHomeo helps people explore doctor profiles and online homeopathic consultation options:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">
                  01
                </span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Step 1: Explore Doctors</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Browse available doctor profiles and check their qualifications and experience.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">
                  02
                </span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Step 2: Request Consultation</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Choose a doctor and submit your consultation request through the available booking process.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">
                  03
                </span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Step 3: Connect Online</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Attend your consultation through a private audio or video consultation option.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">
                  04
                </span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Step 4: Follow-Up Support</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Request follow-up guidance and share your ongoing health records securely.
                </p>
              </div>
            </div>

            <p className="text-sm text-muted-text dark:text-[#7f997c]">
              Always share your medical history and current medicines with your doctor. Do not delay conventional medical care for high blood pressure.
            </p>
          </div>
        </section>

        {/* ================= SECTION 12: MEET OUR DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Medical Profiles</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Meet Our Doctors
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Choosing a healthcare professional is an important decision. Explore doctor profiles to learn about their verified qualifications, registration details, and clinical experience:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {doctors.map((doc: Doctor) => (
                <div 
                  key={doc.slug}
                  className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs hover:border-brand/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden relative shrink-0 border border-line-custom dark:border-[#1d2a1a]">
                        <Image
                          src={doc.image}
                          alt={`Photograph of ${doc.name}, verified doctor at VitaHomeo`}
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
                      className="w-full inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-button text-xs font-bold text-brand-dark dark:text-white bg-bg-soft dark:bg-black/30 hover:bg-brand/10 transition-colors"
                    >
                      View Doctor Profile
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <a
                      href={`https://wa.me/917765991145?text=${encodeURIComponent(
                        `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for high blood pressure / hypertension care.`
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

        {/* ================= SECTION 13: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Hypertension
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here are answers to frequent questions regarding high blood pressure, symptoms, causes, management, and homeopathic consultations:
              </p>
            </div>

            {/* Accordion with Large, High-Legibility Typography */}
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
                  <div className="mt-4 pt-4 border-t border-line-custom/60 dark:border-[#1d2a1a] text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SECTION 14: RELATED HEALTH TOPICS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Related Health Guides</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Related Health Resources: Learn More About Cardiovascular &amp; General Health
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Explore our related clinical articles and educational guides covering metabolic and chronic health topics:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  Explore the biological links between insulin resistance, glucose control, and vascular health.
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
                  Stress &amp; Burnout Management
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Constitutional care for calming sympathetic nervous hyperactivity and arterial strain.
                </p>
              </Link>

              <Link
                href="/treatments/sleep-disorders"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Restorative Sleep</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Sleep Disorders &amp; Insomnia
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how nocturnal restorative sleep promotes healthy nocturnal dipping of blood pressure.
                </p>
              </Link>

              <Link
                href="/treatments/thyroid-disorders"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Endocrinology</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Thyroid Disorders
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand how thyroid imbalances can act as secondary causes of vascular blood pressure changes.
                </p>
              </Link>

              <Link
                href="/treatments/constipation"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Digestive Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Constipation &amp; Digestive Health
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Avoid the Valsalva maneuver: why severe straining during bowel movements spikes arterial and cranial pressure.
                </p>
              </Link>

              <Link
                href="/treatments/pcos-pcod"
                className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Women&apos;s Health</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  PCOS &amp; PCOD Management
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Individualized hormonal care and metabolic lifestyle guidance for polycystic ovarian conditions.
                </p>
              </Link>
            </div>

            {/* Quick Cross-Navigation Grid for Related Clinical Areas */}
            <div className="pt-6 border-t border-line-custom/60 dark:border-[#1d2a1a] space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-wider block text-center sm:text-left">
                Explore Connected Clinical Focus Areas
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                  { name: "Diabetes Care", href: "/diabetes-support", desc: "Metabolic Support" },
                  { name: "PCOS / PCOD", href: "/treatments/pcos-pcod", desc: "Hormonal Balance" },
                  { name: "Thyroid Disorders", href: "/treatments/thyroid-disorders", desc: "Endocrine Care" },
                  { name: "Stress & Burnout", href: "/treatments/stress-burnout", desc: "Nervous Wellness" },
                  { name: "Sleep Support", href: "/treatments/sleep-disorders", desc: "Circadian Health" },
                  { name: "All 36+ Areas", href: "/treatment", desc: "Treatments Index" },
                ].map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="p-3.5 rounded-xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] hover:border-brand/40 hover:bg-brand/5 transition-all text-center group block"
                  >
                    <span className="text-xs font-bold text-ink dark:text-white group-hover:text-brand transition-colors block">
                      {item.name}
                    </span>
                    <span className="text-[10px] text-muted-text dark:text-[#71806c] block mt-0.5">
                      {item.desc}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Authoritative Medical References & Sources for E-E-A-T */}
            <div className="pt-6 border-t border-line-custom/60 dark:border-[#1d2a1a] space-y-2 text-xs text-muted-text dark:text-[#7f997c]">
              <span className="font-bold uppercase tracking-wider text-ink dark:text-white block">
                Evidence-Based Clinical References &amp; Authoritative Sources
              </span>
              <ul className="space-y-1 list-disc list-inside">
                <li>
                  <a href="https://www.who.int/news-room/fact-sheets/detail/hypertension" target="_blank" rel="noopener noreferrer" className="hover:text-brand underline decoration-brand/30">
                    World Health Organization (WHO): Hypertension Global Fact Sheet &amp; Clinical Management
                  </a>
                </li>
                <li>
                  <a href="https://www.heart.org/en/health-topics/high-blood-pressure" target="_blank" rel="noopener noreferrer" className="hover:text-brand underline decoration-brand/30">
                    American Heart Association (AHA/ACC): Understanding Blood Pressure Readings &amp; Staging
                  </a>
                </li>
                <li>
                  <a href="https://www.nhlbi.nih.gov/education/dash-eating-plan" target="_blank" rel="noopener noreferrer" className="hover:text-brand underline decoration-brand/30">
                    National Heart, Lung, and Blood Institute (NHLBI): DASH Eating Plan for Blood Pressure Control
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ================= SECTION 15: FINAL CALL TO ACTION (MATCHING DIABETES PAGE) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="rounded-[32px] p-10 sm:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark dark:from-[#101710] dark:to-[#0a120a] text-center text-white shadow-floating-premium">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="max-w-3xl mx-auto space-y-6 relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display leading-tight">
                Take a Step Towards Better Blood Pressure &amp; Cardiovascular Health
              </h2>
              
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Understanding your blood pressure is an important part of caring for your health. Stay informed, monitor your BP regularly, and follow the medical advice given by your healthcare professional.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you wish to explore individualized constitutional homeopathic supportive care, VitaHomeo is here to connect you with verified, registered practitioners online.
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

        {/* ================= MEDICAL DISCLAIMER & REVIEWER FOOTNOTE ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-amber-500/10 dark:bg-amber-950/20 border border-amber-500/30 dark:border-amber-900/60 text-xs sm:text-sm text-body-text dark:text-[#c4d4be] space-y-3">
            <div className="flex items-center gap-2 font-bold text-ink dark:text-white">
              <ShieldCheck className="w-4 h-4 text-brand" />
              Medical Disclaimer &amp; Patient Safety Notice
            </div>
            <p className="leading-relaxed">
              This educational resource is for general health education only. It does not provide a diagnosis or replace professional medical advice. Homeopathy has not been proven to treat or control hypertension. Do not stop, delay or replace prescribed blood pressure medicines with homeopathic products. Always consult a qualified healthcare professional for diagnosis and treatment.
            </p>
            <div className="pt-2 border-t border-amber-500/20 dark:border-amber-900/40 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
              <span>Reviewed by: Dr. Rachamsetty Tejaswi, MD Homoeopathy, MSc Clinical Nutrition (Reg. No. 8809/H/2019)</span>
              <span>VitaHomeo Clinical Editorial Board &bull; Published November 2026</span>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

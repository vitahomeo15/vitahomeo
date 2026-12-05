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
  Sparkles
} from "lucide-react";

export function DiabetesSupportPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I would like to book a consultation regarding diabetes care and supportive homeopathic treatment for diabetes. Could you please share the available specialist slots?"
  )}`;

  // Comprehensive Clinical FAQs with rich, detailed explanations
  const faqs = [
    {
      q: "What is diabetes mellitus and how does it develop?",
      a: "Diabetes mellitus is a chronic metabolic condition where your blood sugar (glucose) levels remain persistently elevated. In a healthy body, the pancreas secretes insulin, a vital hormone that acts like a key allowing circulating glucose to move from the bloodstream into your cells for energy. Diabetes develops either because your pancreas produces inadequate insulin (as in autoimmune Type 1 diabetes) or because your body's cells develop resistance to insulin's signals (as in Type 2 diabetes). Over time, unmanaged high blood sugar can damage small blood vessels and nerves across the eyes, kidneys, heart, and extremities."
    },
    {
      q: "What are the most common early warning signs of diabetes?",
      a: "The hallmark early symptoms of diabetes include frequent urination (polyuria), excessive thirst (polydipsia), increased hunger even after eating (polyphagia), unexplained weight loss, persistent physical fatigue, blurred vision, slow healing of minor skin cuts, and recurring fungal or bacterial infections. These signs appear because when blood sugar rises beyond the kidney's threshold, excess glucose spills into your urine, pulling vital fluids and nutrients out of the body."
    },
    {
      q: "What are the main types of diabetes?",
      a: "The three primary forms are Type 1 diabetes, Type 2 diabetes, and gestational diabetes. Type 1 diabetes is an autoimmune condition where the immune system destroys insulin-producing beta cells in the pancreas, requiring daily insulin therapy. Type 2 diabetes accounts for approximately 90% of all cases and stems from insulin resistance combined with gradual beta-cell decline, strongly linked to lifestyle, genetic susceptibility, and weight. Gestational diabetes occurs during pregnancy due to placental hormones and requires close monitoring to protect both mother and baby."
    },
    {
      q: "Can diabetes be permanently cured?",
      a: "No. There is currently no permanent or universal cure for diabetes in any medical system. However, individuals with Type 2 diabetes can often achieve clinical remission through early diagnosis, significant weight management, regular exercise, healthy nutrition, and appropriate medical support. Remission means maintaining target blood glucose levels without glucose-lowering drugs, but long-term vigilance and lifestyle discipline remain essential."
    },
    {
      q: "Can homeopathy cure diabetes or replace insulin?",
      a: "No, homeopathy cannot cure diabetes, nor does it replace insulin or prescribed allopathic medicines. There is no reliable scientific evidence that homeopathic remedies can independently eliminate diabetes or restore lost pancreatic beta cells. In legitimate clinical practice, homeopathic treatment for diabetes functions strictly as supportive constitutional care to help manage general vitality, stress, digestive balance, and secondary discomforts alongside your primary conventional diabetes treatment."
    },
    {
      q: "Can I stop or reduce my diabetes medicines after starting homeopathic treatment?",
      a: "Never stop, pause, or reduce your prescribed diabetes medicines or insulin when starting homeopathy. Stopping conventional antidiabetic medication without medical supervision can trigger dangerous spikes in blood glucose, diabetic ketoacidosis, hyperosmolar states, and long-term organ damage. Any dosage adjustment of your conventional medicines must be decided solely by your treating allopathic diabetologist based on laboratory HbA1c and glucose reports."
    },
    {
      q: "Which medical tests are essential to diagnose and monitor diabetes?",
      a: "Doctors diagnose and monitor diabetes using standard laboratory blood tests: the Fasting Plasma Glucose (FPG) test (normal under 100 mg/dL; diabetes 126 mg/dL or higher), the Oral Glucose Tolerance Test (OGTT 75g; diabetes 200 mg/dL or higher after 2 hours), and the Glycated Hemoglobin (HbA1c) test, which measures your average blood sugar control over the past 2 to 3 months (normal below 5.7%; diabetes 6.5% or higher). Routine monitoring also includes post-prandial blood sugar tests, kidney function panels (serum creatinine and urine microalbumin), lipid profiles, and annual dilated eye examinations."
    },
    {
      q: "How do lifestyle and dietary modifications support Type 2 diabetes management?",
      a: "Dietary adjustments and physical exercise form the core foundation of Type 2 diabetes care. Consuming high-fiber whole foods, lentils, non-starchy vegetables, and low-glycemic index grains slows down carbohydrate absorption and prevents sharp glucose spikes. Regular physical exercise, such as 30 minutes of brisk walking or moderate resistance training, stimulates muscle cells to absorb glucose directly from the bloodstream, independently improving insulin sensitivity and cardiovascular health."
    },
    {
      q: "How does an online consultation for diabetes supportive care work at VitaHomeo?",
      a: "At VitaHomeo, you can connect with state-council registered homeopathic practitioners from home via secure video or audio consultations. You select a verified doctor, share your medical history, current blood test reports (such as fasting glucose and HbA1c), and discuss your constitutional symptoms in detail. Following the 20 to 30 minute consultation, your practitioner provides an authorized digital prescription and lifestyle recommendations, designed to safely complement your ongoing primary diabetes care."
    },
    {
      q: "Can I take homeopathic remedies while taking allopathic diabetes medicines?",
      a: "Yes, constitutional homeopathic remedies can be safely used alongside your prescribed allopathic diabetes medications, provided both your medical doctor and your homeopathic practitioner are fully informed. It is recommended to maintain a time gap of 15 to 30 minutes between taking your conventional medicine and your homeopathic remedy to ensure proper absorption. Always keep your doctor informed about every supplement or treatment you use."
    }
  ];

  // Enhanced SEO JSON-LD schema
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/treatments/diabetes-support/#webpage",
        "url": "https://www.vitahomeo.com/treatments/diabetes-support",
        "name": "Diabetes Care and Management | Symptoms, Causes and Support",
        "description": "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
        "keywords": "Diabetes Treatement in Homeopathy, Diabetes symptoms, types of diabetes, homeopathy and diabetes, diabetes consultation, diabetes care, homeopathic treatment for diabetes",
        "reviewedBy": {
          "@type": "Physician",
          "name": "Dr. Rachamsetty Tejaswi",
          "medicalSpecialty": "Homeopathic Medicine & Clinical Nutrition",
          "jobTitle": "Consultant Homeopathic Physician"
        },
        "about": {
          "@type": "MedicalCondition",
          "name": "Diabetes Mellitus",
          "alternateName": ["Diabetes", "Type 2 Diabetes", "Type 1 Diabetes", "Hyperglycemia"],
          "signOrSymptom": [
            "Frequent urination",
            "Feeling very thirsty",
            "Feeling hungry more often",
            "Unexplained weight loss",
            "Feeling tired or weak",
            "Blurred vision",
            "Slow healing of wounds",
            "Frequent infections"
          ],
          "possibleTreatment": [
            {
              "@type": "MedicalTherapy",
              "name": "Supportive Constitutional Homeopathy",
              "description": "Integrative constitutional homeopathic care complementing primary diabetes management."
            }
          ]
        }
      },
      {
        "@type": "BreadcrumbList",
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
            "name": "Diabetes Care & Support",
            "item": "https://www.vitahomeo.com/treatments/diabetes-support"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://www.vitahomeo.com/treatments/diabetes-support/#faq",
        "mainEntity": faqs.map((faq) => ({
          "@type": "Question",
          "name": faq.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.a
          }
        }))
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
            <span className="text-ink dark:text-white font-bold">Diabetes Care &amp; Support</span>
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
                  Comprehensive Clinical Guide
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Medically Vetted Care
                </span>
              </div>

              {/* Exact H1 for SEO */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Diabetes Care and Management | Symptoms, Causes and Support
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Understand Your Health Better: Diabetes Care &amp; Homeopathic Treatment Insights
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Diabetes is a long-term chronic metabolic condition that demands regular care, thorough understanding, and disciplined daily attention. When blood sugar levels stay elevated over extended periods, it impacts every vital organ in your body. Understanding your condition is the first crucial step towards making proactive and informed health choices for lifelong wellness.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Explore in-depth medical explanations regarding diabetes symptoms, classification types, diagnostic criteria, and evidence-informed daily management. Learn how <strong>homeopathic treatment for diabetes</strong> serves as gentle constitutional supportive care, and connect with verified homeopathic doctors online through VitaHomeo.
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

            {/* Right Image: Hero photo */}
            <div className="lg:col-span-5 flex justify-center w-full">
              <figure className="w-full max-w-[560px] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative group">
                <Image
                  src="/treatments/diabetes/online-diabetes-doctor-consultation.jpg"
                  alt="Online video consultation with a qualified doctor for diabetes management and supportive homeopathic care at VitaHomeo"
                  width={1024}
                  height={576}
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                  priority={true}
                />
                <figcaption className="bg-white/95 dark:bg-[#101c0f]/95 backdrop-blur-md px-4 py-2.5 border-t border-line-custom/60 dark:border-[#1d2a1a] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="font-bold text-ink dark:text-white">Online Video Consultation</span>
                  </div>
                  <span className="text-[11px] font-semibold text-brand">Verified Homeopathic Specialists</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: UNDERSTANDING DIABETES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Physiological Foundations</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Understanding Diabetes: Cellular Metabolism &amp; Blood Sugar Control
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                What Is Diabetes and How Does Glucose Function in the Human Body?
              </h3>
            </div>

            {/* Wide Editorial Text Section */}
            <div className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed space-y-6 font-normal">
              <p>
                Diabetes mellitus is a systemic health condition characterized by persistently elevated levels of glucose in the bloodstream, a state known clinically as hyperglycemia. Under normal physiological conditions, your body converts the food you eat, particularly carbohydrates, into a simple sugar called glucose. Glucose is the primary fuel source that powers every cell, tissue, and organ in the human body, from your brain to your working muscles.
              </p>
              
              <p>
                To utilize this fuel, your body depends on the hormone insulin, which is synthesized and secreted by the beta cells situated in the Islets of Langerhans within the pancreas. Insulin functions essentially like a biological key. When glucose circulates through your bloodstream following a meal, insulin binds to specific insulin receptors on cell surfaces. This binding action triggers specialized transporter channels (known as GLUT-4 transporters) to open, allowing glucose to leave the bloodstream and enter inside the cells to generate vital energy.
              </p>

              <p>
                When a person develops diabetes, this intricate metabolic mechanism fails in one of two major ways: either the pancreas produces insufficient amounts of insulin, or the cells become numb and resistant to insulin&apos;s signal. Without effective insulin action, glucose cannot penetrate the cell membrane. It is trapped in the bloodstream, leading to high circulating sugar levels while the body&apos;s cells paradoxically starve for energy.
              </p>

              <p>
                If high blood sugar levels remain uncontrolled over months and years, the persistent excess glucose damages both microvascular capillaries and macrovascular arteries throughout the body. This vascular impairment can lead to serious long-term complications affecting the heart, kidneys (diabetic nephropathy), retinas of the eyes (diabetic retinopathy), and peripheral nerves (diabetic neuropathy). Because persistent vascular stress rarely occurs in isolation, individuals with diabetes frequently experience overlapping cardiovascular concerns such as <Link href="/treatments/hypertension" className="text-brand font-bold hover:underline">Hypertension (High Blood Pressure)</Link>. Our practitioners evaluate these interrelated metabolic patterns under our structured <Link href="/treatments/category/chronic-diseases" className="text-brand font-bold hover:underline">Chronic Diseases Care Protocols</Link>.
              </p>
            </div>

            {/* Explanatory Diagram Box */}
            <div className="pt-6">
              <figure className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-white dark:bg-[#141e14]">
                <Image
                  src="/treatments/diabetes/insulin-glucose-cellular-mechanism.jpg"
                  alt="Medical diagram showing how insulin released by the pancreas binds to cell receptors and allows glucose to enter cells for energy"
                  width={1024}
                  height={682}
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <figcaption className="text-center text-sm sm:text-base text-body-text dark:text-[#c4d4be] p-4 bg-[#F4F8F4] dark:bg-[#141e14] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                  <strong>Figure 1:</strong> Cellular mechanism of glucose regulation. The pancreas secretes insulin, which travels through the bloodstream and binds to receptors on body cells, opening channels for glucose to enter and provide vital energy.
                </figcaption>
              </figure>
            </div>

          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF DIABETES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-12">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Clinical Classifications</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Types of Diabetes: Distinct Causes, Mechanisms and Care Needs
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                What Are the Different Types of Diabetes?
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed">
                Diabetes is not a single uniform disease. There are three primary types of diabetes recognized worldwide. While all three share the common symptom of elevated blood glucose, their root biological triggers, clinical trajectories, and medical management strategies differ significantly.
              </p>
            </div>

            {/* Infographic Illustration */}
            <figure className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-white dark:bg-[#141e14]">
              <Image
                src="/treatments/diabetes/types-of-diabetes-infographic.jpg"
                alt="Infographic comparing Type 1 diabetes, Type 2 diabetes, and Gestational diabetes causes, key features, and management"
                width={1024}
                height={682}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <figcaption className="text-center text-sm sm:text-base text-body-text dark:text-[#c4d4be] p-4 bg-[#F4F8F4] dark:bg-[#141e14] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                <strong>Figure 2:</strong> Comparative overview of the three primary types of diabetes — Type 1 autoimmune diabetes, Type 2 insulin-resistant diabetes, and Gestational diabetes during pregnancy.
              </figcaption>
            </figure>

            {/* Full-Area Expansive Descriptions (Not confined to tiny boxes) */}
            <div className="space-y-12 pt-4">
              
              {/* Type 1 Diabetes */}
              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                    1
                  </span>
                  <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                    Type 1 Diabetes Mellitus: Autoimmune Pancreatic Beta-Cell Destruction
                  </h3>
                </div>
                <div className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed space-y-4 font-normal">
                  <p>
                    Type 1 diabetes is an autoimmune condition in which the body&apos;s own immune system mistakenly identifies the insulin-synthesizing beta cells of the pancreas as foreign invaders and attacks them. This autoimmune destruction leads to a severe, near-total absence of endogenous insulin production. Without insulin, glucose cannot enter cells, leading to acute hyperglycemia and the rapid accumulation of dangerous acidic ketone byproducts in the blood, a life-threatening complication known as Diabetic Ketoacidosis (DKA).
                  </p>
                  <p>
                    Because the pancreas can no longer produce insulin, individuals with Type 1 diabetes rely on daily exogenous insulin therapy (via multiple daily injections or continuous subcutaneous insulin pumps) for their entire lives. While it is frequently diagnosed during childhood, adolescence, or early adulthood, it can also manifest at older ages as Latent Autoimmune Diabetes in Adults (LADA). In Type 1 diabetes, homeopathic treatment serves solely as supportive care for constitutional resilience, never replacing essential insulin therapy.
                  </p>
                </div>
              </div>

              {/* Type 2 Diabetes */}
              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                    2
                  </span>
                  <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                    Type 2 Diabetes Mellitus: Insulin Resistance and Progressive Beta-Cell Exhaustion
                  </h3>
                </div>
                <div className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed space-y-4 font-normal">
                  <p>
                    Type 2 diabetes represents the vast majority—accounting for over 90%—of all diabetes diagnoses across India and globally. Unlike Type 1, the pancreas in Type 2 diabetes initially produces insulin, often in copious amounts. However, the body&apos;s muscle, fat, and liver cells become progressively resistant to insulin&apos;s biological cues. To overcome this resistance, the pancreas works overtime, pumping out more insulin to force glucose into cells.
                  </p>
                  <p>
                    Over months and years of chronic overproduction, the pancreatic beta cells experience exhaustion and gradually lose their capacity to produce adequate insulin. Common risk factors accelerating this condition include genetic family history, excess visceral adiposity, lack of physical activity, chronic psychological stress, and advancing age. Effective management combines allopathic oral antidiabetic medications (or insulin when required) with structured clinical nutrition, weight loss, and exercise. Constitutional <strong>homeopathy for diabetes</strong> is widely utilized by patients as an adjunct therapy to support metabolism, digestive comfort, and stress resilience.
                  </p>
                </div>
              </div>

              {/* Gestational Diabetes */}
              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-pink-600 text-white font-bold flex items-center justify-center text-sm shrink-0">
                    3
                  </span>
                  <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                    Gestational Diabetes Mellitus: Pregnancy-Induced Hormonal Insulin Resistance
                  </h3>
                </div>
                <div className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed space-y-4 font-normal">
                  <p>
                    Gestational diabetes mellitus (GDM) develops during pregnancy, typically diagnosed during routine screening between the 24th and 28th weeks of gestation. During pregnancy, the placenta secretes vital hormones (including human placental lactogen, estrogen, and cortisol) to sustain fetal development. However, these hormones naturally induce a state of insulin resistance in the mother. If the mother&apos;s pancreas cannot ramp up insulin production to match this resistance, maternal blood glucose levels rise above normal parameters.
                  </p>
                  <p>
                    Careful blood sugar monitoring, medical nutritional therapy, and obstetric medical oversight are vital because uncontrolled maternal hyperglycemia can lead to fetal macrosomia (excessive birth weight), delivery complications, neonatal hypoglycemia, and elevated blood pressure. In most women, blood sugar levels normalize following childbirth; however, women who experience gestational diabetes carry a substantially higher lifetime risk of developing Type 2 diabetes later in life.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ================= SECTION 4: COMMON SYMPTOMS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Early Detection &amp; Warning Signals</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Symptoms of Diabetes: Physiological Warning Signs
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                What Are the Early Signs of Diabetes and Why Do They Occur?
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Diabetes often develops insidiously over several years. In the early stages of prediabetes and mild Type 2 diabetes, a person may experience no obvious physical symptoms at all. However, as circulating blood glucose climbs beyond normal thresholds, the body begins signaling distress through recognizable clinical symptoms:
              </p>
            </div>

            {/* Infographic Graphic */}
            <figure className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-white dark:bg-[#141e14]">
              <Image
                src="/treatments/diabetes/diabetes-symptoms-warning-signs.jpg"
                alt="Early warning signs and common symptoms of diabetes including thirst, frequent urination, fatigue, blurred vision, and unexplained weight loss"
                width={1024}
                height={682}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <figcaption className="text-center text-sm sm:text-base text-body-text dark:text-[#c4d4be] p-4 bg-[#F4F8F4] dark:bg-[#141e14] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                <strong>Figure 3:</strong> Hallmark early symptoms of high blood sugar. Experiencing excessive thirst, polyuria, chronic fatigue, visual blurring, or unexplained weight loss warrants prompt clinical blood testing.
              </figcaption>
            </figure>

            {/* Detailed Symptoms Breakdown in Expansive Open Flow */}
            <div className="space-y-6 pt-2">
              {[
                {
                  title: "Frequent Urination (Polyuria)",
                  desc: "When glucose concentrations exceed the renal threshold (typically around 180 mg/dL), your kidneys cannot reabsorb all the filtered sugar. The excess glucose spills into your urine, exerting an osmotic pull that draws large quantities of water with it. This results in abnormally frequent urination, especially interrupting sleep during the night (nocturia)."
                },
                {
                  title: "Excessive, Unquenchable Thirst (Polydipsia)",
                  desc: "As the kidneys continuously flush out fluids to excrete excess sugar, your body becomes intracellularly dehydrated. Your brain&apos;s hypothalamus detects this severe fluid deficit and triggers powerful thirst signals, driving you to drink large volumes of water without feeling fully hydrated."
                },
                {
                  title: "Increased Hunger Even After Meals (Polyphagia)",
                  desc: "Although your bloodstream is saturated with glucose, your body&apos;s muscle and organ cells cannot absorb it due to absent insulin or cellular insulin resistance. Because the cells are literally starving for usable fuel, your body sends urgent hormonal hunger signals to the brain, prompting increased appetite."
                },
                {
                  title: "Unexplained and Rapid Weight Loss",
                  desc: "When cells cannot access glucose for cellular respiration, the body enters a catabolic emergency state. It begins rapidly burning through its own stored fat reserves and muscle tissue to generate alternative energy, causing noticeable weight loss despite normal or increased food intake."
                },
                {
                  title: "Chronic Fatigue and Physical Lethargy",
                  desc: "Cellular energy production (ATP synthesis) depends directly on glucose entering cells. Without adequate glucose transport, muscles and vital tissues are starved of energy, resulting in persistent physical weakness, morning exhaustion, and mental brain fog that sleep does not alleviate."
                },
                {
                  title: "Blurred and Fluctuating Vision",
                  desc: "High glucose levels in the bloodstream create an osmotic gradient that pulls fluid out of the crystalline lenses of your eyes. This fluid shift causes the lens to swell and change shape, distorting your eyes&apos; ability to focus sharply. Vision often fluctuates in tandem with blood sugar swings."
                },
                {
                  title: "Slow-Healing Cuts, Bruises and Wounds",
                  desc: "Prolonged hyperglycemia stiffens blood vessels, impairs microvascular capillary circulation, and dampens white blood cell (granulocyte) activity. Reduced oxygen delivery and sluggish immune response significantly delay the natural wound-healing cascade, leaving minor scratches prone to complications."
                },
                {
                  title: "Recurrent Fungal, Yeast and Skin Infections",
                  desc: "High glucose concentrations in sweat, urine, and mucosal secretions create an ideal sugary breeding ground for microbial pathogens. Individuals with elevated blood sugar frequently experience recurrent Candida yeast infections, skin boils, urinary tract infections, and persistent itching."
                }
              ].map((item, idx) => (
                <div key={idx} className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                  <h4 className="text-lg font-bold text-ink dark:text-white font-display mb-1.5 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-brand shrink-0" />
                    <span>{item.title}</span>
                  </h4>
                  <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed pl-7 font-normal">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Caution Callout */}
            <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-950/20 border border-amber-300 dark:border-amber-900/50 text-sm sm:text-base text-amber-950 dark:text-amber-200 leading-relaxed font-medium">
              <strong className="font-bold text-amber-900 dark:text-amber-100 block mb-1">Clinical Precaution:</strong>
              These early signs do not definitively confirm a diagnosis of diabetes, as other endocrine or metabolic conditions can mimic them. If you or a loved one experience any of these symptoms, consult a qualified physician immediately and obtain clinical laboratory blood sugar panels.
            </div>

          </div>
        </section>

        {/* ================= SECTION 5: CAUSES AND RISK FACTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Etiology &amp; Risk Assessment</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Causes and Risk Factors: Why Diabetes Develops
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                What Causes Diabetes and Who Is Most at Risk?
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Diabetes develops through complex interactions between genetic predispositions, environmental triggers, immune responses, and lifestyle behaviors. Understanding these risk factors enables timely preventive screening and lifestyle adjustments before irreversible cellular damage occurs.
              </p>
            </div>

            {/* Comprehensive Risk Factor Descriptions */}
            <div className="space-y-6 pt-4">
              
              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">1. Genetic Predisposition &amp; Family History</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Having a parent or sibling with Type 2 diabetes significantly elevates your personal risk. Genetics influence how efficiently your pancreas secretes insulin, how your liver handles gluconeogenesis, and how sensitive your muscle receptors are to hormonal signaling. In South Asian and Indian populations, genetic factors confer an increased susceptibility to visceral adiposity and insulin resistance even at lower body mass index (BMI) ranges.
                </p>
              </div>

              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">2. Excess Body Weight &amp; Abdominal Adiposity</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Excess adipose tissue, particularly visceral fat stored deep around the abdominal organs, secretes pro-inflammatory cytokines and free fatty acids that impair insulin receptor signaling. This chronic low-grade inflammation directly inhibits cells from responding to insulin, forcing the pancreas into chronic hypersecretion.
                </p>
              </div>

              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">3. Sedentary Lifestyle &amp; Physical Inactivity</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Skeletal muscles are responsible for consuming approximately 80% of post-meal blood glucose. Physical inactivity diminishes muscle mass and down-regulates glucose transporter expression. When you engage in regular physical movement, working muscle contractions trigger glucose uptake directly from the bloodstream, independently improving systemic insulin sensitivity.
                </p>
              </div>

              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">4. Advancing Age &amp; Sarcopenia</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  While Type 2 diabetes is increasingly diagnosed in younger adults and adolescents due to dietary shifts, the risk historically climbs after age 45. Aging is frequently accompanied by a natural loss of lean muscle mass (sarcopenia), reduced physical activity, and a gradual reduction in pancreatic beta-cell regenerative capacity.
                </p>
              </div>

              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">5. Previous Gestational Diabetes &amp; Polycystic Ovary Syndrome (PCOS)</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Women who developed gestational diabetes during pregnancy or who manage endocrine conditions like <Link href="/treatments/pcos-pcod" className="text-brand font-bold hover:underline">PCOS and PCOD (Polycystic Ovarian Syndrome)</Link> share common biological pathways linked to cellular insulin resistance. Women with prior gestational diabetes carry an estimated 50% higher likelihood of developing Type 2 diabetes within 5 to 10 years following childbirth without proactive metabolic care.
                </p>
              </div>

              <div className="border-t border-line-custom/60 dark:border-[#1d2a1a] pt-5">
                <h4 className="text-lg font-bold text-brand font-display mb-2">6. Chronic Psychological Stress &amp; Sleep Disturbances</h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Persistent mental pressure and unrefreshing sleep stimulate the adrenal axis to continuously release cortisol and catecholamines. These counter-regulatory hormones stimulate hepatic glucose production while blunting muscle insulin sensitivity. Patients struggling with high stress levels can explore our integrative care approach under <Link href="/treatments/stress-burnout" className="text-brand font-bold hover:underline">Stress and Burnout Support</Link> and <Link href="/treatments/sleep-disorders" className="text-brand font-bold hover:underline">Sleep Disorders Care</Link>.
                </p>
              </div>

            </div>

            <p className="text-sm text-muted-text dark:text-[#9bb299] italic pt-4 border-t border-line-custom/60 dark:border-[#1d2a1a]">
              Note: Having one or multiple risk factors does not guarantee that you will develop diabetes. Proactive lifestyle modifications, regular screening, and clinical monitoring can significantly delay or prevent the onset of Type 2 diabetes.
            </p>

          </div>
        </section>

        {/* ================= SECTION 6: DIAGNOSIS AND MEDICAL TESTS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Laboratory Diagnostics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Diagnosis and Medical Tests: Clinical Blood Sugar Thresholds
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                How Is Diabetes Diagnosed and Monitored by Healthcare Professionals?
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Because diabetes can progress silently for years, standardized clinical laboratory tests are necessary to detect abnormal glucose tolerance, establish a formal medical diagnosis, and monitor long-term therapeutic control:
              </p>
            </div>

            {/* Diagnostic Evaluation Image */}
            <figure className="w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-white dark:bg-[#141e14]">
              <Image
                src="/treatments/diabetes/diabetes-diagnosis-blood-test-reports.jpg"
                alt="Patient reviewing laboratory blood test reports including HbA1c and fasting blood sugar with a qualified doctor"
                width={1024}
                height={682}
                sizes="(max-width: 1024px) 100vw, 896px"
                className="w-full h-auto object-cover"
                loading="lazy"
              />
              <figcaption className="text-center text-sm sm:text-base text-body-text dark:text-[#c4d4be] p-4 bg-[#F4F8F4] dark:bg-[#141e14] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                <strong>Figure 4:</strong> Clinical consultation reviewing diagnostic blood test results (HbA1c, Fasting Blood Sugar, and OGTT) to evaluate glycemic control and plan personalized care.
              </figcaption>
            </figure>

            {/* Expansive 4-Test Detail Section */}
            <div className="space-y-6 pt-4">
              
              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xl font-bold text-ink dark:text-white font-display">1. Glycated Hemoglobin (HbA1c) Test</h4>
                  <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase">Gold Standard Monitor</span>
                </div>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  The HbA1c blood test measures the percentage of your red blood cell hemoglobin coated with glucose over their 90 to 120-day lifespan. It provides an accurate picture of your average blood sugar control over the preceding 2 to 3 months without being influenced by what you ate that morning. An HbA1c below 5.7% is considered normal; 5.7% to 6.4% indicates prediabetes; and 6.5% or higher on two separate tests confirms diabetes.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xl font-bold text-ink dark:text-white font-display">2. Fasting Plasma Glucose (FPG) Test</h4>
                  <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase">Overnight Fast</span>
                </div>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  The Fasting Plasma Glucose test measures circulating blood sugar following an overnight fast of at least 8 to 10 hours with no food or caloric liquids. A normal fasting level is between 70 and 99 mg/dL. A fasting level of 100 to 125 mg/dL indicates impaired fasting glucose (prediabetes), while a level of 126 mg/dL or higher on two separate occasions confirms a diabetes diagnosis.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xl font-bold text-ink dark:text-white font-display">3. Oral Glucose Tolerance Test (OGTT)</h4>
                  <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase">Metabolic Challenge</span>
                </div>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  In an Oral Glucose Tolerance Test, blood sugar is tested while fasting, after which you drink a sweet solution containing 75 grams of glucose. Blood sugar is measured again after 2 hours. This test assesses your body&apos;s dynamic capacity to clear glucose from circulation. A 2-hour value below 140 mg/dL is normal; 140 to 199 mg/dL indicates impaired glucose tolerance; and 200 mg/dL or higher indicates diabetes. It is also the primary diagnostic test for gestational diabetes.
                </p>
              </div>

              <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs space-y-3">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h4 className="text-xl font-bold text-ink dark:text-white font-display">4. Random Plasma Glucose (RPG) Test</h4>
                  <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase">Symptomatic Assessment</span>
                </div>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  A Random Plasma Glucose test checks blood sugar at any time of the day regardless of meal timing. When a patient exhibits severe classic hyperglycemic symptoms (such as extreme thirst, frequent urination, and sudden weight loss), a random blood glucose reading of 200 mg/dL or higher indicates diabetes and requires immediate medical attention.
                </p>
              </div>

            </div>

            {/* Consultation Report Discussion Callout */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-ink dark:text-white font-display">Have Your Recent Blood Sugar Reports Ready?</h4>
                <p className="text-sm text-body-text dark:text-[#c4d4be]">
                  Our council-registered doctors review fasting glucose, HbA1c, and metabolic markers to curate individualized constitutional support.
                </p>
              </div>
              <Link
                href="/doctors"
                className="shrink-0 px-6 py-3 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs sm:text-sm font-bold transition-all shadow-xs"
              >
                Find a Doctor for Report Review
              </Link>
            </div>

          </div>
        </section>

        {/* ================= SECTION 7: DIABETES MANAGEMENT AND DAILY CARE ================= */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Self-Management &amp; Lifestyle Discipline</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Diabetes Management and Daily Care: The 5 Essential Pillars
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                How Can You Manage Diabetes in Daily Life for Optimum Health?
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Managing diabetes successfully is a continuous journey that integrates medical treatment with disciplined daily habits. Because blood glucose responds constantly to food, movement, hydration, stress, and sleep, structured self-care routines make a profound difference to your long-term vitality:
              </p>
            </div>

            {/* Visuals Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-[#F8FAF7] dark:bg-[#141e14] flex flex-col justify-between">
                <Image
                  src="/treatments/diabetes/balanced-diet-plate-diabetes-management.jpg"
                  alt="Balanced Indian diabetic meal plate featuring whole wheat rotis, brown rice, yellow dal, green vegetables, paneer, and fresh cucumber salad"
                  width={1024}
                  height={682}
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <figcaption className="p-4 text-xs sm:text-sm text-body-text dark:text-[#c4d4be] bg-white dark:bg-[#101c0f] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                  <strong>Pillar 1 Nutrition:</strong> Authentic Indian diabetic plate featuring low-glycemic complex carbohydrates, lentils, paneer protein, and high-fiber fresh salad to prevent post-meal sugar spikes.
                </figcaption>
              </figure>

              <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-[#F8FAF7] dark:bg-[#141e14] flex flex-col justify-between">
                <Image
                  src="/treatments/diabetes/blood-sugar-monitoring-glucometer-home.jpg"
                  alt="Indian woman checking blood sugar at home with a digital glucometer displaying a healthy normal reading of 98 mg per dL"
                  width={1024}
                  height={682}
                  sizes="(max-width: 768px) 100vw, 500px"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
                <figcaption className="p-4 text-xs sm:text-sm text-body-text dark:text-[#c4d4be] bg-white dark:bg-[#101c0f] border-t border-line-custom/60 dark:border-[#1d2a1a] font-medium leading-relaxed">
                  <strong>Pillar 2 Monitoring:</strong> Routine self-monitoring of blood glucose (SMBG) at home provides precise feedback to calibrate diet, physical activity, and medical treatments.
                </figcaption>
              </figure>
            </div>

            {/* 5 Comprehensive Pillars in Open Layout */}
            <div className="space-y-8 pt-4">
              
              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6 space-y-2">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Pillar 1: Follow a Balanced, Low-Glycemic Diet
                </h4>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Adopt the balanced plate method for every main meal. Fill half your plate with non-starchy green vegetables (such as spinach, methi, gourds, cucumbers, and cabbage) which deliver vital micronutrients and dietary fiber. Fill one quarter with quality protein (such as lentils, whole dals, paneer, eggs, or sprouts) to slow stomach emptying, and the remaining quarter with complex whole grains (such as millets, barley, brown rice, or whole wheat). Strictly avoid refined flours (maida), sugary beverages, sweets, and ultra-processed snacks that trigger rapid glycemic spikes. Because Indian diets vary by state and lifestyle, you can consult clinical nutrition specialist <Link href="/doctors/dr-rachamsetty-tejaswi" className="text-brand font-bold hover:underline">Dr. Rachamsetty Tejaswi, MD (Homoeopathy), MSc (Clinical Nutrition)</Link> for individualized dietary guidance, or senior specialist <Link href="/doctors/dr-veena-ambewadikar" className="text-brand font-bold hover:underline">Dr. (Mrs.) Veena Ambewadikar (30 Years Exp.)</Link> for constitutional case review.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6 space-y-2">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Pillar 2: Maintain Regular Physical Activity
                </h4>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Engage in at least 150 minutes of moderate-intensity aerobic exercise each week (such as 30 minutes of brisk walking 5 days a week), supplemented by light resistance or yoga sessions. Muscle contraction prompts glucose uptake from the bloodstream without requiring extra insulin, helping lower blood sugar levels and improving cardiovascular fitness. Always tailor your physical activity intensity to your current health status and doctor&apos;s recommendations.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6 space-y-2">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Pillar 3: Monitor Blood Sugar Consistently
                </h4>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Self-monitoring of blood glucose (SMBG) using a reliable digital glucometer provides actionable feedback on how specific meals, physical activities, and medications affect your glucose levels. Check your fasting blood sugar in the morning and post-prandial levels (2 hours following meals) according to the schedule prescribed by your doctor, and keep an organized logbook to review during medical consultations.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6 space-y-2">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Pillar 4: Adhere Strictly to Prescribed Medicines
                </h4>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Take your allopathic diabetes medicines or insulin doses exactly as prescribed by your treating doctor. Never skip, alter, or discontinue your prescribed antidiabetic medications on your own, even if you feel well or your blood sugar readings appear normal. If you experience side effects or hypoglycemia, consult your prescribing physician promptly for guidance.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6 space-y-2">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Pillar 5: Schedule Regular Multi-Organ Health Check-ups
                </h4>
                <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Because diabetes can affect microvascular circulation silently, schedule comprehensive periodic health check-ups. Ensure you have quarterly HbA1c tests, annual dilated eye exams to screen for diabetic retinopathy, urinary microalbumin tests to monitor kidney function, blood pressure checks, lipid profiles, and careful daily examinations of your feet for cuts or pressure sores. If you suffer from secondary digestive sluggishness or irregularity, our practitioners also offer supportive constitutional care for <Link href="/treatments/constipation" className="text-brand font-bold hover:underline">Constipation and Sluggish Bowels</Link>.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* ================= SECTION 8: HOMEOPATHY AND DIABETES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border-2 border-brand/50 rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Integrative &amp; Constitutional Perspectives</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Homeopathy and Diabetes: What You Should Know
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                The Role of Constitutional Homeopathic Treatment for Diabetes Support
              </h3>
            </div>

            <div className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed space-y-6 font-normal">
              <p>
                Many individuals living with chronic health conditions explore holistic and complementary healthcare systems to support their overall well-being. <strong>Homeopathy for diabetes</strong> is an approach that patients frequently discuss with qualified practitioners when seeking individualized constitutional care alongside their conventional medical treatments.
              </p>

              <p>
                In classical and clinical homeopathy, a practitioner conducts an in-depth constitutional case study that examines the whole person—including your physical symptoms, family medical history, emotional stress triggers, sleep architecture, digestive sensitivities, and thermal reactions. Homeopathic remedies are prepared from micro-dilutions of plant, mineral, or natural substances according to strict pharmacopoeial standards.
              </p>

              <p>
                However, it is critical to state clearly: <strong>there is no reliable scientific evidence that homeopathy can cure diabetes, restore damaged pancreatic beta cells, or independently lower blood glucose levels.</strong> Homeopathic treatment for diabetes should <em>never</em> replace essential prescribed diabetes medicines, daily insulin therapy, or routine allopathic laboratory monitoring.
              </p>

              <p>
                When used appropriately under professional guidance, patients consult homeopathic doctors for supportive care to help address constitutional concerns such as daily stress, chronic lethargy, slow digestive transit, or general discomfort, working in complete harmony with primary medical care. Always share your complete medication history and laboratory reports transparently with both your medical doctor and your homeopathic practitioner. To understand how VitaHomeo validates doctor degrees and state council registrations, read our <Link href="/about" className="text-brand font-bold hover:underline">Doctor Vetting Process &amp; Safety Standards</Link>. You can also explore our index of supported chronic conditions on the <Link href="/treatment" className="text-brand font-bold hover:underline">Treatments Overview Page</Link>.
              </p>
            </div>

            {/* Mandatory Prominent Safety Warning */}
            <div className="p-6 sm:p-8 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border-2 border-amber-300 dark:border-amber-800/60 flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-amber-700 dark:text-amber-400 shrink-0 mt-1" />
              <div className="text-base sm:text-lg text-amber-950 dark:text-amber-100 leading-relaxed font-semibold">
                <strong className="block text-lg font-bold mb-1 text-amber-900 dark:text-amber-200">
                  Important Medical Directive:
                </strong>
                A homeopathic consultation is not a proven treatment or cure for diabetes. Never discontinue, pause, or decrease your prescribed insulin, metformin, or other conventional diabetes medicines without explicit medical clearance from your treating medical doctor. In any medical emergency, visit the nearest hospital casualty immediately.
              </div>
            </div>

          </div>
        </section>

        {/* ================= SECTION 9: HOW VITAHOMEO CONSULTATION WORKS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Seamless Telemedicine Experience</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How VitaHomeo Consultation Works: Connect With a Homeopathic Doctor Online
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                Step-by-Step Online Consultation for Diabetes Supportive Care
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                VitaHomeo provides a secure, transparent, and verified digital platform to consult with experienced homeopathic practitioners from the comfort of your home across India. Here is how your consultation journey unfolds:
              </p>
            </div>

            {/* 5 Open Steps */}
            <div className="space-y-6 pt-4">
              
              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display mb-2 flex items-center gap-2">
                  <span className="text-brand font-mono font-bold">Step 1:</span> Find Your Verified Doctor
                </h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Explore available homeopathic doctor profiles on VitaHomeo. Review their formal medical qualifications (such as BHMS and MD Homoeopathy), statutory state council registration numbers, clinical experience, languages spoken, and transparent consultation fees before scheduling.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display mb-2 flex items-center gap-2">
                  <span className="text-brand font-mono font-bold">Step 2:</span> Request a Consultation via WhatsApp
                </h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Submit your consultation request with your preferred appointment date and timing. Our support team coordinates with you directly via WhatsApp to confirm the doctor&apos;s availability, assist with secure payment, and share your meeting link.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display mb-2 flex items-center gap-2">
                  <span className="text-brand font-mono font-bold">Step 3:</span> Attend Your Private Video Consultation
                </h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Meet your practitioner over a secure, confidential video or audio consultation directly in your web browser with no app downloads required. Discuss your health history, current blood sugar levels, medication lists, and constitutional complaints in depth over 20 to 30 minutes.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display mb-2 flex items-center gap-2">
                  <span className="text-brand font-mono font-bold">Step 4:</span> Receive Your Official Digital Prescription
                </h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Following your session, your doctor generates a signed digital prescription detailing recommended remedies, exact potencies, dosage schedules, and lifestyle suggestions, delivered directly to your WhatsApp for easy saving or printing.
                </p>
              </div>

              <div className="border-t border-line-custom/80 dark:border-[#1d2a1a] pt-6">
                <h4 className="text-xl font-bold text-ink dark:text-white font-display mb-2 flex items-center gap-2">
                  <span className="text-brand font-mono font-bold">Step 5:</span> Structured Follow-up &amp; Progress Review
                </h4>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Because constitutional homeopathy acts dynamically over time, you can schedule follow-up review consultations every 2 to 4 weeks to discuss your progress, track your metabolic response, and refine your supportive care plan.
                </p>
              </div>

            </div>

            <p className="text-sm text-muted-text dark:text-[#9bb299] italic pt-4 border-t border-line-custom/60 dark:border-[#1d2a1a]">
              Important Note: VitaHomeo online consultations are intended for planned, non-emergency supportive care and do not replace primary medical oversight from a qualified diabetologist or hospital endocrinologist.
            </p>

          </div>
        </section>

        {/* ================= SECTION 10: MEET OUR HOMEOPATHIC DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Medical Network</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Meet Our Homeopathic Doctors: Consult State Council Verified Practitioners
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                Consult With Experienced Homeopathic Physicians Online
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Finding the right practitioner is a vital part of your healthcare journey. VitaHomeo manually verifies each doctor&apos;s degrees, state board registrations, and clinical background so you can consult with confidence:
              </p>
            </div>

            {/* Doctor Profiles in Expansive Full-Width Cards */}
            <div className="space-y-6">
              {doctors.map((doc: Doctor) => (
                <div key={doc.slug} className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-brand/40 transition-all">
                  
                  {/* Photo & Bio */}
                  <div className="flex items-start gap-5">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shrink-0 border-2 border-line-custom">
                      <Image
                        src={doc.image}
                        alt={`${doc.name} - ${doc.degree} - Homeopathic Doctor at VitaHomeo`}
                        fill
                        sizes="96px"
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <span className="text-xs font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                        {doc.practitionerClassification || "Verified Practitioner"}
                      </span>
                      <h4 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                        {doc.name}
                      </h4>
                      <p className="text-sm font-semibold text-brand-dark dark:text-brand">{doc.degree}</p>
                      <p className="text-xs sm:text-sm text-muted-text dark:text-[#9bb299] font-medium">
                        {doc.registration_number ? `Council Reg. No. ${doc.registration_number}` : (doc.registration_authority || "State Medical Board Registered")}
                      </p>
                      <p className="text-sm text-body-text dark:text-[#c4d4be] pt-1">
                        Experience: <strong>{doc.experience || "Senior Clinical Practice"}</strong> | Fee: <strong className="text-brand">₹{doc.fee || "999"}</strong>
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
                    <Link
                      href={`/doctors/${doc.slug}`}
                      className="px-6 py-3 text-center text-sm font-bold border-2 border-line-custom dark:border-[#1d2a1a] rounded-button text-ink dark:text-white hover:border-brand hover:text-brand transition-colors"
                    >
                      View Full Profile
                    </Link>
                    <a
                      href={`https://wa.me/917765991145?text=${encodeURIComponent(`Hi VitaHomeo! I would like to book a consultation with ${doc.name} regarding diabetes supportive care.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 text-center text-sm font-bold bg-brand hover:bg-brand-hover text-white rounded-button shadow-sm transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Book Consultation
                    </a>
                  </div>

                </div>
              ))}
            </div>

            <div className="pt-4 text-center">
              <Link
                href="/doctors"
                className="inline-flex items-center gap-2 px-8 py-4 bg-brand hover:bg-brand-hover text-white font-bold text-base rounded-button shadow-button-premium hover:scale-[1.01] transition-all"
              >
                <span>Explore All Verified Homeopathic Doctors</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

          </div>
        </section>

        {/* ================= SECTION 11: RELATED HEALTH RESOURCES ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Educational Resource Library</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Related Health Resources: Learn More About Diabetes &amp; General Health
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                Evidence-Based Guides for Chronic Metabolic Wellness
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Empower your health decisions with clear, accurate information. Explore our upcoming clinical topics and educational guides covering metabolic and chronic health:
              </p>
            </div>

            {/* 8 Expanded Article Resource Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
              {[
                { title: "Early Signs and Symptoms of Diabetes", cat: "Symptoms Guide", desc: "Recognizing subtle metabolic changes before severe complications develop." },
                { title: "Type 1 vs Type 2 Diabetes: Key Differences", cat: "Clinical Comparison", desc: "Comparative analysis of autoimmune vs insulin-resistant pathways." },
                { title: "Understanding the HbA1c Blood Test", cat: "Diagnostics", desc: "How glycated hemoglobin reflects long-term 90-day glycemic control." },
                { title: "What Is Insulin Resistance?", cat: "Endocrine Biology", desc: "Cellular mechanisms, receptor fatigue, and visceral fat implications." },
                { title: "Diabetes and Heart Health", cat: "Cardiovascular Care", desc: "Protecting arterial endothelium and managing lipid risk factors." },
                { title: "Common Diabetes Complications", cat: "Prevention", desc: "Microvascular and macrovascular risk mitigation strategies." },
                { title: "Healthy Eating Habits for People With Diabetes", cat: "Clinical Nutrition", desc: "Low-glycemic plate construction, dietary fiber, and portion control." },
                { title: "Importance of Regular Blood Sugar Monitoring", cat: "Daily Self-Care", desc: "Fasting, post-prandial, and continuous glucose tracking routines." }
              ].map((art, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 shadow-xs flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-brand uppercase tracking-wider block">{art.cat}</span>
                    <h4 className="text-base font-bold text-ink dark:text-white font-display leading-snug">
                      {art.title}
                    </h4>
                    <p className="text-xs text-body-text dark:text-[#c4d4be] leading-relaxed">
                      {art.desc}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 mt-4 flex items-center justify-between text-[11px] font-semibold text-muted-text dark:text-[#71806c]">
                    <span>Educational Topic</span>
                    <span className="text-brand/80 font-bold">Coming Soon</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Related Conditions on VitaHomeo (Internal Backlinks) */}
            <div className="pt-8 border-t border-line-custom/60 dark:border-[#1d2a1a] space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-brand uppercase tracking-wider block">Cross-System Clinical Links</span>
                <h4 className="text-xl font-bold text-ink dark:text-white font-display">
                  Related Metabolic &amp; Chronic Conditions Supported at VitaHomeo
                </h4>
                <p className="text-sm text-body-text dark:text-[#c4d4be]">
                  Metabolic health connects closely with cardiovascular, endocrine, and gastrointestinal functions. Explore related constitutional care guides:
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                {[
                  { name: "Hypertension", href: "/treatments/hypertension", desc: "Blood Pressure Care" },
                  { name: "PCOS / PCOD", href: "/treatments/pcos-pcod", desc: "Hormonal Balance" },
                  { name: "Thyroid Disorders", href: "/treatments/thyroid-disorders", desc: "Metabolic Support" },
                  { name: "Stress & Fatigue", href: "/treatments/stress-burnout", desc: "Nervous Wellness" },
                  { name: "Constipation", href: "/treatments/constipation", desc: "Digestive Transit" },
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

          </div>
        </section>

        {/* ================= SECTION 12: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-5xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            
            <div className="space-y-4">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Medical Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Diabetes &amp; Homeopathy
              </h2>
              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                Clear, Reliable Answers to Common Patient Inquiries
              </h3>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Here are answers to frequent questions regarding diabetes diagnosis, daily care, medication safety, and the role of homeopathic supportive care:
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

        {/* ================= SECTION 13: FINAL CALL TO ACTION ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="rounded-[32px] p-10 sm:p-14 lg:p-20 relative overflow-hidden bg-gradient-to-br from-brand to-brand-dark dark:from-[#101710] dark:to-[#0a120a] text-center text-white shadow-floating-premium">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 dark:bg-brand/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            
            <div className="max-w-3xl mx-auto space-y-6 relative z-10">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display leading-tight">
                Take an Informed Step Towards Better Health
              </h2>
              
              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Understanding your health is essential when navigating a lifelong condition like diabetes. Get the right medical advice, adhere strictly to your prescribed treatments, and make informed lifestyle choices every day.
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

        {/* ================= MANDATORY MEDICAL DISCLAIMER ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="p-8 sm:p-10 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed space-y-3">
            <h3 className="font-bold text-ink dark:text-white uppercase tracking-wider text-xs sm:text-sm">
              Medical Disclaimer
            </h3>
            <p>
              The clinical and educational information provided on this page is strictly for general informational and educational purposes. It does not constitute medical advice, clinical diagnosis, or an endorsement of any cure, and must never be used as a substitute for professional medical care from a qualified physician.
            </p>
            <p>
              Homeopathic remedies have not been scientifically proven to cure or control diabetes. Do not discontinue, reduce, or alter insulin therapy, allopathic antidiabetic medications, or routine medical testing without explicit consultation with your primary medical doctor or endocrinologist.
            </p>
            <p>
              Always consult a certified medical practitioner for any questions regarding diabetes diagnosis, monitoring, and therapeutic treatment. In the event of a medical emergency, acute hypoglycemia, or sudden illness, seek immediate hospital emergency medical care.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

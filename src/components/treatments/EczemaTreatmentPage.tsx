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
  Droplets,
  Sparkles,
  ExternalLink,
  Sun,
  Shirt,
  FileText
} from "lucide-react";

export function EczemaTreatmentPage() {
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    "Hi VitaHomeo! I want to book an online consultation for eczema treatment in homeopathy. Please share the available doctor slots."
  )}`;

  const faqs = [
    {
      q: "What is eczema treatment in homeopathy?",
      paragraphs: [
        "Eczema treatment in homeopathy looks at your whole health pattern instead of treating skin patches in isolation. A doctor asks where your rashes show up, whether they feel dry or ooze fluid, and what triggers flare-ups.",
        "Using those personal details, the doctor selects mild oral remedies that aim to calm skin sensitivity over time. This care works side by side with daily moisturizing and smart trigger control."
      ]
    },
    {
      q: "Is eczema contagious from one person to another?",
      paragraphs: [
        "No, eczema is never contagious. You cannot catch it from touching someone's rash, sharing a sofa, or swimming in the same pool.",
        "Eczema grows out of your own skin barrier and immune system reacting to everyday dryness or allergens. Only a secondary bacterial infection on broken skin needs extra hygiene care."
      ]
    },
    {
      q: "Can homeopathy cure eczema permanently?",
      paragraphs: [
        "Eczema tends to come in waves across seasons, stress, or dry winters, so no treatment can promise a one-week permanent cure. Sensitive skin genes often stay with a person for years.",
        "Good care aims to stretch out calm skin periods, ease severe night itching, and cut down repeat flares. Gentle habits and realistic expectations help your skin heal steadily."
      ]
    },
    {
      q: "Can I stop my steroid cream immediately after starting homeopathy?",
      paragraphs: [
        "No, do not stop a strong prescribed steroid cream overnight on your own. Stopping suddenly after long use can trigger sharp rebound redness, burning, and worse itching.",
        "Tell your homeopathic doctor about every cream or tablet you use right now. Any slow step-down should happen safely under your doctor's watch while your skin barrier gets stronger."
      ]
    },
    {
      q: "How is eczema different from psoriasis?",
      paragraphs: [
        "Eczema usually feels intensely itchy and looks red, dry, or bumpy inside elbow bends, behind knees, and on hands. Scratching can make the patches weep or crust over.",
        "Psoriasis tends to make thicker raised plaques topped with silvery white scales on outer elbows, knees, and the scalp. Read our psoriasis guide if you are unsure which rash you have."
      ]
    },
    {
      q: "Which foods commonly trigger eczema flares?",
      paragraphs: [
        "Food triggers differ from person to person, especially in babies and young children. Milk, eggs, peanuts, soy, wheat, and certain shellfish are common suspects.",
        "Do not cut major foods out blindly without tracking patterns first. Keeping a simple two-week food and itch diary helps your doctor spot real links."
      ]
    },
    {
      q: "How long does homeopathic care for chronic eczema take?",
      paragraphs: [
        "Skin healing depends on how many years you have had the rash and how deep the dryness goes. Many patients notice calmer sleep and less night scratching within 4 to 8 weeks.",
        "Clearing old, thick patches on hands or ankles often takes 3 to 6 months of steady follow-ups. Staying consistent with plain moisturizers speeds up every step."
      ]
    },
    {
      q: "Why does eczema itch worse at night?",
      paragraphs: [
        "At night, body temperature warms up under bedsheets while natural skin moisture drops. Lower evening cortisol levels also let skin inflammation feel louder once distractions fade.",
        "Keeping the bedroom cool, wearing loose soft cotton, and applying a thick fragrance-free balm 20 minutes before bed helps break the itch-scratch loop."
      ]
    },
    {
      q: "What soaps or creams are safest for eczema skin?",
      paragraphs: [
        "Choose soap-free, fragrance-free syndet cleansers instead of harsh scented bath bars. Thick plain creams or ointments hold moisture inside the skin much better than thin watery lotions.",
        "Apply moisturizer within three minutes after a lukewarm shower while skin is still slightly damp. Always test any new product on a tiny patch first."
      ]
    },
    {
      q: "When does an eczema rash need urgent medical help?",
      paragraphs: [
        "Broken skin from scratching can let bacteria enter. See a doctor right away if patches ooze yellow fluid, form honey-colored crusts, swell painfully, or come with a fever.",
        "Sudden painful blisters around the eyes or across large body areas also need quick in-person medical evaluation."
      ]
    }
  ];

  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": "https://www.vitahomeo.com/eczema-treatment-in-homeopathy#webpage",
        "url": "https://www.vitahomeo.com/eczema-treatment-in-homeopathy",
        "name": "Eczema Treatment in Homeopathy: Symptoms, Triggers and Daily Skin Relief",
        "description": "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and online consultations with verified doctors at VitaHomeo.",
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
            "name": "Eczema",
            "alternateName": ["Atopic Dermatitis", "Hand Eczema", "Contact Dermatitis"],
            "code": {
              "@type": "MedicalCode",
              "code": "L20.9",
              "codingSystem": "ICD-10"
            },
            "possibleTreatment": [
              {
                "@type": "MedicalTherapy",
                "name": "Constitutional Homeopathic Care"
              },
              {
                "@type": "LifestyleModification",
                "name": "Skin Barrier Moisturizing & Trigger Avoidance"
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
        "@id": "https://www.vitahomeo.com/eczema-treatment-in-homeopathy#faq",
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
        "@id": "https://www.vitahomeo.com/eczema-treatment-in-homeopathy#breadcrumbs",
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
            "name": "Eczema Treatment in Homeopathy",
            "item": "https://www.vitahomeo.com/eczema-treatment-in-homeopathy"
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
            <span className="text-ink dark:text-white font-bold">Eczema Treatment in Homeopathy</span>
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
                  Skin Barrier &amp; Allergy Care
                </span>
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Verified Online Care
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink dark:text-white leading-[1.18] font-display">
                Eczema Treatment in Homeopathy: Symptoms, Triggers and Daily Skin Relief
              </h1>

              <h2 className="text-xl sm:text-2xl font-bold text-brand-dark dark:text-brand font-display">
                Calm Dry, Itchy Skin Patches and Protect Your Skin Barrier Gently
              </h2>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Eczema treatment in homeopathy helps people calm dry, red, and itchy skin patches with gentle personal care. Constant scratching can spoil your sleep, hurt your hands at work, and knock down your confidence.
              </p>

              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Below you will find clear facts about why eczema flares up, common triggers to watch, and simple skin-saving habits. You can also consult verified homeopathic doctors online at VitaHomeo.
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
                  src="/treatments/eczema/eczema-treatment-homeopathy-consultation.jpg"
                  alt="Adult patient having an online video consultation for eczema treatment in homeopathy with a verified doctor at VitaHomeo"
                  width={1024}
                  height={576}
                  priority
                  className="w-full h-auto object-cover group-hover:scale-102 transition-transform duration-500"
                />
                <figcaption className="p-3 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                  Online Consultation: Discussing dry skin patches, triggers, and full allergy history privately from home.
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ================= SECTION 2: WHAT IS ECZEMA? ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Skin Barrier Basics</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                What Is Eczema and Why Does Skin Get So Dry?
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Healthy outer skin works like a sturdy brick wall. Skin cells act like the bricks, and natural skin oils fill the spaces between them to keep water locked inside.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              In people with eczema, also known as{" "}
              <a
                href="https://www.niams.nih.gov/health-topics/atopic-dermatitis"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
              >
                atopic dermatitis (NIH NIAMS)
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              , that oil mortar runs thin. Water escapes quickly, leaving skin dry, tight, and open to dust or soap irritation.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Once irritants slip past those tiny cracks, your immune system hits the alarm button. Blood rushes in, skin turns pink or dark brown, and intense itching starts.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Droplets className="w-5 h-5 text-brand" />
                  Moisture Loss
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  A weak skin barrier lets water evaporate fast, making patches flaky and rough.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sparkles className="w-5 h-5 text-brand" />
                  Sensitive Immunity
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Skin immune cells overreact to dust mites, sweat, wool, or strong detergents.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-2">
                <div className="flex items-center gap-2 font-bold text-ink dark:text-white text-base">
                  <Sun className="w-5 h-5 text-brand" />
                  Itch-Scratch Cycle
                </div>
                <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8]">
                  Scratching breaks skin even more, which signals nerves to itch twice as hard.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 3: TYPES OF ECZEMA ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Main Skin Patterns</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Common Types of Eczema
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Different kinds of eczema show up in different spots on the body. As explained in the{" "}
                <a
                  href="https://www.nhs.uk/conditions/atopic-eczema/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand underline hover:text-brand-dark font-semibold inline-flex items-center gap-1"
                >
                  NHS Atopic Eczema Guide
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                , spotting your exact pattern helps narrow down triggers faster.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-brand border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  MOST COMMON
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Atopic Dermatitis
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  This is the classic form that often starts in childhood, though adults get it too. Dry, itchy patches show up inside elbow creases, behind knees, on the neck, and around eyelids.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  It often runs in families alongside{" "}
                  <Link href="/treatments/allergic-rhinitis" className="text-brand underline hover:text-brand-dark font-semibold">allergic rhinitis</Link>
                  {" "}or{" "}
                  <Link href="/treatments/asthma" className="text-brand underline hover:text-brand-dark font-semibold">asthma</Link>.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-emerald-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
                  HANDS &amp; FEET
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Hand &amp; Dyshidrotic Eczema
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Tiny, deep itchy blisters appear on palms, soles, and sides of the fingers. Later the skin peels, dries out, and leaves painful cracks across knuckles.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Frequent handwashing, wet dish soaps, and cooking spices can keep hand eczema active.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-amber-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  DIRECT TRIGGER
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Contact Dermatitis
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  A sharp itchy rash pops up right where skin touched something irritating. Common culprits include nickel watch buckles, hair dye, harsh laundry powders, and scented perfumes.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Once you find and remove the offending item, skin usually calms down cleanly.
                </p>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border-l-4 border-l-teal-600 border border-line-custom dark:border-[#1d2a1a] space-y-3">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/10 text-teal-700 dark:text-teal-300">
                  ROUND PATCHES
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white font-display">
                  Nummular (Coin-Shaped) Eczema
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Round, coin-sized itchy spots appear mostly on lower legs, arms, or torso during dry winter months. They can look crusty or slightly wet in the center.
                </p>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  People sometimes mix these up with ringworm, so a proper doctor check matters before buying creams.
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
                On lighter skin, eczema patches often look pink or red. On brown or darker skin tones, patches look deep purple, grey, or darker brown, then slowly thicken.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { title: "Strong Night Itching", desc: "Itch worsens under warm sheets and breaks deep sleep." },
                { title: "Dry, Flaky Scales", desc: "Skin peels lightly around wrists, ankles, and cheeks." },
                { title: "Small Fluid Blisters", desc: "Tiny bumps can weep clear liquid when scratched open." },
                { title: "Thick Leathery Patches", desc: "Long-term rubbing makes skin creases deep and tough." },
                { title: "Painful Finger Cracks", desc: "Splits around knuckles sting when washing hands." },
                { title: "Sensitive Redness", desc: "Areas warm up fast after sweat, spicy meals, or stress." },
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

            {/* Common Triggers Matrix */}
            <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-white font-display flex items-center gap-2">
                <FileText className="w-5 h-5 text-brand" />
                Top Everyday Triggers to Check First
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm sm:text-base text-body-text dark:text-[#c4d4be]">
                <p>&bull; <strong>Dry Winter Air &amp; Hot Water:</strong> Long steaming showers strip away helpful skin oils fast.</p>
                <p>&bull; <strong>Perfumed Soaps &amp; Detergents:</strong> Strong scents and fabric softeners leave stingy residue on clothes.</p>
                <p>&bull; <strong>Wool &amp; Rough Synthetic Fabrics:</strong> Scratchy fibers trap sweat and rub sensitive creases.</p>
                <p>&bull; <strong>High Stress &amp; Poor Sleep:</strong> Mental tension raises itch signals. Explore our <Link href="/treatments/stress-burnout" className="text-brand underline hover:text-brand-dark">stress care</Link> and <Link href="/treatments/sleep-disorders" className="text-brand underline hover:text-brand-dark">sleep support</Link> guides.</p>
              </div>
            </div>

            {/* Infection Warning Box */}
            <div className="p-6 sm:p-8 rounded-2xl bg-red-500/10 dark:bg-red-950/30 border-2 border-red-500/80 dark:border-red-600 space-y-3">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-red-600 text-white shrink-0">
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-red-950 dark:text-red-100 font-display">
                  When Eczema Needs Prompt In-Person Medical Care
                </h3>
              </div>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Open scratch marks let skin germs settle in. Visit a clinic quickly if patches ooze thick yellow pus, grow golden crusts, feel very hot, or bring a fever.
              </p>
              <p className="text-base sm:text-lg text-red-950 dark:text-red-200 leading-relaxed font-normal">
                Urgent care is also needed if painful blisters pop up near your eyes or spread across your body within a day.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 5: HOW HOMEOPATHY HELPS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-6">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Personal Case Taking</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                How Eczema Treatment in Homeopathy Works
              </h2>
            </div>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Eczema treatment in homeopathy looks closely at how your body behaves as a whole. Two people with eczema on their hands may still need very different remedies.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              A doctor asks whether itching burns like nettles, improves with warm water, or worsens every winter. They also check your digestion, <Link href="/treatments/food-allergies" className="text-brand underline hover:text-brand-dark">food sensitivities</Link>, stress habits, and sleep cycle.
            </p>

            <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
              Homeopathy relies on mild oral doses taken inside the mouth rather than heavy steroid creams. For deeper reading, visit our{" "}
              <Link href="/blog/skin-allergies-eczema-homeopathy" className="text-brand underline hover:text-brand-dark font-semibold">
                skin allergies and eczema article
              </Link>
              .
            </p>

            <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs space-y-3">
              <h3 className="font-bold text-ink dark:text-white text-lg font-display flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand" />
                Honest Guidance on Steroid Creams &amp; Flare Safety
              </h3>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Never throw away strong prescribed steroid creams overnight when beginning homeopathic care. Sudden stops can shock skin into severe rebound flares.
              </p>
              <p className="text-sm sm:text-base text-body-text dark:text-[#aebba8] leading-relaxed">
                Keep using thick plain moisturizers daily, and let your doctor plan any slow reduction safely as your skin settles.
              </p>
            </div>
          </div>
        </section>

        {/* ================= SECTION 6: DAILY SKIN PROTECTION GUIDES (WITH PHOTOS) ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Daily Skin Habits</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Simple Everyday Routine to Calm Eczema Skin
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                No remedy works alone if harsh soap strips your skin every morning. Pairing gentle skin care with your plan protects your comfort faster.
              </p>
            </div>

            {/* Routine 1: Soak and Seal */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  SKIN HABIT 1
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  The 3-Minute Moisturizing Rule
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Water dries out skin only when left to evaporate into dry room air. Locking water in right after bathing repairs the barrier every day.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be]">
                  <p>&bull; <strong>Take short lukewarm showers:</strong> Keep baths under 10 minutes with warm, never hot, water.</p>
                  <p>&bull; <strong>Pat dry gently:</strong> Press a soft cotton towel against wet skin instead of rubbing hard.</p>
                  <p>&bull; <strong>Seal within 3 minutes:</strong> Smooth on a thick fragrance-free cream or ointment while skin still feels damp.</p>
                  <p>&bull; <strong>Skip harsh scented bars:</strong> Use gentle soap-free washes only on areas that truly need cleaning.</p>
                </div>

                <div className="lg:col-span-5">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/eczema/eczema-gentle-moisturizing-skincare-routine.jpg"
                      alt="Applying thick fragrance-free moisturizer onto dry forearm skin for daily eczema skin barrier relief"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Applying a plain, fragrance-free moisturizer right after bathing helps seal moisture inside dry skin.
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>

            {/* Routine 2: Clothes & Calm Kitchen Choices */}
            <div className="bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-brand/10 text-brand dark:bg-brand/20">
                  SKIN HABIT 2
                </span>
                <h3 className="text-2xl font-bold text-ink dark:text-white font-display">
                  Breathable Cotton Clothes and Calm Food Habits
                </h3>
                <p className="text-base text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                  Trapped sweat and irritating laundry soaps keep patches angry all day. Simple cloth and hydration choices let skin breathe smoothly.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 order-2 lg:order-1">
                  <figure className="rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] shadow-card-premium bg-bg-soft/40 relative">
                    <Image
                      src="/treatments/eczema/eczema-trigger-free-cotton-hydration-care.jpg"
                      alt="Soft organic cotton shirts next to water, oats, fresh cucumber, and berries for trigger-free eczema care"
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover"
                    />
                    <figcaption className="p-2.5 text-xs text-muted-text dark:text-[#7f997c] text-center bg-white dark:bg-[#121c12] border-t border-line-custom dark:border-[#1d2a1a]">
                      Breathable soft cotton fabrics and simple whole foods reduce daily friction and flare triggers.
                    </figcaption>
                  </figure>
                </div>

                <div className="lg:col-span-7 space-y-3 text-base text-body-text dark:text-[#c4d4be] order-1 lg:order-2">
                  <p>&bull; <strong>Wear soft 100% cotton:</strong> Loose cotton shirts prevent sweat buildup and friction against itchy elbows.</p>
                  <p>&bull; <strong>Rinse clothes twice:</strong> Extra rinsing clears leftover detergent out of pillowcases and vests.</p>
                  <p>&bull; <strong>Keep fingernails trimmed short:</strong> Short smooth nails protect broken skin if you scratch in your sleep.</p>
                  <p>&bull; <strong>Eat fresh hydrating meals:</strong> Plain water, oats, cucumbers, and berries support skin repair without heavy sugar spikes.</p>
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
                How Online Eczema Care Works at VitaHomeo
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Getting steady advice for stubborn skin patches is easy online. You can share clear skin photos and speak with a verified doctor from home.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">01</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Pick Your Doctor</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Check verified degrees, council registration numbers, and experience in skin care.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">02</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Book via WhatsApp</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Message our desk and choose an audio or video time slot that fits your schedule.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">03</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Share Rash Photos</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Show daylight photos of dry patches, past creams, and allergy notes during your call.
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[#F8FAF7] dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="w-8 h-8 rounded-full bg-brand/10 text-brand font-bold flex items-center justify-center text-xs">04</span>
                <h3 className="font-bold text-ink dark:text-white text-base font-display">Follow-Up Care</h3>
                <p className="text-xs sm:text-sm text-body-text dark:text-[#aebba8]">
                  Receive your digital prescription, barrier care guide, and follow-up review dates.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================= SECTION 8: MEET OUR DOCTORS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-[#F8FAF7] dark:bg-[#0e1a0d]/30 border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-8">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Verified Skin &amp; Chronic Care Doctors</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Meet Our Verified Practitioners
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                All doctors on VitaHomeo pass identity and registration checks. Learn about our{" "}
                <Link href="/about" className="text-brand underline hover:text-brand-dark font-semibold">vetting standards</Link> or explore each doctor&apos;s full background below.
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
                          alt={`${doc.name}, verified practitioner for eczema consultation at VitaHomeo`}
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
                        `Hi VitaHomeo! I would like to book a consultation with ${doc.name} for eczema treatment in homeopathy.`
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

        {/* ================= SECTION 9: FREQUENTLY ASKED QUESTIONS ================= */}
        <section className="max-w-6xl mx-auto px-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[32px] p-8 sm:p-12 lg:p-16 space-y-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand uppercase tracking-widest">Questions &amp; Answers</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink dark:text-white font-display">
                Frequently Asked Questions About Eczema Care
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Clear answers to common questions about eczema treatment in homeopathy, steroid creams, food triggers, and gentle skin care:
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
                Explore Connected Skin &amp; Allergy Conditions
              </h2>
              <p className="text-base sm:text-lg text-body-text dark:text-[#c4d4be] leading-relaxed font-normal">
                Sensitive skin often overlaps with nasal allergies, food sensitivities, and stress. Read these related VitaHomeo pages:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <Link
                href="/treatments/psoriasis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Psoriasis Care
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Compare scaly plaques with dry eczema patches and see how constitutional skin care helps.
                </p>
              </Link>

              <Link
                href="/treatments/urticaria"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Skin Allergies</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Urticaria (Hives)
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Understand sudden raised itchy welts triggered by temperature, stress, or food.
                </p>
              </Link>

              <Link
                href="/treatments/allergic-rhinitis"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Allergy Link</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Allergic Rhinitis
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Many people with atopic skin also deal with morning sneezing and dust allergy.
                </p>
              </Link>

              <Link
                href="/treatments/food-allergies"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Diet Triggers</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Food Allergies Support
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Learn how tracking dairy, nut, or egg reactions helps calm sensitive skin.
                </p>
              </Link>

              <Link
                href="/arthritis-care-treatment-in-homeopathy"
                className="p-6 rounded-2xl bg-white dark:bg-[#141e14] border border-line-custom dark:border-[#1d2a1a] shadow-xs hover:border-brand/40 transition-all group space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand uppercase">Chronic Care</span>
                  <ArrowRight className="w-4 h-4 text-muted-text group-hover:text-brand group-hover:translate-x-1 transition-all" />
                </div>
                <h3 className="font-bold text-ink dark:text-white text-lg font-display group-hover:text-brand transition-colors">
                  Arthritis Care in Homeopathy
                </h3>
                <p className="text-sm text-body-text dark:text-[#aebba8]">
                  Read plain answers on chronic joint stiffness, mobility, and daily anti-inflammatory habits.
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
                  Explore skin, respiratory, women&apos;s health, and digestive guides on VitaHomeo.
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
                    href="https://www.niams.nih.gov/health-topics/atopic-dermatitis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    NIH National Institute of Arthritis and Musculoskeletal and Skin Diseases (NIAMS): Atopic Dermatitis
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.nhs.uk/conditions/atopic-eczema/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-brand underline decoration-brand/30"
                  >
                    UK National Health Service (NHS): Atopic Eczema Symptoms, Triggers and Skin Care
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
                Take a Calm Step Towards Healthier, Less Itchy Skin
              </h2>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                Managing eczema starts with daily barrier care, avoiding known irritants, and getting steady medical advice you can trust.
              </p>

              <p className="text-base sm:text-lg text-white/90 leading-relaxed font-normal">
                If you want to explore eczema treatment in homeopathy for personal constitutional care, book an online visit with a verified VitaHomeo doctor.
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
              This guide gives general skin health education and does not replace an in-person doctor visit. Do not stop prescribed steroid creams suddenly, and seek quick clinic care if eczema skin starts oozing pus or brings a fever.
            </p>
            <div className="pt-2 border-t border-line-custom/60 dark:border-[#1d2a1a] flex flex-wrap items-center justify-between gap-3 text-xs text-muted-text dark:text-[#7f997c]">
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

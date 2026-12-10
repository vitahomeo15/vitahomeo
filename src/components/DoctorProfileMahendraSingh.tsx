"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Stethoscope,
  Star,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  Calendar,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Video,
  HeartHandshake,
  GraduationCap,
  Building,
  CheckCircle2,
  Activity,
  Apple
} from "lucide-react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface Review {
  name: string;
  rating: number;
  date: string;
  condition: string;
  comment: string;
  verified: boolean;
}

const WHATSAPP_NUMBER = "917765991145";

interface DoctorProfileMahendraSinghProps {
  doctor: {
    id?: string;
    slug?: string;
    name: string;
    degree: string;
    experience?: string;
    location: string;
    specialty: string;
    bio: string;
    fee?: string;
    timing?: string;
    days?: string;
    image: string;
    expertise?: string[];
    registration_number?: string;
    registration_authority?: string;
    verification_status?: "pending" | "under_review" | "verified" | "rejected";
    consultation_type?: string;
    clinic_address?: string;
  };
}

export default function DoctorProfileMahendraSingh({ doctor }: DoctorProfileMahendraSinghProps) {
  const [selectedMode, setSelectedMode] = useState<"video" | "audio" | "clinic">("video");
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<"early_morning" | "morning" | "evening">("early_morning");
  const [selectedSlot, setSelectedSlot] = useState("06:30 AM");

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [reviews, setReviews] = useState<Review[]>([]);
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    condition: "",
    comment: ""
  });
  const [reviewErrors, setReviewErrors] = useState<Record<string, string>>({});
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState(false);

  const generateDates = () => {
    const list = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const dayName = i === 0 ? "Today" : i === 1 ? "Tomorrow" : d.toLocaleDateString("en-US", { weekday: "short" });
      const dateNum = d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      const fullDate = d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
      list.push({ dayName, dateNum, fullDate });
    }
    return list;
  };
  const bookingDates = generateDates();

  const earlyMorningSlots = ["06:30 AM", "07:30 AM", "08:30 AM"];
  const morningSlots = ["09:30 AM", "10:30 AM", "11:30 AM"];
  const eveningSlots = ["05:00 PM", "06:30 PM", "08:00 PM"];

  const activeSlots =
    selectedPeriod === "early_morning"
      ? earlyMorningSlots
      : selectedPeriod === "morning"
      ? morningSlots
      : eveningSlots;

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const selectedDateObj = bookingDates[selectedDateIndex];
  const modeLabel =
    selectedMode === "video"
      ? "Online Video Consultation"
      : selectedMode === "audio"
      ? "Online Audio Consultation"
      : "In-Clinic Consultation (Janta Homoeo Hall, Ayodhya)";

  const periodLabel =
    selectedPeriod === "early_morning"
      ? "Early Morning (6am - 9am)"
      : selectedPeriod === "morning"
      ? "Daytime Flexible (9am - 12pm)"
      : "Evening Flexible (5pm - 8:30pm)";

  const whatsappBookingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi VitaHomeo! I'd like to book a ${modeLabel} with ${doctor.name} on ${selectedDateObj.dayName} (${selectedDateObj.dateNum}) during ${periodLabel} at ${selectedSlot}. Please confirm availability.`
  )}`;

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};

    if (!newReview.name.trim()) errors.name = "Your name is required";
    if (!newReview.comment.trim()) errors.comment = "Review content is required";
    if (newReview.comment.trim().length < 10) errors.comment = "Review must be at least 10 characters";

    if (Object.keys(errors).length > 0) {
      setReviewErrors(errors);
      return;
    }

    const reviewToAdd: Review = {
      name: newReview.name,
      rating: newReview.rating,
      date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
      condition: newReview.condition.trim() ? newReview.condition.trim() : "Constitutional Care",
      comment: newReview.comment,
      verified: true
    };

    setReviews((prev) => [reviewToAdd, ...prev]);
    setNewReview({ name: "", rating: 5, condition: "", comment: "" });
    setReviewSubmitSuccess(true);
    setTimeout(() => setReviewSubmitSuccess(false), 5000);
  };

  const averageRating =
    reviews.length > 0
      ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
      : "0.0";

  const structuredExpertise = [
    {
      title: "Chronic Disorders & General Practice",
      desc: "Long-term constitutional case evaluation and individualized prescribing across persistent lifestyle and recurring health concerns.",
      icon: Award
    },
    {
      title: "Homoeopathic Diet & Nutrition Guidance",
      desc: "Integrated dietary and nutrition counseling alongside homeopathic remedies to support steady metabolism, gut comfort, and daily recovery.",
      icon: Apple
    },
    {
      title: "Pediatrics & Child Counselling",
      desc: "Gentle homeopathic care and pediatric medical counseling focused on childhood immunity, allergies, and growth milestones.",
      icon: HeartHandshake
    },
    {
      title: "Dermatology & Respiratory Care",
      desc: "Structured assessment for chronic skin conditions, seasonal allergies, sinus sensitivity, and persistent breathing complaints.",
      icon: Sparkles
    },
    {
      title: "Gastroenterology & Digestive Health",
      desc: "Support for hyperacidity, sluggish digestion, chronic constipation, IBS-like discomfort, and food-related gastric sensitivities.",
      icon: Activity
    },
    {
      title: "Women's Health & Holistic Consults",
      desc: "Respectful individualized consultations addressing hormonal balance, cycle comfort, nutritional gaps, and overall wellbeing.",
      icon: Stethoscope
    }
  ];

  const keyCompetencies = [
    "25 Years of Clinical Homoeopathic Experience (Since 2002)",
    "Homoeopathic Consultation Combined with Diet & Nutrition Advice",
    "Medical & Pediatric Counselling for Growing Children",
    "Detailed Constitutional Case-Taking & Follow-Up Planning",
    "Chronic Skin, Respiratory & Digestive Management",
    "Women's Health & Family General Practice Support",
    "Clear Bilingual Consultations in Hindi & English",
    "Both In-Clinic (Ayodhya) & Online Teleconsultation Access"
  ];

  const faqs = [
    {
      q: "How can I book an online or in-clinic appointment with Dr. Mahendra Kumar Singh?",
      a: "Select Video Call, Audio Call, or Clinic (Ayodhya) in the booking panel, pick a convenient date and time slot—including his dedicated Early Morning (6am - 9am) window or flexible daytime slots—and tap 'Book on WhatsApp' to confirm with our desk."
    },
    {
      q: "Where is Dr. Mahendra Kumar Singh's clinic located?",
      a: "He practices at Janta Homoeo Hall, 744/2, Near Raiganj Jain Mandir, Ayodhya (224123), Uttar Pradesh, and also sees patients online across India via secure video and audio consultations."
    },
    {
      q: "What are Dr. Mahendra Kumar Singh's qualifications and registration details?",
      a: "He earned his BHMS degree in 2002 from Govt. L.B.S. Homoeopathic Medical College and Hospital, Prayagraj, following a B.Sc. (1997) from Dr. R.M.L. University, Faizabad. He holds Uttar Pradesh Registration No. H-25958."
    },
    {
      q: "Does he also guide patients on diet and nutrition?",
      a: "Yes. Dr. Singh combines homoeopathic prescribing with practical diet and nutrition counselling, helping patients align everyday meals with gut, skin, metabolic, and chronic health goals."
    },
    {
      q: "What health concerns does Dr. Mahendra Kumar Singh focus on?",
      a: "With 25 years of experience since 2002, his practice spans chronic disorders, pediatrics and pediatric counselling, dermatology, respiratory conditions, gastroenterology, women's health, and general family care."
    },
    {
      q: "Which languages are available during consultation?",
      a: "Dr. Mahendra Kumar Singh conducts consultations comfortably in both Hindi and English."
    }
  ];

  return (
    <div className="relative">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* ========================================================
            LEFT COLUMN: FULL DOCTOR PROFILE (8 of 12 cols on desktop)
            ======================================================== */}
        <div className="lg:col-span-8 space-y-8">

          {/* SECTION 1: DOCTOR HERO SECTION */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm relative overflow-hidden transition-all">
            <div className="absolute top-0 right-0 w-44 h-44 bg-brand/10 dark:bg-brand/5 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col sm:flex-row gap-6 items-start">

              {/* Doctor Avatar with Active Badge */}
              <div className="relative flex-shrink-0 mx-auto sm:mx-0">
                <div className="w-32 h-32 md:w-36 md:h-36 rounded-[22px] overflow-hidden border-2 border-line-custom dark:border-[#1d2a1a] shadow-md bg-bg-soft">
                  <Image
                    src={doctor.image}
                    alt={doctor.name}
                    width={144}
                    height={144}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-2 sm:translate-x-0 bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] shadow-sm px-2.5 py-0.5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-ink dark:text-white uppercase tracking-wider">Online &amp; In-Clinic</span>
                </div>
              </div>

              {/* Core Hero Info */}
              <div className="flex-1 space-y-3 text-center sm:text-left">

                {/* Verified badge & Experience badge */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[11px] font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 border border-brand/20">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" /> Verified Specialist
                  </span>
                  <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full flex items-center gap-1 border border-amber-500/20">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>25+ Yrs Experience &bull; Diet &amp; Nutrition Consultant</span>
                  </span>
                </div>

                {/* Doctor Name & Degree */}
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-ink dark:text-white leading-tight font-display tracking-tight">
                    {doctor.name}
                  </h1>
                  <p className="text-xs md:text-sm font-extrabold text-brand uppercase tracking-wider mt-1">
                    BHMS (Prayagraj), B.Sc. &bull; Senior Homoeopathic &amp; Nutrition Consultant
                  </p>
                </div>

                {/* Key metadata pills */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-4 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
                    <span>Reg. No. H-25958 (Uttar Pradesh)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand shrink-0" />
                    <span>Janta Homoeo Hall, Ayodhya &amp; Online (All India)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#0ea98b] shrink-0" />
                    <span>Hindi, English</span>
                  </div>
                </div>

                {/* Hero CTAs */}
                <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-3">
                  <a
                    href="#booking-card"
                    className="px-5 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold flex items-center gap-2 shadow-sm transition-all"
                  >
                    <Calendar className="w-4 h-4" /> Book Appointment
                  </a>
                  <a
                    href="#credentials-clinic"
                    className="px-5 py-2.5 rounded-xl bg-bg-soft dark:bg-[#162315] hover:bg-brand/10 text-ink dark:text-white border border-line-custom dark:border-[#1d2a1a] text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-brand" /> View Credentials &amp; Clinic
                  </a>
                </div>

              </div>
            </div>
          </div>

          {/* SECTION 2: PROFESSIONAL BIO */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <BookOpen className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Professional Profile &amp; Approach</h2>
            </div>

            <div className="text-sm text-body-text dark:text-[#aebba8] leading-relaxed font-semibold space-y-3">
              <p>
                Dr. Mahendra Kumar Singh is a Senior Homoeopathic Physician and Diet and Nutrition Consultant bringing 25 years of dedicated clinical practice since February 2002. After earning his B.Sc. from Dr. R.M.L. University, Faizabad (1997), he completed his BHMS degree at Govt. L.B.S. Homoeopathic Medical College and Hospital, Prayagraj (2002).
              </p>
              <p>
                Practicing at Janta Homoeo Hall in Raiganj, Ayodhya, as well as consulting patients online across India, Dr. Singh combines careful homeopathic case-taking with practical diet and nutrition counseling. His work covers chronic disorders, pediatrics and pediatric counseling, dermatology, respiratory conditions, gastroenterology, women&apos;s health, and general practice.
              </p>
              <p>
                With a steady focus on clear patient communication and nutritional awareness alongside individualized prescribing, he supports both early-morning consultations (6:00 AM to 9:00 AM) and flexible full-day teleconsultation scheduling.
              </p>
            </div>
          </div>

          {/* SECTION 3: CONSULTATION & CLINIC DETAILS */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <Stethoscope className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Consultation &amp; Practice Details</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Clinical Experience
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">25+ Years Practice (Since 2002)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Homoeopathic Physician at Janta Homoeo Hall, Ayodhya</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Preferred Consultation Hours
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Early Morning (6:00 AM – 9:00 AM)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Primary morning window with Full-Day flexible slot support</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Consultation Modes
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Online Video / Audio &amp; In-Clinic (Ayodhya)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Private teleconsultations plus local clinic visits</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Languages Spoken
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Hindi, English</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Patient-friendly bilingual case discussion &amp; diet notes</p>
              </div>
            </div>
          </div>

          {/* SECTION 4: AREAS OF CLINICAL INTEREST */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <Sparkles className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Areas of Clinical Interest &amp; Expertise</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {structuredExpertise.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-bg-soft/40 dark:bg-[#162315]/40 hover:border-brand/30 hover:shadow-xs transition-all flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-1.5">
                      <div className="w-9 h-9 rounded-xl bg-brand/10 text-brand flex items-center justify-center mb-2">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-black text-ink dark:text-white">{item.title}</h3>
                      <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-medium">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: EDUCATION, REGISTRATION & CLINIC AFFILIATION */}
          <div id="credentials-clinic" className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <GraduationCap className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Academic Background, Registration &amp; Clinic</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">Bachelor of Homoeopathic Medicine &amp; Surgery (BHMS)</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Govt. L.B.S. Homoeopathic Medical College and Hospital, Prayagraj, Uttar Pradesh
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full self-start sm:self-auto shrink-0">
                  2002
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">Bachelor of Science (B.Sc.)</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Dr. R.M.L. University, Faizabad, Uttar Pradesh
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full self-start sm:self-auto shrink-0">
                  1997
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">Statutory Medical Registration</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Registration Number: H-25958 &bull; Uttar Pradesh State Homoeopathic Registration
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-white dark:bg-[#101c0f] border border-brand/30 px-3 py-1 rounded-full self-start sm:self-auto shrink-0">
                  Verified Reg.
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] space-y-1.5">
                <div className="flex items-center gap-2 text-ink dark:text-white font-bold text-sm">
                  <Building className="w-4 h-4 text-brand" />
                  <span>In-Clinic Practice: Janta Homoeo Hall, Ayodhya</span>
                </div>
                <p className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                  744/2, Near Raiganj Jain Mandir, Ayodhya, 224123, Uttar Pradesh, India.
                </p>
              </div>

              <div className="pt-2 space-y-2">
                <h3 className="text-xs font-black text-ink dark:text-white uppercase tracking-wider">Professional Competencies</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-body-text dark:text-[#aebba8] font-medium">
                  {keyCompetencies.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 6: FAQS */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Frequently Asked Questions</h2>
              <p className="text-xs text-muted-text dark:text-[#71806c] mt-0.5 font-bold">Everything you need to know about consulting Dr. Mahendra Kumar Singh</p>
            </div>

            <div className="space-y-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-line-custom dark:border-[#1d2a1a] rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="w-full text-left p-4.5 flex items-center justify-between gap-3 hover:bg-bg-soft/50 dark:hover:bg-[#162315]/40 transition-colors"
                    >
                      <span className="text-xs md:text-sm font-bold text-ink dark:text-white">{faq.q}</span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-brand shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-muted-text dark:text-[#71806c] shrink-0" />
                      )}
                    </button>
                    {isOpen && (
                      <div className="p-4.5 pt-0 text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-semibold border-t border-line-custom/30 dark:border-[#1d2a1a]/30">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* SECTION 7: PATIENT REVIEWS */}
          <div id="reviews" className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="flex items-center justify-between border-b border-line-custom dark:border-[#1d2a1a] pb-4">
              <div>
                <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Patient Reviews</h2>
                <p className="text-xs text-muted-text dark:text-[#71806c] mt-0.5 font-bold">Feedback from verified consultations</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-muted-text dark:text-[#71806c] italic block">
                  {reviews.length > 0 ? `${averageRating} ★ (${reviews.length} reviews)` : "No reviews yet"}
                </span>
              </div>
            </div>

            <form onSubmit={handleReviewSubmit} className="p-5 rounded-2xl bg-bg-soft dark:bg-[#162315]/50 border border-line-custom dark:border-[#1d2a1a] space-y-4">
              <h3 className="text-sm font-extrabold text-ink dark:text-white">Write a Review</h3>

              {reviewSubmitSuccess && (
                <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/30 rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-500 shrink-0" />
                  <span className="text-xs text-emerald-800 dark:text-emerald-300 font-bold">Your review has been submitted!</span>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-ink dark:text-white uppercase tracking-wider block mb-1">Your Name</label>
                  <input
                    type="text"
                    value={newReview.name}
                    onChange={(e) => {
                      setNewReview({ ...newReview, name: e.target.value });
                      if (reviewErrors.name) setReviewErrors({ ...reviewErrors, name: "" });
                    }}
                    placeholder="e.g. Rajesh V."
                    className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] text-xs font-semibold text-ink dark:text-white"
                  />
                  {reviewErrors.name && <span className="text-[10px] text-red-500 font-bold">{reviewErrors.name}</span>}
                </div>

                <div>
                  <label className="text-[10px] font-bold text-ink dark:text-white uppercase tracking-wider block mb-1">Condition (Optional)</label>
                  <input
                    type="text"
                    value={newReview.condition}
                    onChange={(e) => setNewReview({ ...newReview, condition: e.target.value })}
                    placeholder="e.g. Acidity, Skin Allergy, Pediatric Care"
                    className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] text-xs font-semibold text-ink dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-ink dark:text-white uppercase tracking-wider block mb-1">Your Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: star })}
                      className="p-1 hover:scale-110 transition-transform"
                    >
                      <Star className={`w-5 h-5 ${star <= newReview.rating ? "fill-amber-400 text-amber-400" : "text-gray-300 dark:text-gray-600"}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-ink dark:text-white uppercase tracking-wider block mb-1">Your Feedback</label>
                <textarea
                  rows={3}
                  value={newReview.comment}
                  onChange={(e) => {
                    setNewReview({ ...newReview, comment: e.target.value });
                    if (reviewErrors.comment) setReviewErrors({ ...reviewErrors, comment: "" });
                  }}
                  placeholder="Share details of your consultation experience..."
                  className="w-full p-3.5 rounded-xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] text-xs font-semibold text-ink dark:text-white"
                />
                {reviewErrors.comment && <span className="text-[10px] text-red-500 font-bold">{reviewErrors.comment}</span>}
              </div>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-bold transition-all shadow-sm"
              >
                Submit Review
              </button>
            </form>

            {reviews.length > 0 && (
              <div className="space-y-3 pt-2">
                {reviews.map((rev, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30 dark:bg-[#162315]/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-ink dark:text-white">{rev.name}</span>
                      <div className="flex">
                        {[...Array(rev.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <span className="text-[10px] text-brand font-bold block">{rev.condition}</span>
                    <p className="text-xs text-body-text dark:text-[#aebba8] font-medium">{rev.comment}</p>
                    <span className="text-[10px] text-muted-text dark:text-[#71806c] block">{rev.date}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* ========================================================
            RIGHT COLUMN: STICKY BOOKING WIDGET (4 of 12 cols on desktop)
            ======================================================== */}
        <div id="booking-card" className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 shadow-sm space-y-5">

            {/* Header: Pricing */}
            <div className="flex items-center justify-between border-b border-line-custom dark:border-[#1d2a1a] pb-4">
              <div>
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">Consultation Fee</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-2xl font-black text-ink dark:text-white">₹{doctor.fee || "999"}</span>
                  <span className="text-xs text-muted-text dark:text-[#71806c] font-semibold">/ session</span>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-bold uppercase tracking-wider">
                Online / Clinic
              </span>
            </div>

            {/* Consultation Mode Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                1. Select Consultation Mode
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedMode("video")}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                    selectedMode === "video"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <Video className="w-4 h-4" /> Video
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode("audio")}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                    selectedMode === "audio"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <Phone className="w-4 h-4" /> Audio
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode("clinic")}
                  className={`p-2.5 rounded-xl border text-[11px] font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                    selectedMode === "clinic"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <Building className="w-4 h-4" /> Clinic
                </button>
              </div>
            </div>

            {/* Date Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                2. Select Date
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {bookingDates.slice(0, 4).map((d, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedDateIndex(idx)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      selectedDateIndex === idx
                        ? "border-brand bg-brand text-white shadow-xs"
                        : "border-line-custom dark:border-[#1d2a1a] bg-bg-soft/40 dark:bg-[#162315]/40 text-ink dark:text-white hover:border-brand/40"
                    }`}
                  >
                    <span className="block text-[10px] font-semibold opacity-85">{d.dayName}</span>
                    <span className="block text-xs font-black">{d.dateNum}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Period Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                3. Preferred Period (Full-Day Available)
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("early_morning");
                    setSelectedSlot("06:30 AM");
                  }}
                  className={`py-2 px-1.5 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "early_morning"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Early AM</span>
                  <span className="block text-[9px] opacity-75 font-normal">6am–9am</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("morning");
                    setSelectedSlot("09:30 AM");
                  }}
                  className={`py-2 px-1.5 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "morning"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Morning</span>
                  <span className="block text-[9px] opacity-75 font-normal">9am–12pm</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("evening");
                    setSelectedSlot("05:00 PM");
                  }}
                  className={`py-2 px-1.5 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "evening"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Evening</span>
                  <span className="block text-[9px] opacity-75 font-normal">5pm–8:30pm</span>
                </button>
              </div>
            </div>

            {/* Time Slot Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                4. Select Time Slot
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                {activeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-1 rounded-xl border text-[11px] font-bold transition-all ${
                      selectedSlot === slot
                        ? "border-brand bg-brand text-white shadow-xs"
                        : "border-line-custom dark:border-[#1d2a1a] text-ink dark:text-white hover:border-brand/40"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            {/* Book Now Button via WhatsApp */}
            <a
              href={whatsappBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  source: "doctor_profile",
                  doctorSlug: "dr-mahendra-kumar-singh",
                  doctorName: doctor.name,
                  fee: doctor.fee || "999"
                })
              }
              className="w-full py-3.5 px-4 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-black flex items-center justify-center gap-2 shadow-button-premium transition-all hover:scale-[1.01]"
            >
              <MessageCircle className="w-4.5 h-4.5" /> Book on WhatsApp
            </a>

            {/* Trust Points */}
            <div className="pt-2 border-t border-line-custom dark:border-[#1d2a1a] space-y-2 text-[11px] text-body-text dark:text-[#aebba8] font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>25+ years clinical experience &bull; BHMS, B.Sc.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Homoeopathic prescribing + diet &amp; nutrition guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Early morning slots &amp; in-clinic Ayodhya access</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

function Phone({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

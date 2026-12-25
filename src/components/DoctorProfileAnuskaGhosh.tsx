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
  Briefcase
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

interface DoctorProfileAnuskaGhoshProps {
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

export default function DoctorProfileAnuskaGhosh({ doctor }: DoctorProfileAnuskaGhoshProps) {
  const [selectedMode, setSelectedMode] = useState<"video" | "audio" | "clinic">("video");
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<"afternoon" | "night" | "morning">("afternoon");
  const [selectedSlot, setSelectedSlot] = useState("01:00 PM");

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

  const morningSlots = ["09:30 AM", "10:30 AM", "11:30 AM"];
  const afternoonSlots = ["12:30 PM", "01:00 PM", "02:30 PM", "03:30 PM"];
  const nightSlots = ["08:30 PM", "09:30 PM", "10:30 PM"];

  const activeSlots =
    selectedPeriod === "afternoon"
      ? afternoonSlots
      : selectedPeriod === "night"
      ? nightSlots
      : morningSlots;

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const selectedDateObj = bookingDates[selectedDateIndex];
  const modeLabel =
    selectedMode === "video"
      ? "Online Video Consultation"
      : selectedMode === "audio"
      ? "Online Audio Consultation"
      : "In-Clinic Consultation (Ghosh Clinic, Kolkata)";

  const periodLabel =
    selectedPeriod === "afternoon"
      ? "Afternoon (12pm - 4pm)"
      : selectedPeriod === "night"
      ? "Night (8pm - 11pm)"
      : "Morning (9am - 12pm)";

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
      title: "Chronic Disorders & Long-Term Care",
      desc: "Structured clinical assessment, diagnosis, and individualized disease management for persistent health conditions.",
      icon: Activity
    },
    {
      title: "Women's Health & Hormonal Balance",
      desc: "Patient-centered homeopathic consultations supporting menstrual comfort, PCOS/PCOD, and overall reproductive wellness.",
      icon: HeartHandshake
    },
    {
      title: "Dermatology & Skin Concerns",
      desc: "Gentle constitutional support for recurrent skin flare-ups, eczema, acne, allergies, and scalp sensitivity.",
      icon: Sparkles
    },
    {
      title: "Pediatrics & Family Immunity",
      desc: "Compassionate care and active listening for recurring childhood colds, nutritional sensitivity, and preventive wellness.",
      icon: Stethoscope
    },
    {
      title: "Respiratory Conditions",
      desc: "Individualized management of seasonal allergies, sinus discomfort, bronchitis, and chronic respiratory reactivity.",
      icon: Award
    },
    {
      title: "Gastroenterology & Preventive Health",
      desc: "Careful evaluation of acidity, bloating, bowel irregularity, and preventive daily lifestyle support.",
      icon: BookOpen
    }
  ];

  const keyCompetencies = [
    "Clinical Consultation & Patient-Centred Care",
    "Structured Patient Assessment & Diagnosis",
    "Long-Term Disease Management & Preventive Healthcare",
    "Medical & Homoeopathic Medicinal Prescribing",
    "Clear Patient Communication & Active Listening",
    "Healthcare & Hospital Administration (MBA, Pursuing)",
    "Multilingual Consultations (English, Bengali, Hindi)",
    "Personal Practice at Ghosh Clinic, Kolkata"
  ];

  const faqs = [
    {
      q: "How can I book an online or in-clinic consultation with Dr. Anuska Ghosh?",
      a: "Select Video Call, Audio Call, or Clinic (Ghosh Clinic, Kolkata) in the booking panel, choose your preferred date and Afternoon (12pm–4pm), Night (8pm–11pm), or Morning (9am–12pm) slot, and tap 'Book on WhatsApp' to confirm."
    },
    {
      q: "Where does Dr. Anuska Ghosh practice in person?",
      a: "Dr. Anuska Ghosh operates her personal practice at Ghosh Clinic in Kolkata, West Bengal, and serves as a Consulting Physician with Riddhi Seva Kendra, Aloka Medicare Pvt. Ltd. (Polyclinic & Diagnostic Centre), and Accord Healthcare."
    },
    {
      q: "What are Dr. Anuska Ghosh's qualifications and registration details?",
      a: "She holds a BHMS degree from Pratap Chandra Memorial Homoeopathic Hospital & College under The West Bengal University of Health Sciences (WBUHS) and is pursuing an MBA in Healthcare & Hospital Administration from Manipal Academy of Higher Education. She is registered with the West Bengal Council of Homoeopathy (Reg. No. 34602)."
    },
    {
      q: "Which languages does Dr. Anuska Ghosh speak during consultations?",
      a: "She speaks English, Bengali, and Hindi fluently, allowing patients from Kolkata, West Bengal, and across India to explain symptoms comfortably."
    },
    {
      q: "What clinical conditions does Dr. Anuska Ghosh manage?",
      a: "Her clinical areas include chronic disorders, pediatrics, dermatology, respiratory conditions, gastroenterology, women's health, and preventive family healthcare."
    },
    {
      q: "What consultation hours are available with Dr. Anuska Ghosh?",
      a: "Online consultations are available during Afternoon (12pm–4pm) and Night (8pm–11pm) slots, with additional Morning (9am–12pm) and Night (8pm–11pm) availability for clinic and scheduled sessions."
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
                    <span>2+ Yrs Experience &bull; BHMS (WBUHS)</span>
                  </span>
                </div>

                {/* Doctor Name & Degree */}
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-ink dark:text-white leading-tight font-display tracking-tight">
                    {doctor.name}
                  </h1>
                  <p className="text-xs md:text-sm font-extrabold text-brand uppercase tracking-wider mt-1">
                    BHMS (WBUHS) &bull; MBA Healthcare &amp; Hospital Administration (Pursuing)
                  </p>
                </div>

                {/* Key metadata pills */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-4 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-brand shrink-0" />
                    <span>Reg. No. 34602 (West Bengal Council of Homoeopathy)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand shrink-0" />
                    <span>Ghosh Clinic, Kolkata, West Bengal &amp; Online</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#0ea98b] shrink-0" />
                    <span>English, Bengali, Hindi</span>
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
                Dr. Anuska Ghosh is a qualified BHMS practitioner registered with the West Bengal Council of Homoeopathy (Reg. No. 34602). She completed her Bachelor of Homoeopathic Medicine &amp; Surgery (BHMS) at Pratap Chandra Memorial Homoeopathic Hospital &amp; College under The West Bengal University of Health Sciences (WBUHS) and is currently pursuing an MBA in Healthcare &amp; Hospital Administration at Manipal Academy of Higher Education.
              </p>
              <p>
                She operates her own practice at Ghosh Clinic in Kolkata alongside consulting physician roles at Riddhi Seva Kendra, Aloka Medicare Pvt. Ltd. (Polyclinic &amp; Diagnostic Centre), and Accord Healthcare. Her work combines attentive clinical assessment, disease diagnosis and management, preventive care, and clear communication with every patient.
              </p>
              <p>
                Her clinical practice spans chronic disorders, pediatrics, dermatology, respiratory conditions, gastroenterology, and women&apos;s health, supporting both in-clinic patients in Kolkata and online patients across India in English, Bengali, and Hindi.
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
                <span className="text-sm font-bold text-ink dark:text-white">2+ Years Active Practice</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Ghosh Clinic, Riddhi Seva Kendra, Aloka Medicare &amp; Accord Healthcare</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Consultation Hours
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Afternoon (12–4) &amp; Night (8–11)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Additional Morning (9am–12pm) &amp; Night (8pm–11pm) slots</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Consultation Modes
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">In-Clinic (Kolkata) &amp; Online (All India)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Video call, audio call, or personal clinic appointment</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Languages Spoken
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">English, Bengali, Hindi</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Empathetic, patient-centred communication &amp; active listening</p>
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

          {/* SECTION 5: EDUCATION, REGISTRATION & CLINICAL ROLES */}
          <div id="credentials-clinic" className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <GraduationCap className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Education, Registration &amp; Clinical Practice</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">MBA – Healthcare &amp; Hospital Administration</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Manipal Academy of Higher Education (MAHE)
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full self-start sm:self-auto shrink-0">
                  2025–2027 (Pursuing)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">Bachelor of Homoeopathic Medicine &amp; Surgery (BHMS)</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Pratap Chandra Memorial Homoeopathic Hospital &amp; College (WBUHS, Kolkata)
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full self-start sm:self-auto shrink-0">
                  2017–2024
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">Statutory Medical Registration</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">
                    Registration Number: 34602 &bull; West Bengal Council of Homoeopathy
                  </span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-white dark:bg-[#101c0f] border border-brand/30 px-3 py-1 rounded-full self-start sm:self-auto shrink-0">
                  Verified Reg.
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] space-y-2">
                <div className="flex items-center gap-2 text-ink dark:text-white font-bold text-sm">
                  <Briefcase className="w-4 h-4 text-brand" />
                  <span>Clinical Roles &amp; Hospital Experience</span>
                </div>
                <ul className="text-xs text-body-text dark:text-[#aebba8] font-medium space-y-1.5 list-disc list-inside">
                  <li><strong>Physician (Personal Practice)</strong> &mdash; Ghosh Clinic, Kolkata (Clinical consultation, assessment, disease management &amp; preventive care)</li>
                  <li><strong>Consulting Physician</strong> &mdash; Riddhi Seva Kendra (Sept 2024 – Present)</li>
                  <li><strong>Consulting Physician</strong> &mdash; Aloka Medicare Pvt. Ltd., Polyclinic &amp; Diagnostic Centre (Sept 2024 – Present)</li>
                  <li><strong>Consulting Physician</strong> &mdash; Accord Healthcare (Aug 2026 – Present)</li>
                </ul>
              </div>

              <div className="pt-2 space-y-2">
                <h3 className="text-xs font-black text-ink dark:text-white uppercase tracking-wider">Core Competencies</h3>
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
              <p className="text-xs text-muted-text dark:text-[#71806c] mt-0.5 font-bold">Everything you need to know about consulting Dr. Anuska Ghosh</p>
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
                    placeholder="e.g. Riya M."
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
                    placeholder="e.g. Skin Allergy, Gastritis, Women's Health"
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
                  <span className="text-2xl font-black text-ink dark:text-white">₹{doctor.fee || "499"}</span>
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
                3. Preferred Period
              </label>
              <div className="grid grid-cols-3 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("afternoon");
                    setSelectedSlot("01:00 PM");
                  }}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "afternoon"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Afternoon</span>
                  <span className="block text-[9px] opacity-75 font-normal">12pm–4pm</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("night");
                    setSelectedSlot("09:30 PM");
                  }}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "night"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Night</span>
                  <span className="block text-[9px] opacity-75 font-normal">8pm–11pm</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("morning");
                    setSelectedSlot("10:30 AM");
                  }}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "morning"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold text-[11px]">Morning</span>
                  <span className="block text-[9px] opacity-75 font-normal">9am–12pm</span>
                </button>
              </div>
            </div>

            {/* Time Slot Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                4. Select Time Slot
              </label>
              <div className="grid grid-cols-2 gap-2">
                {activeSlots.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all ${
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
                  doctorSlug: "dr-anuska-ghosh",
                  doctorName: doctor.name,
                  fee: doctor.fee || "499"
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
                <span>BHMS (WBUHS) &bull; West Bengal Reg. 34602</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Ghosh Clinic, Kolkata &amp; Online India-wide</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>English, Bengali &amp; Hindi consultations</span>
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

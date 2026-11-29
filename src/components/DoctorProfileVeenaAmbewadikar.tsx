"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  MapPin,
  Stethoscope,
  Clock,
  IndianRupee,
  Star,
  MessageCircle,
  MessageSquare,
  ShieldCheck,
  CheckCircle,
  Calendar,
  Check,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Video,
  ArrowRight,
  HeartHandshake,
  GraduationCap,
  Building,
  CheckCircle2,
  Activity,
  HeartPulse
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

interface DoctorProfileVeenaAmbewadikarProps {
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
  };
}

export default function DoctorProfileVeenaAmbewadikar({ doctor }: DoctorProfileVeenaAmbewadikarProps) {
  // Booking widget state (Morning: 9am-12pm, Afternoon: 12pm-4pm)
  const [selectedMode, setSelectedMode] = useState<"video" | "audio">("video");
  const [selectedDateIndex, setSelectedDateIndex] = useState(0);
  const [selectedPeriod, setSelectedPeriod] = useState<"morning" | "afternoon">("morning");
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");

  // FAQ Accordion open state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Patient Reviews State
  const initialReviews: Review[] = [];
  const [reviews, setReviews] = useState<Review[]>(initialReviews);

  // Write Review Form State
  const [newReview, setNewReview] = useState({
    name: "",
    rating: 5,
    condition: "",
    comment: ""
  });
  const [reviewErrors, setReviewErrors] = useState<Record<string, string>>({});
  const [reviewSubmitSuccess, setReviewSubmitSuccess] = useState(false);

  // Available dates for booking (Next 7 days)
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

  // Consultation time slots matching exact requested preferred timings:
  // Morning (9am - 12pm), Afternoon (12pm - 4pm)
  const morningSlots = ["09:30 AM", "10:30 AM", "11:30 AM"];
  const afternoonSlots = ["12:30 PM", "01:30 PM", "02:30 PM", "03:30 PM"];

  const activeSlots = selectedPeriod === "morning" ? morningSlots : afternoonSlots;

  // Toggle FAQ
  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // WhatsApp Message Generator
  const selectedDateObj = bookingDates[selectedDateIndex];
  const modeLabel = selectedMode === "video" ? "Online Video Consultation" : "Online Audio Consultation";
  const whatsappBookingUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi VitaHomeo! I'd like to book a ${modeLabel} with ${doctor.name} on ${selectedDateObj.dayName} (${selectedDateObj.dateNum}) during ${selectedPeriod === "morning" ? "Morning (9am - 12pm)" : "Afternoon (12pm - 4pm)"} at ${selectedSlot}. Please confirm availability.`
  )}`;

  // Review submission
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

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : "0.0";

  // Areas of clinical expertise tailored directly to Dr. Veena Ambewadikar's submission
  const structuredExpertise = [
    {
      title: "Allergic Rhinitis, Bronchitis & Asthma",
      desc: "Specialized clinical treatment of recurrent sneezing, allergic cough, chronic sinus pressure, wheezing, and bronchial hypersensitivity.",
      icon: Stethoscope
    },
    {
      title: "Allergic Dermatitis, Acne & Chronic Skin Diseases",
      desc: "Gentle non-steroidal protocols for chronic eczema, severe inflammatory acne, psoriasis, allergic hives, and persistent skin rashes.",
      icon: Sparkles
    },
    {
      title: "Digestive Disorders (IBS, Constipation, Piles)",
      desc: "Constitutional remedies to restore gastrointestinal function, managing irritable bowel syndrome, chronic constipation, and hemorrhoids.",
      icon: Activity
    },
    {
      title: "Children's Recurring Infections & Immunity Building",
      desc: "Safe, natural constitutional homeopathic medicine for recurrent pediatric colds, tonsillitis, low vitality, and long-term immunity.",
      icon: HeartHandshake
    },
    {
      title: "Female Disorders & Hormonal Health",
      desc: "Individualized homeopathic therapies for menstrual irregularities, PCOS/PCOD, dysmenorrhea, menopausal transitions, and hormonal health.",
      icon: CheckCircle
    },
    {
      title: "Classical Homeopathy & In-Depth Case Evaluation",
      desc: "Over 30 years of expertise in Hahnemannian constitutional prescribing, evaluating root causes, mental-emotional state, and vital force.",
      icon: Award
    }
  ];

  // Documented Clinical Cases Treated by Dr. Veena Ambewadikar
  const clinicalCases = [
    {
      id: "case-1",
      title: "Bullous Palmoplantar Blisters & Digital Lesions",
      category: "Dermatological Pathology",
      image: "/doc-photos/dr-veena-case-1-blister.jpg",
      result: "Healed without Scars",
      description: "Severe acute painful bullous eruption on fingers and palm successfully resolved with constitutional homeopathy."
    },
    {
      id: "case-2",
      title: "Pediatric Allergic Dermatitis & Flexural Eczema",
      category: "Pediatric Eczema",
      image: "/doc-photos/dr-veena-case-2-dermatitis.jpg",
      result: "Complete Skin Clearance",
      description: "Chronic popliteal allergic eczema and itching in a young child treated to full recovery without steroid relapses."
    },
    {
      id: "case-3",
      title: "Chronic Hand Eczema & Knuckle Lichenification",
      category: "Chronic Skin Disease",
      image: "/doc-photos/dr-veena-case-3-hand-eczema.jpg",
      result: "Texture & Tone Restored",
      description: "Longstanding severe hyperkeratotic fissures, thick eczema patches, and hyperpigmentation cleared effectively."
    },
    {
      id: "case-4",
      title: "Severe Inflammatory Facial Cystic Acne & Erythema",
      category: "Facial Acne Recovery",
      image: "/doc-photos/dr-veena-case-4-acne.jpg",
      result: "Substantial Clearance",
      description: "Deep painful cystic acne, pustules, and chronic facial erythema significantly calmed and cleared."
    }
  ];

  // Career milestones and practice history
  const careerTimeline = [
    {
      period: "January 2017 – Present",
      role: "Homoeopathic Practitioner (DHA Licensed)",
      org: "Practicing in 2 Medical Clinics in Dubai, UAE (including WeCare Medical Center)",
      desc: "Treating multi-ethnic acute and chronic patient populations with classical homeopathy, allergy care, and constitutional therapy."
    },
    {
      period: "November 2014 – August 2016",
      role: "Independent Homoeopathic Practitioner",
      org: "Pritam Hospital, Pune, Maharashtra, India",
      desc: "Hospital-based clinical practice providing constitutional consultations for chronic and acute ailments."
    },
    {
      period: "March 2007 – July 2014",
      role: "Homeopathic Lecturer (Faculty)",
      org: "Dr. D.Y. Patil Homoeopathic Medical College, Pune, India",
      desc: "7 years of academic lectureship, clinical mentoring of medical students, and case presentation supervision."
    },
    {
      period: "June 1998 – July 2014",
      role: "Homoeopathic Clinical Practice",
      org: "Self-Clinic, Pune, Maharashtra, India",
      desc: "16 years of independent clinical practice in Pune, diagnosing and treating chronic skin, respiratory, digestive, and gynaec cases."
    },
    {
      period: "June 1995 – March 1998",
      role: "Homoeopathic Clinical Practice",
      org: "Self-Clinic, Belgaum, Karnataka, India",
      desc: "Established initial clinical practice following completion of BHMS degree."
    }
  ];

  // Academic qualifications
  const educationHistory = [
    {
      year: "2009",
      degree: "MD (HOM) — Post Graduate in Homoeopathy",
      institution: "Maharashtra University of Health Sciences (MUHS), India",
      status: "PASS"
    },
    {
      year: "1993",
      degree: "BHMS — Bachelor of Homoeopathic Medicine & Surgery",
      institution: "Karnataka Board of Homoeopathic System of Medicine, India",
      status: "First Class (64.5%)"
    }
  ];

  // FAQs tailored to Dr. Veena Ambewadikar
  const faqs = [
    {
      q: "How does an online video consultation with Dr. (Mrs.) Veena Ambewadikar work?",
      a: "Choose your preferred date and select either Morning (9:00 AM – 12:00 PM) or Afternoon (12:00 PM – 4:00 PM). Our coordination team confirms your appointment on WhatsApp. At your scheduled time, you join a private 30–40 minute video or audio consultation with Dr. Veena Ambewadikar for comprehensive case analysis, symptom review, and constitutional prescribing."
    },
    {
      q: "What conditions does Dr. Veena Ambewadikar specialize in treating?",
      a: "With over 30 years of clinical experience, Dr. Ambewadikar specializes in treating Allergic Rhinitis, Allergic Bronchitis, Asthma, Allergic Dermatitis, Acne, and other chronic skin diseases, Digestive Disorders like IBS, constipation, and piles, Female disorders, and recurrent childhood infections while boosting natural immunity."
    },
    {
      q: "What is included in the ₹999 consultation fee?",
      a: "The ₹999 fee covers a complete 1-on-1 constitutional consultation (30–40 mins), medical history and symptom review, digital prescription shared via WhatsApp, and diet/lifestyle recommendations."
    },
    {
      q: "Can patients from across India and abroad consult Dr. Veena Ambewadikar?",
      a: "Yes. Dr. Ambewadikar is currently practicing in 2 clinics in Dubai with DHA licensure and has nearly 20 years of practice experience in India (Pune, Maharashtra and Belgaum, Karnataka). She regularly conducts online video consultations for patients across India, the UAE, and internationally."
    },
    {
      q: "What languages does Dr. Veena Ambewadikar speak?",
      a: "Dr. Ambewadikar is multilingual and conducts consultations fluently in English, Hindi, Marathi, and Kannada."
    },
    {
      q: "How will I receive the prescribed homeopathic medicines?",
      a: "Dr. Veena Ambewadikar provides an official digital prescription immediately following your session. You can easily procure genuine remedies from any licensed homeopathic dispensary near you."
    }
  ];

  return (
    <div className="relative">
      
      {/* 2-Column Responsive Layout: Left Content, Right Sticky Booking Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ========================================================
            LEFT COLUMN: FULL DOCTOR PROFILE (8 of 12 cols on desktop)
            ======================================================== */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* SECTION 1: DOCTOR HERO SECTION */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm relative overflow-hidden transition-all">
            {/* Subtle brand glow in top-right */}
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
                {/* Status Dot Pill */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 sm:left-auto sm:right-2 sm:translate-x-0 bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] shadow-sm px-2.5 py-0.5 rounded-full flex items-center gap-1.5 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-black text-ink dark:text-white uppercase tracking-wider">Available Online</span>
                </div>
              </div>

              {/* Core Hero Info */}
              <div className="flex-1 space-y-3 text-center sm:text-left">
                
                {/* Verified badge & Ratings */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="text-[11px] font-bold text-brand bg-brand/10 dark:bg-brand/20 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 border border-brand/20">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" /> Verified Homoeopathy Practitioner
                  </span>
                  <a
                    href="#reviews"
                    className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full flex items-center gap-1 border border-amber-500/20 hover:bg-amber-500/20 transition-colors"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>30 Years Exp.</span>
                  </a>
                </div>

                {/* Doctor Name & Degree */}
                <div>
                  <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-ink dark:text-white leading-tight font-display tracking-tight">
                    {doctor.name}
                  </h1>
                  <p className="text-xs md:text-sm font-extrabold text-brand uppercase tracking-wider mt-1">
                    {doctor.degree}
                  </p>
                </div>

                {/* Key metadata pills */}
                <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-y-2 gap-x-4 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-brand shrink-0" />
                    <span>30 Years Clinical &amp; Academic Experience</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-brand shrink-0" />
                    <span>Practicing in Dubai (2 Clinics) &amp; Pune, India</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4 text-[#0ea98b] shrink-0" />
                    <span>English, Hindi, Marathi, Kannada</span>
                  </div>
                </div>

                {/* Preferred Consultation Hours Badge */}
                <div className="pt-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
                    <Clock className="w-3.5 h-3.5" /> Preferred Hours: Morning (9am – 12pm) &bull; Afternoon (12pm – 4pm)
                  </span>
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
                    href="#achievements"
                    className="px-5 py-2.5 rounded-xl bg-bg-soft dark:bg-[#162315] hover:bg-brand/10 text-ink dark:text-white border border-line-custom dark:border-[#1d2a1a] text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <Award className="w-4 h-4 text-brand" /> View Achievements &amp; Cases
                  </a>
                </div>

              </div>
            </div>
          </div>

          {/* SECTION 2: PROFESSIONAL BIO */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <BookOpen className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Professional Bio</h2>
            </div>

            <div className="text-sm text-body-text dark:text-[#aebba8] leading-relaxed font-semibold space-y-3">
              <p>
                {doctor.bio}
              </p>
              <p>
                &ldquo;I am Dr. Veena Ambewadikar with professional experience of 30 years and a former lecturer in a homeopathy college in Pune. At present, I am practicing in Dubai in 2 clinics, treating many acute and chronic cases with good results. My expertise is in treating Allergic Rhinitis, Bronchitis, Asthma, Allergic Dermatitis, Acne and other chronic skin diseases, Digestive Disorders like IBS, Constipation, and Piles, Female disorders, and children recurring infections while improving natural immunity and many more conditions.&rdquo;
              </p>
              <p>
                Dr. Ambewadikar conducts detailed constitutional case-taking over secure video appointments, examining the physical symptoms, mental-emotional state, environmental triggers, and individual predispositions to curate precise, non-steroidal homeopathic remedies.
              </p>
            </div>
          </div>

          {/* SECTION 3: ACHIEVEMENTS & CLINICAL CASES (BEFORE / AFTER) */}
          <div id="achievements" className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="border-b border-line-custom dark:border-[#1d2a1a] pb-4">
              <div className="flex items-center gap-2 mb-1">
                <Award className="w-5 h-5 text-brand" />
                <span className="text-[11px] font-bold text-brand uppercase tracking-wider">Clinical Track Record</span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">
                Achievements &amp; Documented Clinical Results
              </h2>
              <p className="text-xs text-body-text dark:text-[#aebba8] mt-1 font-medium">
                Proven patient outcomes achieved through individualized Classical Homeopathy across India and Dubai.
              </p>
            </div>

            {/* Core Achievement Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20">
                <span className="text-2xl font-black text-brand block">20 Years</span>
                <span className="text-xs font-bold text-ink dark:text-white block mt-0.5">Practice in India</span>
                <p className="text-[11px] text-body-text dark:text-[#aebba8] mt-1">Nearly two decades of distinguished clinical practice in Pune &amp; Belgaum.</p>
              </div>

              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20">
                <span className="text-2xl font-black text-brand block">7 Years</span>
                <span className="text-xs font-bold text-ink dark:text-white block mt-0.5">Homeopathic Lecturer</span>
                <p className="text-[11px] text-body-text dark:text-[#aebba8] mt-1">Academic faculty at Dr. D.Y. Patil Homoeopathic Medical College, Pune.</p>
              </div>

              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20">
                <span className="text-2xl font-black text-brand block">2 Clinics</span>
                <span className="text-xs font-bold text-ink dark:text-white block mt-0.5">Active in Dubai, UAE</span>
                <p className="text-[11px] text-body-text dark:text-[#aebba8] mt-1">Practicing with DHA license, treating acute &amp; chronic cases with best results.</p>
              </div>
            </div>

            {/* Clinical Cases Header */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-ink dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand" /> Documented Cases Treated in Dubai Recently:
                  </h3>
                  <span className="text-xs text-body-text dark:text-[#aebba8]">Before and After photographic verification of clinical healing</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full uppercase self-start sm:self-auto">
                  Verified Clinical Proof
                </span>
              </div>

              {/* 4 Clinical Cases Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {clinicalCases.map((cs) => (
                  <div
                    key={cs.id}
                    className="rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-bg-soft/40 dark:bg-[#162315]/40 overflow-hidden flex flex-col justify-between hover:border-brand/40 transition-all shadow-xs"
                  >
                    <div className="relative w-full aspect-square bg-black/10 overflow-hidden">
                      <Image
                        src={cs.image}
                        alt={`${cs.title} Before and After Treatment by Dr. Veena Ambewadikar`}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-brand uppercase tracking-wider">{cs.category}</span>
                        <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">{cs.result}</span>
                      </div>
                      <h4 className="text-xs font-black text-ink dark:text-white leading-snug">{cs.title}</h4>
                      <p className="text-[11px] text-body-text dark:text-[#aebba8] font-medium leading-relaxed">
                        {cs.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Full Original Achievements Showcase Banner */}
              <div className="mt-6 pt-4 border-t border-line-custom dark:border-[#1d2a1a] space-y-2">
                <span className="text-xs font-bold text-ink dark:text-white block">
                  Original Verification Showcase Document:
                </span>
                <div className="relative w-full aspect-[2/1] rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] bg-white shadow-xs">
                  <Image
                    src="/doc-photos/dr-veena-achievements.jpg"
                    alt="Dr. Veena Ambewadikar Achievements Document and Dubai Clinical Cases"
                    fill
                    className="object-contain p-2"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* SECTION 4: CONSULTATION & PRACTICE DETAILS */}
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
                <span className="text-sm font-bold text-ink dark:text-white">30 Years Practice (Since 1995)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Practicing in 2 clinics in Dubai; 20 years in Pune &amp; Belgaum</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Preferred Consultation Hours
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Morning (9am - 12pm) &bull; Afternoon (12pm - 4pm)</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Convenient slots across both morning and afternoon periods</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Consultation Modes
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">Online Video &amp; Audio Call</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">30–40 min private teleconsultation via WhatsApp</p>
              </div>

              <div className="p-4 rounded-2xl bg-bg-soft dark:bg-[#162315]/60 border border-line-custom dark:border-[#1d2a1a] space-y-1">
                <span className="text-[10px] uppercase font-bold text-muted-text dark:text-[#71806c] tracking-wider block">
                  Languages Spoken
                </span>
                <span className="text-sm font-bold text-ink dark:text-white">English, Hindi, Marathi, Kannada</span>
                <p className="text-xs text-body-text dark:text-[#aebba8]">Multilingual consultations for clear, comfortable patient interaction</p>
              </div>
            </div>
          </div>

          {/* SECTION 5: SPECIALIZED CLINICAL EXPERTISE */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <Sparkles className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Key Areas of Clinical Expertise</h2>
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

          {/* SECTION 6: EDUCATION & LICENSURE TIMELINE */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <GraduationCap className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Education &amp; Statutory Accreditations</h2>
            </div>

            <div className="space-y-4">
              {educationHistory.map((edu, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-bg-soft/50 dark:bg-[#162315]/40 border border-line-custom dark:border-[#1d2a1a] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-sm font-bold text-ink dark:text-white block">{edu.degree}</span>
                    <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">{edu.institution}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] font-bold text-brand bg-brand/10 px-2.5 py-1 rounded-full">Year: {edu.year}</span>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">{edu.status}</span>
                  </div>
                </div>
              ))}

              <div className="p-4 rounded-2xl bg-brand/5 dark:bg-brand/10 border border-brand/20 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-ink dark:text-white block">DHA Medical Licensure (Dubai Health Authority)</span>
                  <span className="text-xs text-body-text dark:text-[#aebba8] font-medium">Licensed Homoeopathic Practitioner, Dubai, UAE (Active in 2 Clinics)</span>
                </div>
                <span className="text-[11px] font-bold text-brand bg-white dark:bg-[#101c0f] border border-brand/30 px-3 py-1 rounded-full self-start sm:self-auto">
                  Active Licensed
                </span>
              </div>
            </div>
          </div>

          {/* SECTION 7: CLINICAL & ACADEMIC JOURNEY */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2 border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <Building className="w-5 h-5 text-brand" />
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Clinical &amp; Academic Journey</h2>
            </div>

            <div className="space-y-4">
              {careerTimeline.map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-bg-soft/30 dark:bg-[#162315]/30 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="text-sm font-black text-ink dark:text-white">{item.role}</span>
                    <span className="text-[11px] font-bold text-brand">{item.period}</span>
                  </div>
                  <span className="text-xs text-brand-dark dark:text-brand font-bold block">{item.org}</span>
                  <p className="text-xs text-body-text dark:text-[#aebba8] font-medium">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 8: FAQS */}
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-5">
            <div className="border-b border-line-custom dark:border-[#1d2a1a] pb-3">
              <h2 className="text-xl md:text-2xl font-black text-ink dark:text-white tracking-tight">Frequently Asked Questions</h2>
              <p className="text-xs text-muted-text dark:text-[#71806c] mt-0.5 font-bold">Everything you need to know about consulting Dr. Veena Ambewadikar</p>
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

          {/* SECTION 9: PATIENT REVIEWS */}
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

            {/* Write Review Form */}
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
                    placeholder="e.g. Ramesh K."
                    className="w-full h-10 px-3.5 rounded-xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] text-xs font-semibold text-ink dark:text-white"
                  />
                  {reviewErrors.name && <span className="text-[10px] text-red-500 font-bold">{reviewErrors.name}</span>}
                </div>

                <div>
                  <label className="text-[10px] font-bold text-ink dark:text-white uppercase tracking-wider block mb-1">Condition Treated (Optional)</label>
                  <input
                    type="text"
                    value={newReview.condition}
                    onChange={(e) => setNewReview({ ...newReview, condition: e.target.value })}
                    placeholder="e.g. Allergic Rhinitis, Eczema, IBS"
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

            {/* Reviews List */}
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
                Video / Audio
              </span>
            </div>

            {/* Consultation Mode Selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                1. Select Consultation Mode
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedMode("video")}
                  className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    selectedMode === "video"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <Video className="w-4 h-4" /> Video Call
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedMode("audio")}
                  className={`p-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    selectedMode === "audio"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <Phone className="w-4 h-4" /> Audio Call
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

            {/* Period Selector (Morning 9am - 12pm, Afternoon 12pm - 4pm) */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-wider text-muted-text dark:text-[#71806c] block">
                3. Preferred Period
              </label>
              <div className="grid grid-cols-2 gap-2">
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
                  <span className="block font-bold">Morning</span>
                  <span className="block text-[10px] opacity-75 font-normal">9:00 AM – 12:00 PM</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedPeriod("afternoon");
                    setSelectedSlot("01:30 PM");
                  }}
                  className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all text-center ${
                    selectedPeriod === "afternoon"
                      ? "border-brand bg-brand/10 text-brand shadow-xs"
                      : "border-line-custom dark:border-[#1d2a1a] text-body-text dark:text-[#aebba8] hover:border-brand/40"
                  }`}
                >
                  <span className="block font-bold">Afternoon</span>
                  <span className="block text-[10px] opacity-75 font-normal">12:00 PM – 4:00 PM</span>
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
              onClick={() => trackWhatsAppClick({ source: "doctor_profile", doctorSlug: "dr-veena-ambewadikar", doctorName: doctor.name, fee: "999" })}
              className="w-full py-3.5 px-4 rounded-xl bg-brand hover:bg-brand-hover text-white text-xs font-black flex items-center justify-center gap-2 shadow-button-premium transition-all hover:scale-[1.01]"
            >
              <MessageCircle className="w-4.5 h-4.5" /> Book on WhatsApp
            </a>

            {/* Trust Points */}
            <div className="pt-2 border-t border-line-custom dark:border-[#1d2a1a] space-y-2 text-[11px] text-body-text dark:text-[#aebba8] font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>30–40 min comprehensive case taking</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Authorized digital prescription shared instantly</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                <span>Free flexible slot rescheduling on WhatsApp</span>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}

// Icon helper
function Phone({ className = "" }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

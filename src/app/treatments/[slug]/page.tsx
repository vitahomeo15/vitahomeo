import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { treatmentsData, ConditionInfo, REVIEWER_TEJASWI } from "@/data/treatmentsData";
import { DiabetesSupportPage } from "@/components/treatments/DiabetesSupportPage";
import { HypertensionPage } from "@/components/treatments/HypertensionPage";
import { ArthritisCarePage } from "@/components/treatments/ArthritisCarePage";
import { EczemaTreatmentPage } from "@/components/treatments/EczemaTreatmentPage";
import { PsoriasisTreatmentPage } from "@/components/treatments/PsoriasisTreatmentPage";
import { AcneTreatmentPage } from "@/components/treatments/AcneTreatmentPage";
import { VitiligoTreatmentPage } from "@/components/treatments/VitiligoTreatmentPage";
import { UrticariaTreatmentPage } from "@/components/treatments/UrticariaTreatmentPage";
import { PcosPcodTreatmentPage } from "@/components/treatments/PcosPcodTreatmentPage";
import { MenstrualDisordersTreatmentPage } from "@/components/treatments/MenstrualDisordersTreatmentPage";
import { FertilitySupportTreatmentPage } from "@/components/treatments/FertilitySupportTreatmentPage";
import { MenopauseSupportTreatmentPage } from "@/components/treatments/MenopauseSupportTreatmentPage";
import { IbsTreatmentPage } from "@/components/treatments/IbsTreatmentPage";
import { AcidityGerdTreatmentPage } from "@/components/treatments/AcidityGerdTreatmentPage";
import { UlcerativeColitisTreatmentPage } from "@/components/treatments/UlcerativeColitisTreatmentPage";
import { ConstipationTreatmentPage } from "@/components/treatments/ConstipationTreatmentPage";
import { AllergicRhinitisTreatmentPage } from "@/components/treatments/AllergicRhinitisTreatmentPage";
import { AsthmaCareTreatmentPage } from "@/components/treatments/AsthmaCareTreatmentPage";
import { RandomTreatmentDoctors } from "@/components/treatments/RandomTreatmentDoctors";
import { 
  Check, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  MessageCircle, 
  Stethoscope, 
  CheckCircle2, 
  AlertTriangle 
} from "lucide-react";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const slug = (resolvedParams?.slug || "").toLowerCase();

  if (slug === "diabetes-support") {
    return {
      title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
      description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
      keywords: "Diabetes Treatement in Homeopathy, Diabetes symptoms, types of diabetes, homeopathy and diabetes, diabetes consultation, diabetes care, homeopathic treatment for diabetes",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/diabetes-support",
      },
      openGraph: {
        title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
        description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/diabetes-support",
        siteName: "VitaHomeo",
        locale: "en_IN",
        type: "article",
        images: [
          {
            url: "/treatments/diabetes/online-diabetes-doctor-consultation.jpg",
            width: 1024,
            height: 576,
            alt: "Online Doctor Consultation for Diabetes Care at VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
        description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
        images: ["/treatments/diabetes/online-diabetes-doctor-consultation.jpg"],
      },
    };
  }

  if (slug === "hypertension") {
    return {
      title: "High Blood Pressure (Hypertension): Symptoms, Causes & Management | VitaHomeo",
      description: "Learn about high blood pressure (hypertension) symptoms, causes, WHO reading stages, home monitoring, DASH diet, and online homeopathic doctor consultations at VitaHomeo.",
      keywords: "Hypertension, High Blood Pressure, Homeopathic treatment for hypertension, high blood pressure symptoms, causes of high blood pressure, BP reading guide, DASH diet, homeopathy for high blood pressure, hypertension management",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/hypertension",
      },
      openGraph: {
        title: "High Blood Pressure (Hypertension): Symptoms, Causes & Management | VitaHomeo",
        description: "Learn about high blood pressure (hypertension) symptoms, causes, WHO reading stages, home monitoring, DASH diet, and online homeopathic doctor consultations at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/hypertension",
        siteName: "VitaHomeo",
        locale: "en_IN",
        type: "article",
        images: [
          {
            url: "/treatments/hypertension/doctor-checking-patient-blood-pressure-digital-bp-monitor.jpg",
            width: 1024,
            height: 576,
            alt: "Doctor checking adult patient blood pressure with digital BP monitor",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "High Blood Pressure (Hypertension): Symptoms, Causes & Management | VitaHomeo",
        description: "Learn about high blood pressure (hypertension) symptoms, causes, WHO reading stages, home monitoring, DASH diet, and online homeopathic doctor consultations at VitaHomeo.",
        images: ["/treatments/hypertension/doctor-checking-patient-blood-pressure-digital-bp-monitor.jpg"],
      },
    };
  }

  if (slug === "arthritis" || slug === "arthritis-care-treatment-in-homeopathy") {
    return {
      title: "Arthritis Care Treatment in Homeopathy | Symptoms, Causes & Relief | VitaHomeo",
      description: "Looking for arthritis care treatment in homeopathy? Learn about joint pain types, symptoms, safe daily care, and online consultations with verified doctors at VitaHomeo.",
      keywords: "Arthritis Care Treatment in Homeopathy, homeopathy for arthritis, joint pain homeopathy, osteoarthritis support, rheumatoid arthritis care, gout homeopathic consultation, morning stiffness relief",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/arthritis",
      },
      openGraph: {
        title: "Arthritis Care Treatment in Homeopathy | Symptoms, Causes & Relief | VitaHomeo",
        description: "Looking for arthritis care treatment in homeopathy? Learn about joint pain types, symptoms, safe daily care, and online consultations with verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/arthritis",
        siteName: "VitaHomeo",
        locale: "en_IN",
        type: "article",
        images: [
          {
            url: "/treatments/arthritis/arthritis-care-treatment-homeopathy-consultation.jpg",
            width: 1024,
            height: 576,
            alt: "Online doctor consultation for arthritis care treatment in homeopathy at VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Arthritis Care Treatment in Homeopathy | Symptoms, Causes & Relief | VitaHomeo",
        description: "Looking for arthritis care treatment in homeopathy? Learn about joint pain types, symptoms, safe daily care, and online consultations with verified doctors at VitaHomeo.",
        images: ["/treatments/arthritis/arthritis-care-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "eczema" || slug === "eczema-treatment-in-homeopathy") {
    return {
      title: "Eczema Treatment in Homeopathy | Symptoms, Triggers & Relief | VitaHomeo",
      description: "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and consult verified doctors at VitaHomeo.",
      keywords: "Eczema Treatment in Homeopathy, homeopathy for eczema, atopic dermatitis homeopathy, dry itchy skin relief, hand eczema care, eczema triggers, non-steroidal skin support",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/eczema",
      },
      openGraph: {
        title: "Eczema Treatment in Homeopathy | Symptoms, Triggers & Relief | VitaHomeo",
        description: "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/eczema",
        siteName: "VitaHomeo",
        locale: "en_IN",
        type: "article",
        images: [
          {
            url: "/treatments/eczema/eczema-treatment-homeopathy-consultation.jpg",
            width: 1024,
            height: 576,
            alt: "Online doctor consultation for eczema treatment in homeopathy at VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Eczema Treatment in Homeopathy | Symptoms, Triggers & Relief | VitaHomeo",
        description: "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/eczema/eczema-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "psoriasis" || slug === "psoriasis-treatment-in-homeopathy") {
    return {
      title: "Psoriasis Treatment in Homeopathy | Symptoms, Triggers & Care | VitaHomeo",
      description:
        "Looking for psoriasis treatment in homeopathy? Learn about thick scaly plaques, flare triggers, gentle skin care, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Psoriasis Treatment in Homeopathy",
        "homeopathy for psoriasis",
        "psoriasis homeopathic treatment",
        "scalp psoriasis homeopathy",
        "plaque psoriasis care",
        "psoriasis online consultation",
        "VitaHomeo psoriasis care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/psoriasis",
      },
      openGraph: {
        title: "Psoriasis Treatment in Homeopathy | Symptoms, Triggers & Care | VitaHomeo",
        description:
          "Looking for psoriasis treatment in homeopathy? Learn about thick scaly plaques, flare triggers, gentle skin care, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/psoriasis",
        type: "website",
        images: [
          {
            url: "/treatments/psoriasis/psoriasis-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Psoriasis treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Psoriasis Treatment in Homeopathy | Symptoms, Triggers & Care | VitaHomeo",
        description:
          "Looking for psoriasis treatment in homeopathy? Learn about thick scaly plaques, flare triggers, gentle skin care, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/psoriasis/psoriasis-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "acne" || slug === "acne-treatment-in-homeopathy") {
    return {
      title: "Acne Treatment in Homeopathy | Pimples, Triggers & Care | VitaHomeo",
      description:
        "Looking for acne treatment in homeopathy? Learn about pimple types, hormonal triggers, gentle face care, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Acne Treatment in Homeopathy",
        "homeopathy for acne",
        "pimples homeopathic treatment",
        "hormonal acne homeopathy",
        "cystic acne care",
        "acne online consultation",
        "VitaHomeo acne care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/acne",
      },
      openGraph: {
        title: "Acne Treatment in Homeopathy | Pimples, Triggers & Care | VitaHomeo",
        description:
          "Looking for acne treatment in homeopathy? Learn about pimple types, hormonal triggers, gentle face care, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/acne",
        type: "website",
        images: [
          {
            url: "/treatments/acne/acne-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Acne treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Acne Treatment in Homeopathy | Pimples, Triggers & Care | VitaHomeo",
        description:
          "Looking for acne treatment in homeopathy? Learn about pimple types, hormonal triggers, gentle face care, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/acne/acne-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "vitiligo" || slug === "vitiligo-treatment-in-homeopathy") {
    return {
      title: "Vitiligo Treatment in Homeopathy | White Patches, Triggers & Care | VitaHomeo",
      description:
        "Looking for vitiligo treatment in homeopathy? Learn about white skin patches, autoimmune causes, sun safety, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Vitiligo Treatment in Homeopathy",
        "homeopathy for vitiligo",
        "leucoderma homeopathic treatment",
        "white patches homeopathy",
        "vitiligo skin care",
        "vitiligo online consultation",
        "VitaHomeo vitiligo care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/vitiligo",
      },
      openGraph: {
        title: "Vitiligo Treatment in Homeopathy | White Patches, Triggers & Care | VitaHomeo",
        description:
          "Looking for vitiligo treatment in homeopathy? Learn about white skin patches, autoimmune causes, sun safety, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/vitiligo",
        type: "website",
        images: [
          {
            url: "/treatments/vitiligo/vitiligo-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Vitiligo treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Vitiligo Treatment in Homeopathy | White Patches, Triggers & Care | VitaHomeo",
        description:
          "Looking for vitiligo treatment in homeopathy? Learn about white skin patches, autoimmune causes, sun safety, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/vitiligo/vitiligo-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "urticaria" || slug === "urticaria-treatment-in-homeopathy") {
    return {
      title: "Urticaria Treatment in Homeopathy | Hives, Triggers & Relief | VitaHomeo",
      description:
        "Looking for urticaria treatment in homeopathy? Learn about itchy red hives, common flare triggers, cool daily care, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Urticaria Treatment in Homeopathy",
        "homeopathy for urticaria",
        "hives homeopathic treatment",
        "chronic urticaria care",
        "itchy welts homeopathy",
        "urticaria online consultation",
        "VitaHomeo urticaria care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/urticaria",
      },
      openGraph: {
        title: "Urticaria Treatment in Homeopathy | Hives, Triggers & Relief | VitaHomeo",
        description:
          "Looking for urticaria treatment in homeopathy? Learn about itchy red hives, common flare triggers, cool daily care, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/urticaria",
        type: "website",
        images: [
          {
            url: "/treatments/urticaria/urticaria-treatment-homeopathy-consultation.svg",
            width: 1024,
            height: 576,
            alt: "Urticaria treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Urticaria Treatment in Homeopathy | Hives, Triggers & Relief | VitaHomeo",
        description:
          "Looking for urticaria treatment in homeopathy? Learn about itchy red hives, common flare triggers, cool daily care, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/urticaria/urticaria-treatment-homeopathy-consultation.svg"],
      },
    };
  }

  if (
    slug === "pcos-pcod" ||
    slug === "pcos-pcod-treatment-in-homeopathy" ||
    slug === "pcos" ||
    slug === "pcod"
  ) {
    return {
      title: "PCOS / PCOD Treatment in Homeopathy | Periods, Hormones & Care | VitaHomeo",
      description:
        "Looking for PCOS / PCOD treatment in homeopathy? Learn about irregular periods, hormone balance, simple daily habits, and consult verified doctors at VitaHomeo.",
      keywords: [
        "PCOS / PCOD Treatment in Homeopathy",
        "PCOS treatment in homeopathy",
        "PCOD homeopathic treatment",
        "homeopathy for irregular periods",
        "hormonal balance homeopathy",
        "PCOS online consultation",
        "VitaHomeo PCOS PCOD care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/pcos-pcod",
      },
      openGraph: {
        title: "PCOS / PCOD Treatment in Homeopathy | Periods, Hormones & Care | VitaHomeo",
        description:
          "Looking for PCOS / PCOD treatment in homeopathy? Learn about irregular periods, hormone balance, simple daily habits, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/pcos-pcod",
        type: "website",
        images: [
          {
            url: "/treatments/pcos-pcod/pcos-pcod-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "PCOS / PCOD treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "PCOS / PCOD Treatment in Homeopathy | Periods, Hormones & Care | VitaHomeo",
        description:
          "Looking for PCOS / PCOD treatment in homeopathy? Learn about irregular periods, hormone balance, simple daily habits, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/pcos-pcod/pcos-pcod-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (
    slug === "menstrual-disorders" ||
    slug === "menstrual-disorders-treatment-in-homeopathy"
  ) {
    return {
      title: "Menstrual Disorders Treatment in Homeopathy | Cramps, Cycles & Care | VitaHomeo",
      description:
        "Looking for menstrual disorders treatment in homeopathy? Learn about period cramps, heavy bleeding, late cycles, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Menstrual Disorders Treatment in Homeopathy",
        "homeopathy for menstrual disorders",
        "period cramps homeopathic treatment",
        "irregular periods homeopathy",
        "heavy bleeding homeopathy",
        "PMS care homeopathy",
        "VitaHomeo period care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/menstrual-disorders",
      },
      openGraph: {
        title: "Menstrual Disorders Treatment in Homeopathy | Cramps, Cycles & Care | VitaHomeo",
        description:
          "Looking for menstrual disorders treatment in homeopathy? Learn about period cramps, heavy bleeding, late cycles, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/menstrual-disorders",
        type: "website",
        images: [
          {
            url: "/treatments/menstrual-disorders/menstrual-disorders-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Menstrual disorders treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Menstrual Disorders Treatment in Homeopathy | Cramps, Cycles & Care | VitaHomeo",
        description:
          "Looking for menstrual disorders treatment in homeopathy? Learn about period cramps, heavy bleeding, late cycles, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/menstrual-disorders/menstrual-disorders-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (
    slug === "fertility-support" ||
    slug === "fertility-support-treatment-in-homeopathy"
  ) {
    return {
      title: "Fertility Support Treatment in Homeopathy | Ovulation, Health & Care | VitaHomeo",
      description:
        "Looking for fertility support treatment in homeopathy? Learn about ovulation health, couple evaluation, daily nutrition, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Fertility Support Treatment in Homeopathy",
        "homeopathy for fertility support",
        "natural fertility homeopathic care",
        "ovulation health homeopathy",
        "couple fertility consultation",
        "fertility wellness online consultation",
        "VitaHomeo fertility support",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/fertility-support",
      },
      openGraph: {
        title: "Fertility Support Treatment in Homeopathy | Ovulation, Health & Care | VitaHomeo",
        description:
          "Looking for fertility support treatment in homeopathy? Learn about ovulation health, couple evaluation, daily nutrition, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/fertility-support",
        type: "website",
        images: [
          {
            url: "/treatments/fertility-support/fertility-support-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Fertility support treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Fertility Support Treatment in Homeopathy | Ovulation, Health & Care | VitaHomeo",
        description:
          "Looking for fertility support treatment in homeopathy? Learn about ovulation health, couple evaluation, daily nutrition, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/fertility-support/fertility-support-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (
    slug === "menopause" ||
    slug === "menopause-support-treatment-in-homeopathy"
  ) {
    return {
      title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
      description:
        "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Menopause Support Treatment in Homeopathy",
        "homeopathy for menopause",
        "hot flashes homeopathic treatment",
        "perimenopause care homeopathy",
        "night sweats natural care",
        "menopause online consultation",
        "VitaHomeo menopause care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/menopause",
      },
      openGraph: {
        title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
        description:
          "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/menopause",
        type: "website",
        images: [
          {
            url: "/treatments/menopause/menopause-support-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "Menopause support treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
        description:
          "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/menopause/menopause-support-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "ibs") {
    return {
      title: "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy | VitaHomeo",
      description:
        "Looking for IBS (Irritable Bowel Syndrome) treatment in homeopathy? Learn about cramps, bloating, triggers, gentle diet habits, and consult doctors at VitaHomeo.",
      keywords: [
        "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy",
        "IBS treatment in homeopathy",
        "irritable bowel syndrome homeopathy",
        "homeopathy for bloating and cramps",
        "IBS-D homeopathic care",
        "IBS-C homeopathy",
        "VitaHomeo IBS care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/ibs",
      },
      openGraph: {
        title: "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy | VitaHomeo",
        description:
          "Looking for IBS (Irritable Bowel Syndrome) treatment in homeopathy? Learn about cramps, bloating, triggers, gentle diet habits, and consult doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/ibs",
        type: "website",
        images: [
          {
            url: "/treatments/ibs/ibs-treatment-homeopathy-consultation.jpg",
            width: 1200,
            height: 675,
            alt: "IBS treatment in homeopathy consultation at home with VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "IBS (Irritable Bowel Syndrome) Treatment in Homeopathy | VitaHomeo",
        description:
          "Looking for IBS (Irritable Bowel Syndrome) treatment in homeopathy? Learn about cramps, bloating, triggers, gentle diet habits, and consult doctors at VitaHomeo.",
        images: ["/treatments/ibs/ibs-treatment-homeopathy-consultation.jpg"],
      },
    };
  }

  if (slug === "acidity-gerd") {
    return {
      title: "Acidity & GERD Treatment in Homeopathy | Heartburn & Care | VitaHomeo",
      description:
        "Looking for Acidity & GERD treatment in homeopathy? Learn about chest burn, acid reflux triggers, posture habits, and consult verified doctors at VitaHomeo.",
      keywords: [
        "Acidity & GERD Treatment in Homeopathy",
        "acidity treatment in homeopathy",
        "GERD homeopathic care",
        "heartburn natural relief",
        "acid reflux homeopathy",
        "chronic acidity consultation",
        "VitaHomeo acidity care",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/acidity-gerd",
      },
      openGraph: {
        title: "Acidity & GERD Treatment in Homeopathy | Heartburn & Care | VitaHomeo",
        description:
          "Looking for Acidity & GERD treatment in homeopathy? Learn about chest burn, acid reflux triggers, posture habits, and consult verified doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/acidity-gerd",
        type: "website",
        images: [
          {
            url: "/treatments/acidity-gerd/acidity-gerd-treatment-homeopathy-consultation.svg",
            width: 1024,
            height: 576,
            alt: "Acidity and GERD treatment in homeopathy consultation overview at VitaHomeo",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Acidity & GERD Treatment in Homeopathy | Heartburn & Care | VitaHomeo",
        description:
          "Looking for Acidity & GERD treatment in homeopathy? Learn about chest burn, acid reflux triggers, posture habits, and consult verified doctors at VitaHomeo.",
        images: ["/treatments/acidity-gerd/acidity-gerd-treatment-homeopathy-consultation.svg"],
      },
    };
  }

  if (slug === "ulcerative-colitis") {
    return {
      title: "Ulcerative Colitis Support Treatment in Homeopathy | Care & Diet | VitaHomeo",
      description:
        "Looking for Ulcerative Colitis support treatment in homeopathy? Learn safe flare habits, diet stages, lab monitoring, and consult verified VitaHomeo doctors.",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/ulcerative-colitis",
      },
      openGraph: {
        title: "Ulcerative Colitis Support Treatment in Homeopathy | Care & Diet | VitaHomeo",
        description:
          "Looking for Ulcerative Colitis support treatment in homeopathy? Learn safe flare habits, diet stages, lab monitoring, and consult verified VitaHomeo doctors.",
        url: "https://www.vitahomeo.com/treatments/ulcerative-colitis",
        type: "article",
        images: [
          {
            url: "/treatments/ulcerative-colitis/ulcerative-colitis-support-treatment-homeopathy.svg",
            width: 1024,
            height: 576,
            alt: "Ulcerative Colitis Support Treatment in Homeopathy overview diagram",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Ulcerative Colitis Support Treatment in Homeopathy | Care & Diet | VitaHomeo",
        description:
          "Looking for Ulcerative Colitis support treatment in homeopathy? Learn safe flare habits, diet stages, lab monitoring, and consult verified VitaHomeo doctors.",
        images: ["/treatments/ulcerative-colitis/ulcerative-colitis-support-treatment-homeopathy.svg"],
      },
    };
  }

  if (slug === "constipation") {
    return {
      title: "Constipation Relief Treatment in Homeopathy | Causes & Habits | VitaHomeo",
      description:
        "Looking for Constipation Relief treatment in homeopathy? Learn common triggers, gentle fiber and water habits, safe toilet posture, and consult doctors at VitaHomeo.",
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/constipation",
      },
      openGraph: {
        title: "Constipation Relief Treatment in Homeopathy | Causes & Habits | VitaHomeo",
        description:
          "Looking for Constipation Relief treatment in homeopathy? Learn common triggers, gentle fiber and water habits, safe toilet posture, and consult doctors at VitaHomeo.",
        url: "https://www.vitahomeo.com/treatments/constipation",
        type: "article",
        images: [
          {
            url: "/treatments/constipation/constipation-relief-treatment-homeopathy.svg",
            width: 1024,
            height: 576,
            alt: "Constipation Relief Treatment in Homeopathy overview diagram",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Constipation Relief Treatment in Homeopathy | Causes & Habits | VitaHomeo",
        description:
          "Looking for Constipation Relief treatment in homeopathy? Learn common triggers, gentle fiber and water habits, safe toilet posture, and consult doctors at VitaHomeo.",
        images: ["/treatments/constipation/constipation-relief-treatment-homeopathy.svg"],
      },
    };
  }

  if (slug === "allergic-rhinitis") {
    return {
      title: "Allergic Rhinitis Treatment in Homeopathy | Causes & Relief | VitaHomeo",
      description:
        "Exploring Allergic Rhinitis Treatment in Homeopathy? Learn triggers, non-drowsy relief, home dust control, saline rinse habits, and book an online doctor review.",
      keywords: [
        "Allergic Rhinitis Treatment in Homeopathy",
        "allergic rhinitis homeopathic care",
        "dust allergy homeopathy online",
        "hay fever constitutional consultation",
        "VitaHomeo allergic rhinitis doctors",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/allergic-rhinitis",
      },
      openGraph: {
        title: "Allergic Rhinitis Treatment in Homeopathy | Causes & Relief | VitaHomeo",
        description:
          "Exploring Allergic Rhinitis Treatment in Homeopathy? Learn triggers, non-drowsy relief, home dust control, saline rinse habits, and book an online doctor review.",
        url: "https://www.vitahomeo.com/treatments/allergic-rhinitis",
        type: "article",
        images: [
          {
            url: "/treatments/allergic-rhinitis/allergic-rhinitis-treatment-homeopathy.svg",
            width: 1024,
            height: 576,
            alt: "Allergic Rhinitis Treatment in Homeopathy consultation and symptom relief overview",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Allergic Rhinitis Treatment in Homeopathy | Causes & Relief | VitaHomeo",
        description:
          "Exploring Allergic Rhinitis Treatment in Homeopathy? Learn triggers, non-drowsy relief, home dust control, saline rinse habits, and book an online doctor review.",
        images: ["/treatments/allergic-rhinitis/allergic-rhinitis-treatment-homeopathy.svg"],
      },
    };
  }

  if (slug === "asthma") {
    return {
      title: "Asthma Care Treatment in Homeopathy | Breathing Relief & Safety | VitaHomeo",
      description:
        "Exploring Asthma Care Treatment in Homeopathy? Learn asthma triggers, safe inhaler coordination, clean bedroom air, calm breathing habits, and book online care.",
      keywords: [
        "Asthma Care Treatment in Homeopathy",
        "asthma homeopathic care",
        "wheezing chest tightness homeopathy",
        "childhood asthma online consultation",
        "VitaHomeo asthma doctors",
      ],
      alternates: {
        canonical: "https://www.vitahomeo.com/treatments/asthma",
      },
      openGraph: {
        title: "Asthma Care Treatment in Homeopathy | Breathing Relief & Safety | VitaHomeo",
        description:
          "Exploring Asthma Care Treatment in Homeopathy? Learn asthma triggers, safe inhaler coordination, clean bedroom air, calm breathing habits, and book online care.",
        url: "https://www.vitahomeo.com/treatments/asthma",
        type: "article",
        images: [
          {
            url: "/treatments/asthma/asthma-care-treatment-homeopathy.svg",
            width: 1024,
            height: 576,
            alt: "Asthma Care Treatment in Homeopathy breathing relief and airway safety overview",
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: "Asthma Care Treatment in Homeopathy | Breathing Relief & Safety | VitaHomeo",
        description:
          "Exploring Asthma Care Treatment in Homeopathy? Learn asthma triggers, safe inhaler coordination, clean bedroom air, calm breathing habits, and book online care.",
        images: ["/treatments/asthma/asthma-care-treatment-homeopathy.svg"],
      },
    };
  }

  const condition = treatmentsData[slug];
  const title = condition ? `${condition.title} Homeopathy Treatment | VitaHomeo` : "Homeopathy Treatment | VitaHomeo";
  const description = condition 
    ? `Learn about the symptoms, causes, and individualized homeopathic care approach for ${condition.title}. Medically reviewed by verified clinical specialists.`
    : "Consult experienced homeopathic doctors online for constitutional care.";
  
  return {
    title,
    description,
    alternates: {
      canonical: `https://www.vitahomeo.com/treatments/${slug}`,
    },
  };
}

export async function generateStaticParams() {
  return Object.keys(treatmentsData).map((slug) => ({ slug }));
}

export default async function TreatmentDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const slug = (resolvedParams?.slug || "").toLowerCase();

  // Dedicated bespoke redesign for Diabetes Support
  if (slug === "diabetes-support") {
    return <DiabetesSupportPage />;
  }

  // Dedicated bespoke redesign for Hypertension
  if (slug === "hypertension") {
    return <HypertensionPage />;
  }

  // Dedicated bespoke redesign for Arthritis Care
  if (slug === "arthritis" || slug === "arthritis-care-treatment-in-homeopathy") {
    return <ArthritisCarePage />;
  }

  // Dedicated bespoke redesign for Eczema Treatment
  if (slug === "eczema" || slug === "eczema-treatment-in-homeopathy") {
    return <EczemaTreatmentPage />;
  }

  // Dedicated bespoke redesign for Psoriasis Treatment
  if (slug === "psoriasis" || slug === "psoriasis-treatment-in-homeopathy") {
    return <PsoriasisTreatmentPage />;
  }

  // Dedicated bespoke redesign for Acne Treatment
  if (slug === "acne" || slug === "acne-treatment-in-homeopathy") {
    return <AcneTreatmentPage />;
  }

  // Dedicated bespoke redesign for Vitiligo Treatment
  if (slug === "vitiligo" || slug === "vitiligo-treatment-in-homeopathy") {
    return <VitiligoTreatmentPage />;
  }

  // Dedicated bespoke redesign for Urticaria Treatment
  if (slug === "urticaria" || slug === "urticaria-treatment-in-homeopathy") {
    return <UrticariaTreatmentPage />;
  }

  // Dedicated bespoke redesign for PCOS / PCOD Treatment
  if (
    slug === "pcos-pcod" ||
    slug === "pcos-pcod-treatment-in-homeopathy" ||
    slug === "pcos" ||
    slug === "pcod"
  ) {
    return <PcosPcodTreatmentPage />;
  }

  // Dedicated bespoke redesign for Menstrual Disorders Treatment
  if (
    slug === "menstrual-disorders" ||
    slug === "menstrual-disorders-treatment-in-homeopathy"
  ) {
    return <MenstrualDisordersTreatmentPage />;
  }

  // Dedicated bespoke redesign for Fertility Support Treatment
  if (
    slug === "fertility-support" ||
    slug === "fertility-support-treatment-in-homeopathy"
  ) {
    return <FertilitySupportTreatmentPage />;
  }

  // Dedicated bespoke redesign for Menopause Support Treatment
  if (
    slug === "menopause" ||
    slug === "menopause-support-treatment-in-homeopathy"
  ) {
    return <MenopauseSupportTreatmentPage />;
  }

  // Dedicated bespoke redesign for IBS Treatment (keeping existing /treatments/ibs URL)
  if (slug === "ibs") {
    return <IbsTreatmentPage />;
  }

  // Dedicated bespoke redesign for Acidity & GERD Treatment (keeping existing /treatments/acidity-gerd URL)
  if (slug === "acidity-gerd") {
    return <AcidityGerdTreatmentPage />;
  }

  // Dedicated bespoke redesign for Ulcerative Colitis Support Treatment (keeping existing /treatments/ulcerative-colitis URL)
  if (slug === "ulcerative-colitis") {
    return <UlcerativeColitisTreatmentPage />;
  }

  // Dedicated bespoke redesign for Constipation Relief Treatment (keeping existing /treatments/constipation URL)
  if (slug === "constipation") {
    return <ConstipationTreatmentPage />;
  }

  // Dedicated bespoke redesign for Allergic Rhinitis Treatment (keeping existing /treatments/allergic-rhinitis URL)
  if (slug === "allergic-rhinitis") {
    return <AllergicRhinitisTreatmentPage />;
  }

  // Dedicated bespoke redesign for Asthma Care Treatment (keeping existing /treatments/asthma URL)
  if (slug === "asthma") {
    return <AsthmaCareTreatmentPage />;
  }

  // Retrieve condition info from data helper. If slug isn't matched, provide fallback
  const condition: ConditionInfo = treatmentsData[slug] || {
    title: (resolvedParams?.slug || "Condition").charAt(0).toUpperCase() + (resolvedParams?.slug || "").slice(1).replace("-", " "),
    symptoms: [
      "Localized physical symptoms and metabolic imbalances",
      "Chronic discomfort or recurring symptom flares",
      "Reduced physical energy or structural stress"
    ],
    causes: [
      "Systemic constitutional factors and metabolic imbalances",
      "Environmental stressors or individual sensitivities",
      "Immune or neurovascular reactivity patterns"
    ],
    whenToSee: "Consult a verified medical professional if symptoms recur frequently, interfere with your quality of life, or worsen over time.",
    howHelps: "Homeopathy focuses on the full constitutional profile, choosing gentle micro-dilutions that support natural bodily recuperation alongside lifestyle adjustments.",
    approach: [
      "Comprehensive physical and metabolic case study mapping.",
      "Individualized constitutional remedies tailored to patient symptom picture.",
      "Guidance on diet, triggers, and stress mitigation."
    ],
    duration: "Individualized progress is evaluated over 3 to 6 months of systematic constitutional care.",
    faqs: [
      { q: "Is homeopathy suitable for chronic conditions?", a: "Yes, constitutional homeopathy is designed specifically to address individual chronic susceptibilities with personalized, non-suppressive remedies." },
      { q: "Can I consult online?", a: "Yes, VitaHomeo offers complete online consultations via secure video/audio calls with verified specialists." }
    ],
    related: [
      { name: "Skin Care", slug: "eczema" },
      { name: "PCOS Management", slug: "pcos-pcod" }
    ],
    reviewer: REVIEWER_TEJASWI
  };

  const reviewer = condition.reviewer || REVIEWER_TEJASWI;
  const whatsappBookingUrl = `https://wa.me/917765991145?text=${encodeURIComponent(
    `Hi VitaHomeo! I would like to book a consultation for ${condition.title} with ${reviewer.name} (Fee: ₹499). Could you please guide me with available slots?`
  )}`;

  // Structured Schema data JSON-LD (MedicalWebPage + FAQPage)
  const jsonLdGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "name": `${condition.title} Homeopathy Treatment Guide`,
        "url": `https://www.vitahomeo.com/treatments/${slug}`,
        "description": `Comprehensive clinical guide on symptoms, causes, and constitutional homeopathic care for ${condition.title}.`,
        "reviewedBy": {
          "@type": "Physician",
          "name": reviewer.name,
          "medicalSpecialty": reviewer.title,
          "telephone": "+91-77659-91145"
        },
        "about": {
          "@type": "MedicalCondition",
          "name": condition.title,
          "possibleTreatment": [
            {
              "@type": "MedicalTherapy",
              "name": "Constitutional Homeopathy"
            }
          ],
          "signOrSymptom": condition.symptoms.map(s => ({
            "@type": "MedicalSignOrSymptom",
            "name": s
          }))
        }
      },
      {
        "@type": "FAQPage",
        "mainEntity": condition.faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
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

      <main className="flex-1 w-full pb-20 pt-28 space-y-12">
        
        {/* Breadcrumb */}
        <div className="max-w-5xl mx-auto px-4 text-xs text-muted-text dark:text-[#71806c] font-semibold flex items-center gap-2">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span>/</span>
          <Link href="/treatment" className="hover:text-brand">Treatments</Link>
          <span>/</span>
          <span className="text-ink dark:text-white font-bold">{condition.title}</span>
        </div>

        {/* Hero Card */}
        <section className="max-w-5xl mx-auto px-4">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-4 max-w-xl">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="inline-block text-[10px] font-bold text-brand bg-brand/10 dark:bg-brand/20 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  Homeopathy Treatment Guide
                </span>
                <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" /> Medically Reviewed
                </span>
              </div>

              {/* Exactly one H1 for SEO */}
              <h1 className="text-3xl md:text-5xl font-black text-ink dark:text-white leading-tight">
                {condition.title} Treatment in Homeopathy
              </h1>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] font-semibold leading-relaxed">
                Explore symptoms, constitutional causes, and individualized clinical care options. Consult verified practitioners online for tailored support.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-2.5 w-full md:w-auto shrink-0">
              <a 
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-sm hover:scale-[1.01] transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Consult Specialist</span>
              </a>
              <Link 
                href={`/doctors/${reviewer.slug}`} 
                className="px-6 py-3 bg-white dark:bg-[#101c0f] text-brand border border-brand/20 dark:border-[#1d2a1a] hover:bg-brand hover:text-white font-bold text-xs rounded-xl shadow-sm transition-all text-center"
              >
                View Reviewer Profile
              </Link>
            </div>
          </div>
        </section>

        {/* E-E-A-T Medical Reviewer Banner */}
        <section className="max-w-5xl mx-auto px-4">
          <div className="p-4 md:p-5 rounded-2xl bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] bg-bg-soft shrink-0">
                <Image
                  src={reviewer.image}
                  alt={reviewer.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-bold text-brand uppercase tracking-wider flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-brand" /> Clinical Review
                  </span>
                  <span className="text-[10px] text-muted-text dark:text-[#71806c] font-semibold">• E-E-A-T Verified</span>
                </div>
                <Link 
                  href={`/doctors/${reviewer.slug}`}
                  className="text-sm font-bold text-ink dark:text-white hover:text-brand transition-colors block"
                >
                  {reviewer.name}
                </Link>
                <p className="text-[11px] text-body-text/80 dark:text-[#8ea088] font-medium">
                  {reviewer.degree} · <span className="font-semibold text-ink dark:text-white">{reviewer.registration}</span>
                </p>
              </div>
            </div>

            <Link
              href={`/doctors/${reviewer.slug}`}
              className="text-xs font-bold text-brand hover:underline inline-flex items-center gap-1 shrink-0 self-end sm:self-center"
            >
              <span>Read Full Credentials</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* Content sections grid */}
        <section className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Educational Content */}
          <div className="md:col-span-8 space-y-8">
            
            {/* Symptoms & Causes */}
            <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[24px] p-6 shadow-sm space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-ink dark:text-white mb-3">Recognized Symptoms</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  {condition.symptoms.map((sym, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand shrink-0 mt-1.5" />
                      <span>{sym}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-line-custom/50 dark:border-[#1d2a1a]/50">
                <h2 className="text-base font-extrabold text-ink dark:text-white mb-3">Potential Triggers & Causes</h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  {condition.causes.map((cause, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0ea98b] shrink-0 mt-1.5" />
                      <span>{cause}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* When to see doctor & How homeopathy helps */}
            <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[24px] p-6 shadow-sm space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-ink dark:text-white mb-2">When to Seek Medical Attention</h2>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-semibold">
                  {condition.whenToSee}
                </p>
              </div>

              <div className="pt-6 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 space-y-3">
                <h2 className="text-base font-extrabold text-ink dark:text-white">How Homeopathic Care Approaches This Condition</h2>
                <p className="text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-semibold">
                  {condition.howHelps}
                </p>
              </div>
            </div>

            {/* Treatment Approach & Duration */}
            <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[24px] p-6 shadow-sm space-y-6">
              <div>
                <h2 className="text-base font-extrabold text-ink dark:text-white mb-3">Clinical Evaluation Approach</h2>
                <ul className="space-y-3 text-xs font-semibold text-body-text dark:text-[#aebba8]">
                  {condition.approach.map((ap, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-5 h-5 rounded-full bg-brand/10 text-brand flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      </div>
                      <span className="mt-0.5">{ap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-6 border-t border-line-custom/50 dark:border-[#1d2a1a]/50 flex items-center gap-3">
                <Clock className="w-6 h-6 text-brand shrink-0" />
                <div>
                  <h2 className="text-xs text-muted-text dark:text-[#71806c] uppercase tracking-wider font-bold">Treatment Evaluation Timeline</h2>
                  <span className="text-xs font-bold text-ink dark:text-white block mt-0.5">{condition.duration}</span>
                </div>
              </div>
            </div>

            {/* Condition Specific FAQs */}
            <div className="space-y-3">
              <h2 className="text-base font-extrabold text-ink dark:text-white mb-4">Frequently Asked Questions</h2>
              {condition.faqs.map((faq, fIdx) => (
                <details 
                  key={fIdx} 
                  className="group bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-xl overflow-hidden shadow-sm"
                >
                  <summary className="w-full px-4 py-3 flex items-center justify-between text-left font-bold text-xs text-ink dark:text-white cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
                    <span>{faq.q}</span>
                    <span className="text-brand group-open:rotate-180 transition-transform">▼</span>
                  </summary>
                  <div className="px-4 pb-4 pt-1 text-xs text-body-text dark:text-[#aebba8] leading-relaxed font-semibold border-t border-line-custom/50 dark:border-[#1d2a1a]/50">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>

          </div>

          {/* Right Column: High-Converting Specialist Booking Pathway */}
          <div className="md:col-span-4 space-y-6 sticky top-24">
            
            {/* Direct Specialist Card */}
            <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[24px] p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl overflow-hidden border border-line-custom dark:border-[#1d2a1a] bg-bg-soft shrink-0">
                  <Image
                    src={reviewer.image}
                    alt={reviewer.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-brand uppercase tracking-wider block">Recommended Specialist</span>
                  <h3 className="text-sm font-bold text-ink dark:text-white">{reviewer.name}</h3>
                  <span className="text-[10px] text-muted-text dark:text-[#71806c] font-semibold block">{reviewer.title}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-bg-soft/70 dark:bg-[#162315]/70 border border-line-custom/60 dark:border-[#1d2a1a] space-y-1.5 text-[11px] font-semibold text-body-text dark:text-[#aebba8]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>30–40 Min In-Depth Video Call</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Digital Prescription on WhatsApp</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Personalized Dosage & Care Guidance</span>
                </div>
              </div>
              
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-11 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book on WhatsApp</span>
              </a>

              <Link
                href={`/doctors/${reviewer.slug}`}
                className="w-full h-9 bg-bg-soft dark:bg-[#162315] hover:bg-brand/10 text-brand font-bold text-[11px] rounded-xl flex items-center justify-center transition-all border border-brand/20 dark:border-[#1d2a1a]"
              >
                View Doctor Profile & Reviews
              </Link>
            </div>

            {/* Related Conditions */}
            <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[24px] p-6 shadow-sm space-y-3">
              <h3 className="text-xs font-black text-ink dark:text-white uppercase tracking-wider">Related Clinical Guides</h3>
              <ul className="space-y-2">
                {condition.related.map((rel) => (
                  <li key={rel.slug}>
                    <Link 
                      href={`/treatments/${rel.slug}`}
                      className="text-xs font-bold text-brand hover:underline flex items-center gap-1"
                    >
                      <span>{rel.name}</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </section>

        {/* Meet Our Verified Practitioners (3 Random Doctors + Explore More Doctors) */}
        <section className="max-w-5xl mx-auto px-4">
          <div className="bg-white dark:bg-[#101c0f] border border-line-custom dark:border-[#1d2a1a] rounded-[28px] p-6 md:p-8 shadow-sm space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-brand uppercase tracking-wider">Verified Practitioners</span>
              <h2 className="text-2xl md:text-3xl font-extrabold text-ink dark:text-white font-display">
                Consult Verified Doctors for {condition.title}
              </h2>
              <p className="text-xs md:text-sm text-body-text dark:text-[#aebba8] font-medium">
                Every practitioner on VitaHomeo clears identity and registration checks. View a doctor&apos;s full profile or browse the full directory below.
              </p>
            </div>
            <RandomTreatmentDoctors
              conditionLabel={`${condition.title} treatment in homeopathy`}
              cardTone="soft"
            />
          </div>
        </section>

        {/* Regulatory & Safety Clinical Disclaimer */}
        <section className="max-w-5xl mx-auto px-4">
          <div className="p-5 rounded-2xl border border-line-custom dark:border-[#1d2a1a] bg-bg-soft dark:bg-[#162315] space-y-2">
            <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400 font-bold text-xs uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              <span>Medical & Statutory Disclaimer</span>
            </div>
            <p className="text-[11px] text-body-text/85 dark:text-[#8ea088] font-medium leading-relaxed">
              The clinical guides on VitaHomeo are authored and reviewed by registered medical practitioners solely for general health literacy. In compliance with the Drugs and Magic Remedies (Objectionable Advertisements) Act, 1954 and Indian Telemedicine Guidelines, VitaHomeo does not guarantee absolute cures or immediate resolution of chronic pathology. Homeopathic care acts as an individualized constitutional modality. Patients should never alter, reduce, or stop essential pharmaceutical prescriptions (such as for hypertension, cardiac care, or diabetes) without direct clinical authorization from their primary treating physician.
            </p>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}

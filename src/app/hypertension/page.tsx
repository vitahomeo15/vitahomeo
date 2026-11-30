import { Metadata } from "next";
import { HypertensionPage } from "@/components/treatments/HypertensionPage";

export const metadata: Metadata = {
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

export default function Page() {
  return <HypertensionPage />;
}

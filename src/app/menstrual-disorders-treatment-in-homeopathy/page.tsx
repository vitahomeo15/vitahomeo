import type { Metadata } from "next";
import { MenstrualDisordersTreatmentPage } from "@/components/treatments/MenstrualDisordersTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Menstrual Disorders Treatment in Homeopathy | Cramps, Cycles & Care | VitaHomeo",
    description:
      "Looking for menstrual disorders treatment in homeopathy? Learn about period cramps, heavy bleeding, late cycles, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/menstrual-disorders-treatment-in-homeopathy",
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

export default function MenstrualDisordersTreatmentRoute() {
  return <MenstrualDisordersTreatmentPage />;
}

import type { Metadata } from "next";
import { PcosPcodTreatmentPage } from "@/components/treatments/PcosPcodTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy",
  },
  openGraph: {
    title: "PCOS / PCOD Treatment in Homeopathy | Periods, Hormones & Care | VitaHomeo",
    description:
      "Looking for PCOS / PCOD treatment in homeopathy? Learn about irregular periods, hormone balance, simple daily habits, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/pcos-pcod-treatment-in-homeopathy",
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

export default function PcosPcodTreatmentRoute() {
  return <PcosPcodTreatmentPage />;
}

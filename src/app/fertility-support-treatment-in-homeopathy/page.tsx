import type { Metadata } from "next";
import { FertilitySupportTreatmentPage } from "@/components/treatments/FertilitySupportTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Fertility Support Treatment in Homeopathy | Ovulation, Health & Care | VitaHomeo",
    description:
      "Looking for fertility support treatment in homeopathy? Learn about ovulation health, couple evaluation, daily nutrition, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/fertility-support-treatment-in-homeopathy",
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

export default function FertilitySupportTreatmentRoute() {
  return <FertilitySupportTreatmentPage />;
}

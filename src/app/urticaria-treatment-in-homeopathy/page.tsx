import type { Metadata } from "next";
import { UrticariaTreatmentPage } from "@/components/treatments/UrticariaTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Urticaria Treatment in Homeopathy | Hives, Triggers & Relief | VitaHomeo",
    description:
      "Looking for urticaria treatment in homeopathy? Learn about itchy red hives, common flare triggers, cool daily care, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/urticaria-treatment-in-homeopathy",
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

export default function UrticariaTreatmentRoute() {
  return <UrticariaTreatmentPage />;
}

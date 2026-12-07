import type { Metadata } from "next";
import { AcneTreatmentPage } from "@/components/treatments/AcneTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/acne-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Acne Treatment in Homeopathy | Pimples, Triggers & Care | VitaHomeo",
    description:
      "Looking for acne treatment in homeopathy? Learn about pimple types, hormonal triggers, gentle face care, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/acne-treatment-in-homeopathy",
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

export default function AcneTreatmentRoute() {
  return <AcneTreatmentPage />;
}

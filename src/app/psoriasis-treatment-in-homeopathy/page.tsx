import type { Metadata } from "next";
import { PsoriasisTreatmentPage } from "@/components/treatments/PsoriasisTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/psoriasis-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Psoriasis Treatment in Homeopathy | Symptoms, Triggers & Care | VitaHomeo",
    description:
      "Looking for psoriasis treatment in homeopathy? Learn about thick scaly plaques, flare triggers, gentle skin care, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/psoriasis-treatment-in-homeopathy",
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

export default function PsoriasisTreatmentRoute() {
  return <PsoriasisTreatmentPage />;
}

import type { Metadata } from "next";
import { VitiligoTreatmentPage } from "@/components/treatments/VitiligoTreatmentPage";

export const metadata: Metadata = {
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
    canonical: "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Vitiligo Treatment in Homeopathy | White Patches, Triggers & Care | VitaHomeo",
    description:
      "Looking for vitiligo treatment in homeopathy? Learn about white skin patches, autoimmune causes, sun safety, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/vitiligo-treatment-in-homeopathy",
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

export default function VitiligoTreatmentRoute() {
  return <VitiligoTreatmentPage />;
}

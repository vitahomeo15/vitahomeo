import { Metadata } from "next";
import { EczemaTreatmentPage } from "@/components/treatments/EczemaTreatmentPage";

export const metadata: Metadata = {
  title: "Eczema Treatment in Homeopathy | Symptoms, Triggers & Relief | VitaHomeo",
  description: "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and consult verified doctors at VitaHomeo.",
  keywords: "Eczema Treatment in Homeopathy, homeopathy for eczema, atopic dermatitis homeopathy, dry itchy skin relief, hand eczema care, eczema triggers, non-steroidal skin support",
  alternates: {
    canonical: "https://www.vitahomeo.com/eczema-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Eczema Treatment in Homeopathy | Symptoms, Triggers & Relief | VitaHomeo",
    description: "Looking for eczema treatment in homeopathy? Learn about dry itchy skin symptoms, flare triggers, daily soothing habits, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/eczema-treatment-in-homeopathy",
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

export default function Page() {
  return <EczemaTreatmentPage />;
}

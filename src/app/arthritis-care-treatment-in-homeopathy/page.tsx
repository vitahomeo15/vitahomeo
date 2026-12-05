import { Metadata } from "next";
import { ArthritisCarePage } from "@/components/treatments/ArthritisCarePage";

export const metadata: Metadata = {
  title: "Arthritis Care Treatment in Homeopathy | Symptoms, Causes & Relief | VitaHomeo",
  description: "Looking for arthritis care treatment in homeopathy? Learn about joint pain types, symptoms, safe daily care, and online consultations with verified doctors at VitaHomeo.",
  keywords: "Arthritis Care Treatment in Homeopathy, homeopathy for arthritis, joint pain homeopathy, osteoarthritis support, rheumatoid arthritis care, gout homeopathic consultation, morning stiffness relief",
  alternates: {
    canonical: "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Arthritis Care Treatment in Homeopathy | Symptoms, Causes & Relief | VitaHomeo",
    description: "Looking for arthritis care treatment in homeopathy? Learn about joint pain types, symptoms, safe daily care, and online consultations with verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/arthritis-care-treatment-in-homeopathy",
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

export default function Page() {
  return <ArthritisCarePage />;
}

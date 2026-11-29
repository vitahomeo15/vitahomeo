import { Metadata } from "next";
import { DiabetesSupportPage } from "@/components/treatments/DiabetesSupportPage";

export const metadata: Metadata = {
  title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
  description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
  keywords: "Diabetes Treatement in Homeopathy, Diabetes symptoms, types of diabetes, homeopathy and diabetes, diabetes consultation, diabetes care, homeopathic treatment for diabetes",
  alternates: {
    canonical: "https://www.vitahomeo.com/diabetes-support",
  },
  openGraph: {
    title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
    description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/diabetes-support",
    siteName: "VitaHomeo",
    locale: "en_IN",
    type: "article",
    images: [
      {
        url: "/treatments/diabetes/online-diabetes-doctor-consultation.jpg",
        width: 1024,
        height: 576,
        alt: "Online Doctor Consultation for Diabetes Care at VitaHomeo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diabetes Care and Management | Online Consultation at VitaHomeo",
    description: "Learn about diabetes symptoms, types, causes, diagnosis and management. Explore online consultations with verified homeopathic doctors at VitaHomeo.",
    images: ["/treatments/diabetes/online-diabetes-doctor-consultation.jpg"],
  },
};

export default function Page() {
  return <DiabetesSupportPage />;
}

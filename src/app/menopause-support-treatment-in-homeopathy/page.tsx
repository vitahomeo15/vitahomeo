import type { Metadata } from "next";
import { MenopauseSupportTreatmentPage } from "@/components/treatments/MenopauseSupportTreatmentPage";

export const metadata: Metadata = {
  title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
  description:
    "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
  keywords: [
    "Menopause Support Treatment in Homeopathy",
    "homeopathy for menopause",
    "hot flashes homeopathic treatment",
    "perimenopause care homeopathy",
    "night sweats natural care",
    "menopause online consultation",
    "VitaHomeo menopause care",
  ],
  alternates: {
    canonical: "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy",
  },
  openGraph: {
    title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
    description:
      "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
    url: "https://www.vitahomeo.com/menopause-support-treatment-in-homeopathy",
    type: "website",
    images: [
      {
        url: "/treatments/menopause/menopause-support-treatment-homeopathy-consultation.jpg",
        width: 1200,
        height: 675,
        alt: "Menopause support treatment in homeopathy consultation at home with VitaHomeo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Menopause Support Treatment in Homeopathy | Hot Flashes & Care | VitaHomeo",
    description:
      "Looking for menopause support treatment in homeopathy? Learn about hot flashes, sleep changes, bone health, and consult verified doctors at VitaHomeo.",
    images: ["/treatments/menopause/menopause-support-treatment-homeopathy-consultation.jpg"],
  },
};

export default function MenopauseSupportTreatmentRoute() {
  return <MenopauseSupportTreatmentPage />;
}

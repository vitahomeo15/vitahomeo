import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    dangerouslyAllowSVG: true,
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/blog/:path*",
        destination: "/",
        permanent: false,
      },
      {
        source: "/online-homeopathy-consultation",
        destination: "/doctors",
        permanent: true,
      },
      {
        source: "/treatments",
        destination: "/treatment",
        permanent: true,
      },
      {
        source: "/doctors/in/:location*",
        destination: "/doctor/:location*",
        permanent: true,
      },
      {
        source: "/doctor",
        destination: "/doctors",
        permanent: true,
      },
      {
        source: "/reviews",
        destination: "/treatment",
        permanent: true,
      },
      {
        source: "/reviews/write",
        destination: "/treatment",
        permanent: true,
      },
      {
        source: "/diabetes-support",
        destination: "/treatments/diabetes-support",
        permanent: true,
      },
      {
        source: "/hypertension",
        destination: "/treatments/hypertension",
        permanent: true,
      },
      {
        source: "/arthritis-care-treatment-in-homeopathy",
        destination: "/treatments/arthritis",
        permanent: true,
      },
      {
        source: "/treatments/arthritis-care-treatment-in-homeopathy",
        destination: "/treatments/arthritis",
        permanent: true,
      },
      {
        source: "/eczema-treatment-in-homeopathy",
        destination: "/treatments/eczema",
        permanent: true,
      },
      {
        source: "/treatments/eczema-treatment-in-homeopathy",
        destination: "/treatments/eczema",
        permanent: true,
      },
      {
        source: "/psoriasis-treatment-in-homeopathy",
        destination: "/treatments/psoriasis",
        permanent: true,
      },
      {
        source: "/treatments/psoriasis-treatment-in-homeopathy",
        destination: "/treatments/psoriasis",
        permanent: true,
      },
      {
        source: "/acne-treatment-in-homeopathy",
        destination: "/treatments/acne",
        permanent: true,
      },
      {
        source: "/treatments/acne-treatment-in-homeopathy",
        destination: "/treatments/acne",
        permanent: true,
      },
      {
        source: "/vitiligo-treatment-in-homeopathy",
        destination: "/treatments/vitiligo",
        permanent: true,
      },
      {
        source: "/treatments/vitiligo-treatment-in-homeopathy",
        destination: "/treatments/vitiligo",
        permanent: true,
      },
      {
        source: "/urticaria-treatment-in-homeopathy",
        destination: "/treatments/urticaria",
        permanent: true,
      },
      {
        source: "/treatments/urticaria-treatment-in-homeopathy",
        destination: "/treatments/urticaria",
        permanent: true,
      },
      {
        source: "/pcos-pcod-treatment-in-homeopathy",
        destination: "/treatments/pcos-pcod",
        permanent: true,
      },
      {
        source: "/treatments/pcos-pcod-treatment-in-homeopathy",
        destination: "/treatments/pcos-pcod",
        permanent: true,
      },
      {
        source: "/menstrual-disorders-treatment-in-homeopathy",
        destination: "/treatments/menstrual-disorders",
        permanent: true,
      },
      {
        source: "/treatments/menstrual-disorders-treatment-in-homeopathy",
        destination: "/treatments/menstrual-disorders",
        permanent: true,
      },
      {
        source: "/fertility-support-treatment-in-homeopathy",
        destination: "/treatments/fertility-support",
        permanent: true,
      },
      {
        source: "/treatments/fertility-support-treatment-in-homeopathy",
        destination: "/treatments/fertility-support",
        permanent: true,
      },
      {
        source: "/menopause-support-treatment-in-homeopathy",
        destination: "/treatments/menopause",
        permanent: true,
      },
      {
        source: "/treatments/menopause-support-treatment-in-homeopathy",
        destination: "/treatments/menopause",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;

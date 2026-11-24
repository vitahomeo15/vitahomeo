import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Homeopathy & Holistic Health Blog | VitaHomeo",
  description:
    "Explore evidence-informed articles on constitutional homeopathy, lifestyle care, hormonal balance, and holistic wellness from verified practitioners.",
  alternates: {
    canonical: "https://www.vitahomeo.com/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "name": "VitaHomeo Wellness & Homeopathy Blog",
        "url": "https://www.vitahomeo.com/blog",
        "description":
          "Evidence-informed guides on constitutional homeopathy, online telemedicine benefits, hormonal health, and lifestyle wellness.",
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.vitahomeo.com",
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Blog",
            "item": "https://www.vitahomeo.com/blog",
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}

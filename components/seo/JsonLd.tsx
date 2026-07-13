const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://vgen.studio/#organization",
      name: "Vgen Studio",
      url: "https://vgen.studio",
      email: "support@vgen.studio",
      logo: "https://vgen.studio/og.png",
      sameAs: [
        "https://youtube.com/@vgenstudio",
        "https://www.linkedin.com/company/vgen-placeholder",
        "https://www.instagram.com/vgen.placeholder/",
        "https://x.com/vgen_placeholder",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://vgen.studio/#local",
      name: "Vgen Studio",
      image: "https://vgen.studio/og.png",
      url: "https://vgen.studio",
      email: "support@vgen.studio",
      telephone: "+918421012788",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Goa",
        addressCountry: "IN",
      },
      areaServed: ["IN", "Worldwide"],
      serviceType: [
        "Web Development",
        "AI Agent Automation",
        "Content Creation",
      ],
      priceRange: "$$",
    },
    {
      "@type": "WebSite",
      "@id": "https://vgen.studio/#website",
      url: "https://vgen.studio",
      name: "Vgen Studio",
      description:
        "Vgen Studio is a newly launched digital production studio in Goa for web development, AI agent automation, and content creation.",
      publisher: { "@id": "https://vgen.studio/#organization" },
      inLanguage: "en",
    },
    {
      "@type": "FAQPage",
      "@id": "https://vgen.studio/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What does Vgen do?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Vgen is a newly launched digital production studio in Goa, India, specializing in web development, AI agent automation, and content creation. The public portfolio currently features personal team projects while the studio opens for first clients.",
          },
        },
        {
          "@type": "Question",
          name: "Where is Vgen based?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Vgen is based in Goa, India, and works with clients across India and worldwide.",
          },
        },
        {
          "@type": "Question",
          name: "What services does Vgen offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Vgen offers Next.js and modern web development, AI agent automation workflows, and high-impact content creation and campaigns.",
          },
        },
        {
          "@type": "Question",
          name: "How can I contact Vgen?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Reach Vgen on WhatsApp at +91 84210 12788 or email support@vgen.studio.",
          },
        },
      ],
    },
  ],
};

export default function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

import { BUSINESS_INFO } from "@/lib/businessConfig";

export const LocalBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS_INFO.name,
  url: BUSINESS_INFO.website,
  logo: "https://yatratempotraveller.com/logo.png",
  image: "https://yatratempotraveller.com/og-image.jpg",
  description:
    "Premium tempo traveller service in Varanasi, Ayodhya, and North India.",
  address: {
    "@type": "PostalAddress",
    ...BUSINESS_INFO.address,
  },
  telephone: BUSINESS_INFO.telephone,
  priceRange: "₹",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1250",
  },
};

export const BreadcrumbList = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: it.item,
  })),
});

export function FAQPage(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export const RouteServiceSchema = (route: string, slug: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",

  name: `Tempo Traveller Booking ${route}`,
  description: `View an indicative Tempo Traveller fare estimate for ${route}. Request a final quote based on your itinerary and confirm all inclusions before booking.`,

  provider: {
    "@type": ["LocalBusiness", "TaxiService"],
    name: BUSINESS_INFO.name,
    url: BUSINESS_INFO.website,
    telephone: BUSINESS_INFO.telephone,
    priceRange: "Starts ₹18/km",

    image: "https://yatratempotraveller.com/ytfavicon.png",

    address: {
      "@type": "PostalAddress",
      ...BUSINESS_INFO.address
    },

    areaServed: [
      "Varanasi",
      "Lucknow",
      "Ayodhya",
      "Prayagraj",
      "Uttar Pradesh"
    ]
  },

  areaServed: "Uttar Pradesh",

  image: "https://yatratempotraveller.com/vehicles/12-seater-chiku.jpg",
  url: `https://yatratempotraveller.com/${slug}`
});

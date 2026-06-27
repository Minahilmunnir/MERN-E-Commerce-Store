/**
 * Structured Data (JSON-LD) helpers — Google uses these for rich results in SERPs.
 */

const BASE_URL = "https://shopx.com";
const SITE_NAME = "ShopX";

export const getOrganizationSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: BASE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${BASE_URL}/logo.png`,
    width: 200,
    height: 60,
  },
  sameAs: [
    "https://www.facebook.com/shopx",
    "https://www.instagram.com/shopx",
    "https://twitter.com/shopx",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "English",
  },
});

export const getWebsiteSchema = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: BASE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${BASE_URL}/search/{search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
});

export const getProductSchema = (product) => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  description: product.description,
  image: product.image,
  sku: product._id,
  brand: {
    "@type": "Brand",
    name: product.brand,
  },
  offers: {
    "@type": "Offer",
    url: `${BASE_URL}/product/${product._id}`,
    priceCurrency: "USD",
    price: product.price,
    availability:
      product.countInStock > 0
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    seller: {
      "@type": "Organization",
      name: SITE_NAME,
    },
  },
  ...(product.numReviews > 0 && {
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating?.toFixed(1),
      reviewCount: product.numReviews,
      bestRating: "5",
      worstRating: "1",
    },
  }),
  ...(product.reviews?.length > 0 && {
    review: product.reviews.slice(0, 5).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: "5",
      },
      reviewBody: r.comment,
    })),
  }),
});

export const getBreadcrumbSchema = (items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: `${BASE_URL}${item.path}`,
  })),
});

export const getItemListSchema = (products) => ({
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: products.slice(0, 10).map((product, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `${BASE_URL}/product/${product._id}`,
    name: product.name,
  })),
});

export const getFAQSchema = (faqs) => ({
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
});

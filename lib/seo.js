import { SITE, STAY, BNB } from "./config";
import { getDict } from "./i18n";

/* Données structurées Schema.org partagées. Uniquement des faits vérifiables : ni note ni avis inventés. */
const ORG_ID = `${SITE.url}/#organization`;
const SITE_ID = `${SITE.url}/#website`;

export function siteGraph() {
  const sameAs = [SITE.instagram && `https://instagram.com/${SITE.instagram}`].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: SITE.name,
        url: SITE.url,
        logo: `${SITE.url}/icon.svg`,
        ...(SITE.email ? { email: SITE.email } : {}),
        ...(SITE.whatsapp ? { telephone: `+${SITE.whatsapp}` } : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": SITE_ID,
        name: SITE.name,
        url: SITE.url,
        publisher: { "@id": ORG_ID },
        inLanguage: ["fr", "en"],
      },
    ],
  };
}

export function rentalLd(locale) {
  const t = getDict(locale);
  return {
    "@context": "https://schema.org",
    "@type": "BedAndBreakfast",
    "@id": `${SITE.url}/#dar-nejma`,
    name: `${SITE.house}, Oualidia`,
    description: t.meta.description,
    url: `${SITE.url}/${locale}`,
    ...(SITE.whatsapp ? { telephone: `+${SITE.whatsapp}` } : {}),
    brand: { "@id": ORG_ID },
    image: [`${SITE.url}/og.jpg`, `${SITE.url}/photos/salon.webp`, `${SITE.url}/photos/rooftop-jour.webp`],
    address: {
      "@type": "PostalAddress",
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    checkinTime: "15:00",
    checkoutTime: "11:00",
    petsAllowed: false,
    priceRange: `${BNB.nightlyPrice} € / ${locale === "fr" ? "nuit" : "night"}`,
    availableLanguage: ["fr", "en", "ar"],
    containsPlace: {
      "@type": "Accommodation",
      additionalType: "EntirePlace",
      occupancy: { "@type": "QuantitativeValue", maxValue: STAY.maxGuests },
      numberOfBedrooms: 2,
      amenityFeature: [
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Toit-terrasse" : "Rooftop terrace", value: true },
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Cuisine équipée" : "Kitchen", value: true },
        { "@type": "LocationFeatureSpecification", name: "Wifi", value: true },
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Piscine" : "Pool", value: true },
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Petit-déjeuner compris" : "Breakfast included", value: true },
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Parking privé gratuit" : "Free private parking", value: true },
        { "@type": "LocationFeatureSpecification", name: locale === "fr" ? "Terrasse vue mer" : "Sea-view terrace", value: true },
      ],
    },
    makesOffer: {
      "@type": "Offer",
      name: locale === "fr" ? "Séjour en B&B, suite privée" : "B&B stay, private suite",
      url: `${SITE.url}/${locale}#reserver`,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: BNB.nightlyPrice,
        priceCurrency: "EUR",
        unitText: locale === "fr" ? "par nuit" : "per night",
      },
    },
    inLanguage: locale,
  };
}

/** Fil d'Ariane : [[nom, chemin], …] */
export function breadcrumbLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE.url}${path}`,
    })),
  };
}

export function articleLd({ locale, path, title, description, updated, image }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: locale,
    url: `${SITE.url}${path}`,
    mainEntityOfPage: `${SITE.url}${path}`,
    image: `${SITE.url}${image}`,
    datePublished: updated,
    dateModified: updated,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: { "@type": "Place", name: "Oualidia", geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng } },
  };
}

/** Métadonnées d'une page secondaire bilingue (canonique, hreflang, Open Graph complet) */
export function pageMeta({ locale, path, title, description, image = "/og.jpg" }) {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: { fr: `/fr${path}`, en: `/en${path}`, "x-default": `/fr${path}` },
    },
    openGraph: {
      type: "article",
      siteName: SITE.name,
      title,
      description,
      url: `/${locale}${path}`,
      locale: locale === "fr" ? "fr_FR" : "en_GB",
      alternateLocale: locale === "fr" ? ["en_GB"] : ["fr_FR"],
      images: [{ url: image, width: 1200, height: 630, alt: SITE.house }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Questions et réponses d'une page, pour les « Autres questions posées » */
export function faqLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function blogLd({ locale, title, description, posts }) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: title,
    description,
    inLanguage: locale,
    url: `${SITE.url}/${locale}/blog`,
    publisher: { "@id": ORG_ID },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      url: `${SITE.url}/${locale}/blog/${p.slug}`,
      datePublished: p.updated,
      image: `${SITE.url}/photos/excursion/${p.img}.webp`,
    })),
  };
}

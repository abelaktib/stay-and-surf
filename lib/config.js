/**
 * Réglages du séjour. C'est le seul fichier à modifier pour changer
 * les prix, la durée minimum, la capacité ou les coordonnées.
 */
export const SITE = {
  name: "Dar Nejma",
  house: "Dar Nejma",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://stayandsurf.com",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@stayandsurf.com",
  // Format international sans espaces ni +, ex. 212600000000
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "212660432158",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
  geo: { lat: 32.7333, lng: -9.0333 },
  address: { locality: "Oualidia", region: "Casablanca-Settat", country: "MA" },
  // Éditeur du site, affiché dans les informations légales (obligatoire avant la mise en ligne)
  legal: {
    owner: process.env.NEXT_PUBLIC_LEGAL_OWNER || "",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
    registration: process.env.NEXT_PUBLIC_LEGAL_REGISTRATION || "",
  },
};

/**
 * Logement seul en B&B (petit-déjeuner compris) : prix par nuit pour toute la maison.
 * Prix provisoire en attendant les tarifs définitifs du propriétaire.
 */
export const BNB = {
  minNights: 2,
  nightlyPrice: 100,
  // Même format que les saisons du séjour surf, prix par nuit pour la maison
  seasons: [],
};

export const FORMULAS = ["bnb", "surf"];

/**
 * Formule surf (cours compris, 4 à 5 cours selon l'heure d'arrivée).
 * Pack de 5 nuits : 195 € par personne à partir de 4 personnes, 255 € en dessous.
 * Séjour plus court : 57 € par nuit et par personne.
 * Nuits au-delà du pack : 57 € par nuit et par personne.
 */
export const SURF = {
  packNights: 5,
  groupSize: 4,
  packPriceGroup: 195,
  packPriceSmall: 255,
  nightlyPerPerson: 57,
  lessons: "4 à 5",
  lessonsEn: "4 to 5",
};

export const STAY = {
  maxGuests: 6, // 1 chambre double + chambre enfants, maison entière
  minNights: 2, // formule surf
  currency: "eur",
  /**
   * Part payée en ligne à la réservation. 1 = totalité, 0.3 = acompte de 30 %.
   */
  depositRate: 1,
  // Une demande de paiement bloque les dates pendant cette durée (30 min minimum chez Stripe)
  holdMinutes: 30,
};

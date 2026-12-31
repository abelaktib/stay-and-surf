/**
 * Réglages du séjour. C'est le seul fichier à modifier pour changer
 * les prix, la durée minimum, la capacité ou les coordonnées.
 */
/**
 * stayandsurf.com n'appartient pas à la maison (domaine en vente au 31/12/2026) :
 * une adresse ou un e-mail sur ce domaine enverrait Google et les clients ailleurs.
 * Le jour où il est acheté et branché sur Vercel, supprimer ce filtre et régler les variables.
 */
const owned = (v) => (v && !/(^|[/@.])stayandsurf\.com/i.test(v) ? v.replace(/\/$/, "") : "");

export const SITE = {
  name: "Dar Nejma",
  house: "Dar Nejma",
  url: owned(process.env.NEXT_PUBLIC_SITE_URL) || "https://stay-and-surf.vercel.app",
  // Vide tant qu'aucune boîte réelle n'est renseignée : le site propose alors WhatsApp
  email: owned(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  // Format international sans espaces ni +, ex. 212600000000
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "212660432158",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM || "",
  geo: { lat: 32.7333, lng: -9.0333 },
  address: { locality: "Ayir", region: "Casablanca-Settat", country: "MA" },
  // Éditeur du site, affiché dans les informations légales (obligatoire avant la mise en ligne)
  legal: {
    owner: process.env.NEXT_PUBLIC_LEGAL_OWNER || "",
    address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
    registration: process.env.NEXT_PUBLIC_LEGAL_REGISTRATION || "",
  },
};

/** Lien WhatsApp avec message prérempli (vide si aucun numéro) */
export const waLink = (message = "") =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}` : "";

/** Contact à citer dans un texte : e-mail s'il existe, sinon WhatsApp */
export const contactLabel = SITE.email || `WhatsApp +${SITE.whatsapp}`;

/**
 * Logement seul en B&B (petit-déjeuner compris) : prix par nuit pour toute la maison.
 * Tarif communiqué par le propriétaire.
 */
export const BNB = {
  minNights: 2,
  nightlyPrice: 49,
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
  maxGuests: 4, // capacité du logement
  minNights: 2, // formule surf
  currency: "eur",
  /**
   * Part payée en ligne à la réservation. 1 = totalité, 0.3 = acompte de 30 %.
   */
  depositRate: 1,
  // Une demande de paiement bloque les dates pendant cette durée (30 min minimum chez Stripe)
  holdMinutes: 30,
};

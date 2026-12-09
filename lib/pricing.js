import { STAY, BNB, SURF, FORMULAS } from "./config";

/* Dates manipulées en chaînes ISO "YYYY-MM-DD", calculs en UTC pour éviter les décalages horaires. */

export const parseISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
export const toISO = (d) => d.toISOString().slice(0, 10);
export const addDays = (iso, n) => {
  const d = parseISO(iso);
  d.setUTCDate(d.getUTCDate() + n);
  return toISO(d);
};
export const nightsBetween = (a, b) =>
  Math.round((parseISO(b) - parseISO(a)) / 86400000);

/** Liste des nuits [checkIn, checkOut) */
export function nightsOf(checkIn, checkOut) {
  const out = [];
  for (let d = checkIn; d < checkOut; d = addDays(d, 1)) out.push(d);
  return out;
}

function inRange(md, from, to) {
  return from <= to ? md >= from && md <= to : md >= from || md <= to;
}

/** Prix par personne de la formule surf pour un nombre de nuits et un groupe */
export function surfPerPerson(nights, guests) {
  if (nights < SURF.packNights) return nights * SURF.nightlyPerPerson;
  const pack = guests >= SURF.groupSize ? SURF.packPriceGroup : SURF.packPriceSmall;
  return pack + (nights - SURF.packNights) * SURF.nightlyPerPerson;
}

/**
 * Prix total en euros (arrondi à l'euro) pour un groupe.
 * Renvoie aussi le détail utile à l'affichage.
 */
/** Prix d'une nuit de la maison en B&B (saisons éventuelles comprises) */
export function nightlyRateFor(iso) {
  const md = iso.slice(5);
  const s = BNB.seasons.find((x) => inRange(md, x.from, x.to));
  return s ? s.nightlyPrice : BNB.nightlyPrice;
}

export const minNightsFor = (formula) => (formula === "bnb" ? BNB.minNights : STAY.minNights);

export function quote(checkIn, checkOut, guests, formula = "surf") {
  const nights = nightsOf(checkIn, checkOut);
  if (formula === "bnb") {
    // Prix pour toute la maison, quel que soit le nombre de voyageurs
    const total = nights.reduce((sum, n) => sum + nightlyRateFor(n), 0);
    const dueNow = Math.round(total * STAY.depositRate);
    return { formula, nights: nights.length, guests, perNight: Math.round(total / Math.max(1, nights.length)), total, dueNow, dueLater: total - dueNow };
  }
  const perPersonRounded = surfPerPerson(nights.length, guests);
  const total = perPersonRounded * guests;
  const dueNow = Math.round(total * STAY.depositRate);
  return {
    formula: "surf",
    nights: nights.length,
    guests,
    perPerson: perPersonRounded,
    pack: nights.length >= SURF.packNights,
    total,
    dueNow,
    dueLater: total - dueNow,
  };
}

/** Contrôle d'une demande : renvoie un code d'erreur ou null */
export const isISODate = (s) =>
  typeof s === "string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && toISO(parseISO(s)) === s;

export function validateStay({ checkIn, checkOut, guests, formula = "surf" }, blockedSet, today) {
  if (!FORMULAS.includes(formula)) return "formula";
  if (!isISODate(checkIn) || !isISODate(checkOut)) return "dates";
  if (checkIn < today) return "past";
  // Pas de réservation à plus de 18 mois (le calendrier n'affiche pas au-delà)
  if (checkIn > addDays(today, 550)) return "dates";
  const n = nightsBetween(checkIn, checkOut);
  if (n < minNightsFor(formula)) return "minNights";
  if (n > 60) return "maxNights";
  const g = typeof guests === "number" || /^\d+$/.test(String(guests)) ? Number(guests) : NaN;
  if (!Number.isInteger(g) || g < 1 || g > STAY.maxGuests) return "guests";
  if (nightsOf(checkIn, checkOut).some((d) => blockedSet.has(d))) return "unavailable";
  return null;
}

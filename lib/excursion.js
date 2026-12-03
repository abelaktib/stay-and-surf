import { addDays, isISODate, parseISO } from "./pricing";

/**
 * Réglages de l'excursion du samedi (flyer « Oualidia, sortie tous les samedis »).
 * C'est ici qu'on change le prix, les places, l'heure limite ou les samedis fermés.
 */
export const EXCURSION = {
  weekday: 6, // samedi (0 = dimanche)
  currency: "eur",
  priceAdult: 24, // 240 dh
  // Tarif réduit pour les enfants jusqu'à 11 ans (validé par le propriétaire)
  priceChild: 12,
  childAgeMax: 11,
  minPeople: 2, // « tarif à partir de 2 personnes réservées »
  maxPerBooking: 4,
  capacity: 4, // places par samedi (4 personnes maximum)
  cutoffHour: 18, // réservation possible jusqu'à la veille à 18 h (heure du Maroc)
  horizonWeeks: 16, // samedis proposés à l'avance
  timeZone: "Africa/Casablanca",
  holdMinutes: 30, // un paiement en cours réserve les places pendant ce temps
  closedDates: [], // samedis sans sortie, ex. ["2027-03-13"]
  // Options payées sur place, selon disponibilité (le client indique seulement son intérêt)
  options: ["horse", "oysters", "drinks", "seafood"],
};

/** Date et heure actuelles à Casablanca : { date: "YYYY-MM-DD", hour } */
export function casablancaNow(now = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: EXCURSION.timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value])
  );
  return { date: `${parts.year}-${parts.month}-${parts.day}`, hour: Number(parts.hour) };
}

const isSaturday = (iso) => parseISO(iso).getUTCDay() === EXCURSION.weekday;

/** Les réservations ferment la veille à l'heure limite (et toujours le jour même). */
export function bookingClosed(date, now) {
  if (date <= now.date) return true;
  return addDays(now.date, 1) === date && now.hour >= EXCURSION.cutoffHour;
}

/** Prochains samedis à partir d'aujourd'hui (le samedi du jour compris s'il tombe aujourd'hui). */
export function upcomingDates(now, count = EXCURSION.horizonWeeks) {
  const d = parseISO(now.date);
  const delta = (EXCURSION.weekday - d.getUTCDay() + 7) % 7;
  let first = addDays(now.date, delta);
  const out = [];
  for (let i = 0; i < count; i++) out.push(addDays(first, i * 7));
  return out;
}

export function excursionQuote(adults, children) {
  return {
    adults,
    children,
    people: adults + children,
    total: adults * EXCURSION.priceAdult + children * EXCURSION.priceChild,
  };
}

export const seatsLeft = (date, taken) => Math.max(0, EXCURSION.capacity - (taken.get(date) || 0));

const count = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? Number(v) : NaN);

/** Renvoie un code d'erreur ou null. `taken` : Map date → places déjà prises. */
export function validateExcursion({ date, adults, children }, taken, now) {
  if (!isISODate(date) || !isSaturday(date)) return "date";
  if (date > addDays(now.date, EXCURSION.horizonWeeks * 7)) return "date";
  if (bookingClosed(date, now) || EXCURSION.closedDates.includes(date)) return "closed";
  const a = count(adults);
  const c = count(children ?? 0);
  if (![a, c].every((n) => Number.isInteger(n) && n >= 0)) return "people";
  if (a < 1) return "adult";
  if (a + c < EXCURSION.minPeople) return "minPeople";
  if (a + c > EXCURSION.maxPerBooking) return "maxPeople";
  const left = seatsLeft(date, taken);
  if (left === 0) return "full";
  if (a + c > left) return "seats";
  return null;
}

/** Garde uniquement les options connues, sans doublon */
export const cleanOptions = (list) =>
  Array.isArray(list) ? [...new Set(list.filter((o) => EXCURSION.options.includes(o)))] : [];

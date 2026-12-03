import { addDays, isISODate, parseISO } from "./pricing";

/**
 * Réglages de l'excursion du samedi (flyer « Oualidia, sortie tous les samedis »).
 * C'est ici qu'on change le prix, les places, l'heure limite ou les samedis fermés.
 */
export const EXCURSION = {
  weekdays: [6, 0], // samedi et dimanche (le souk n'a lieu que le samedi)
  souk: 6,
  currency: "eur",
  priceAdult: 24, // 240 dh
  // Tarif réduit pour les enfants de 3 à 11 ans, gratuit avant 3 ans (validé par le propriétaire)
  priceChild: 12,
  childAgeMax: 11,
  babyAgeMax: 2, // gratuits, mais comptent dans les 4 places de la voiture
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

export const weekdayOf = (iso) => parseISO(iso).getUTCDay();
const isTripDay = (iso) => EXCURSION.weekdays.includes(weekdayOf(iso));
export const hasSouk = (iso) => weekdayOf(iso) === EXCURSION.souk;

/** Les réservations ferment la veille à l'heure limite (et toujours le jour même). */
export function bookingClosed(date, now) {
  if (date <= now.date) return true;
  return addDays(now.date, 1) === date && now.hour >= EXCURSION.cutoffHour;
}

/** Prochains jours de sortie (samedis et dimanches) sur `weeks` semaines, aujourd'hui compris. */
export function upcomingDates(now, weeks = EXCURSION.horizonWeeks) {
  const out = [];
  for (let i = 0; i < weeks * 7; i++) {
    const d = addDays(now.date, i);
    if (isTripDay(d)) out.push(d);
  }
  return out;
}

export function excursionQuote(adults, children, babies = 0) {
  return {
    adults,
    children,
    babies,
    people: adults + children + babies,
    total: adults * EXCURSION.priceAdult + children * EXCURSION.priceChild,
  };
}

export const seatsLeft = (date, taken) => Math.max(0, EXCURSION.capacity - (taken.get(date) || 0));

const count = (v) => (typeof v === "number" || /^\d+$/.test(String(v)) ? Number(v) : NaN);

/** Renvoie un code d'erreur ou null. `taken` : Map date → places déjà prises. */
export function validateExcursion({ date, adults, children, babies }, taken, now) {
  if (!isISODate(date) || !isTripDay(date)) return "date";
  if (date > addDays(now.date, EXCURSION.horizonWeeks * 7)) return "date";
  if (bookingClosed(date, now) || EXCURSION.closedDates.includes(date)) return "closed";
  const a = count(adults);
  const c = count(children ?? 0);
  const b = count(babies ?? 0);
  if (![a, c, b].every((n) => Number.isInteger(n) && n >= 0)) return "people";
  if (a < 1) return "adult";
  // Le minimum de 2 personnes porte sur les participants payants
  if (a + c < EXCURSION.minPeople) return "minPeople";
  if (a + c + b > EXCURSION.maxPerBooking) return "maxPeople";
  const left = seatsLeft(date, taken);
  if (left === 0) return "full";
  if (a + c + b > left) return "seats";
  return null;
}

/** Garde uniquement les options connues, sans doublon */
export const cleanOptions = (list) =>
  Array.isArray(list) ? [...new Set(list.filter((o) => EXCURSION.options.includes(o)))] : [];

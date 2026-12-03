import { describe, it, expect } from "vitest";
import {
  EXCURSION,
  upcomingDates,
  bookingClosed,
  excursionQuote,
  validateExcursion,
  seatsLeft,
  casablancaNow,
  hasSouk,
} from "@/lib/excursion";

// Jeudi 3 décembre 2026, 10 h à Casablanca
const thu = { date: "2026-12-03", hour: 10 };

describe("dates de sortie", () => {
  it("propose les samedis et dimanches à venir", () => {
    expect(upcomingDates(thu, 2)).toEqual(["2026-12-05", "2026-12-06", "2026-12-12", "2026-12-13"]);
  });
  it("le souk n'a lieu que le samedi", () => {
    expect(hasSouk("2026-12-05")).toBe(true);
    expect(hasSouk("2026-12-06")).toBe(false);
  });
  it("ferme les réservations la veille à l'heure limite", () => {
    expect(bookingClosed("2026-12-05", { date: "2026-12-04", hour: EXCURSION.cutoffHour - 1 })).toBe(false);
    expect(bookingClosed("2026-12-05", { date: "2026-12-04", hour: EXCURSION.cutoffHour })).toBe(true);
    expect(bookingClosed("2026-12-05", { date: "2026-12-05", hour: 8 })).toBe(true);
    expect(bookingClosed("2026-12-05", thu)).toBe(false);
  });
  it("lit l'heure de Casablanca", () => {
    // Été : 23 h 30 UTC le 3 juillet = 0 h 30 le 4 à Casablanca (UTC+1), selon la base des fuseaux horaires
    expect(casablancaNow(new Date("2026-07-03T23:30:00Z"))).toEqual({ date: "2026-07-04", hour: 0 });
  });
});

describe("prix", () => {
  it("compte adultes et enfants", () => {
    expect(excursionQuote(2, 0)).toEqual({ adults: 2, children: 0, babies: 0, people: 2, total: 2 * EXCURSION.priceAdult });
    expect(excursionQuote(2, 1).total).toBe(2 * EXCURSION.priceAdult + EXCURSION.priceChild);
  });
});

describe("validateExcursion", () => {
  const ok = { date: "2026-12-12", adults: 2, children: 0 };
  const none = new Map();
  it("accepte une réservation valide", () => expect(validateExcursion(ok, none, thu)).toBeNull());
  it("refuse un jour de semaine", () => expect(validateExcursion({ ...ok, date: "2026-12-11" }, none, thu)).toBe("date"));
  it("accepte le dimanche", () => expect(validateExcursion({ ...ok, date: "2026-12-13" }, none, thu)).toBeNull());
  it("compte les bébés dans les places, sans les compter dans le minimum", () => {
    expect(validateExcursion({ ...ok, adults: 1, children: 0, babies: 1 }, none, thu)).toBe("minPeople");
    expect(validateExcursion({ ...ok, adults: 2, babies: 2 }, none, thu)).toBeNull();
    expect(validateExcursion({ ...ok, adults: 3, babies: 2 }, none, thu)).toBe("maxPeople");
    expect(excursionQuote(2, 0, 1)).toMatchObject({ people: 3, total: 2 * EXCURSION.priceAdult });
  });
  it("refuse une date impossible", () => expect(validateExcursion({ ...ok, date: "2026-02-30" }, none, thu)).toBe("date"));
  it("refuse une date passée ou fermée", () => {
    expect(validateExcursion({ ...ok, date: "2026-11-28" }, none, thu)).toBe("closed");
    expect(validateExcursion(ok, none, { date: "2026-12-11", hour: 20 })).toBe("closed");
  });
  it("refuse au-delà de l'horizon de réservation", () => {
    expect(validateExcursion({ ...ok, date: "2027-12-04" }, none, thu)).toBe("date");
  });
  it("refuse un samedi fermé par le propriétaire", () => {
    const d = EXCURSION.closedDates[0];
    if (d) expect(validateExcursion({ ...ok, date: d }, none, thu)).toBe("closed");
  });
  it("exige au moins 2 personnes dont 1 adulte", () => {
    expect(validateExcursion({ ...ok, adults: 1 }, none, thu)).toBe("minPeople");
    expect(validateExcursion({ ...ok, adults: 1, children: 1 }, none, thu)).toBeNull();
    expect(validateExcursion({ ...ok, adults: 0, children: 3 }, none, thu)).toBe("adult");
  });
  it.each([[2.5, 0], [-1, 3], ["2", "x"], [null, 0]])("refuse des nombres invalides (%s, %s)", (a, c) =>
    expect(validateExcursion({ ...ok, adults: a, children: c }, none, thu)).toBe("people")
  );
  it("refuse trop de personnes pour une seule réservation", () =>
    expect(validateExcursion({ ...ok, adults: EXCURSION.maxPerBooking + 1 }, none, thu)).toBe("maxPeople"));
  it("refuse s'il ne reste pas assez de places", () => {
    const taken = new Map([["2026-12-12", EXCURSION.capacity - 1]]);
    expect(seatsLeft("2026-12-12", taken)).toBe(1);
    expect(validateExcursion(ok, taken, thu)).toBe("seats");
    expect(validateExcursion(ok, new Map([["2026-12-12", EXCURSION.capacity]]), thu)).toBe("full");
  });
});

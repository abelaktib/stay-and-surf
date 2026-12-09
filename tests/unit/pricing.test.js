import { describe, it, expect } from "vitest";
import { quote, validateStay, surfPerPerson, nightsOf, addDays, isISODate } from "@/lib/pricing";

const none = new Set();
const today = "2026-10-27";

describe("dates", () => {
  it("compte les nuits [arrivée, départ)", () => {
    expect(nightsOf("2026-12-30", "2027-01-02")).toEqual(["2026-12-30", "2026-12-31", "2027-01-01"]);
  });
  it("gère les années bissextiles", () => {
    expect(addDays("2028-02-28", 1)).toBe("2028-02-29");
    expect(addDays("2027-02-28", 1)).toBe("2027-03-01");
  });
  it("refuse les dates impossibles", () => {
    expect(isISODate("2027-02-30")).toBe(false);
    expect(isISODate("2027-13-01")).toBe(false);
    expect(isISODate("27-01-01")).toBe(false);
    expect(isISODate(20270101)).toBe(false);
    expect(isISODate("2027-06-01")).toBe(true);
  });
});

describe("tarifs formule surf", () => {
  it("pack 5 nuits à 195 € par personne dès 4 personnes", () => {
    expect(quote("2026-11-10", "2026-11-15", 4)).toMatchObject({ formula: "surf", nights: 5, perPerson: 195, total: 780, pack: true, dueNow: 780, dueLater: 0 });
    expect(quote("2026-11-10", "2026-11-15", 6).total).toBe(1170);
  });
  it("pack à 255 € par personne sous 4 personnes", () => {
    expect(quote("2026-11-10", "2026-11-15", 3)).toMatchObject({ perPerson: 255, total: 765 });
    expect(surfPerPerson(5, 1)).toBe(255);
  });
  it("57 € par nuit et par personne sous 5 nuits", () => {
    expect(quote("2026-11-10", "2026-11-13", 2)).toMatchObject({ nights: 3, perPerson: 171, total: 342, pack: false });
  });
  it("ajoute 57 € par nuit au-delà du pack", () => {
    expect(surfPerPerson(7, 4)).toBe(195 + 2 * 57);
    expect(surfPerPerson(7, 2)).toBe(255 + 2 * 57);
  });
});

describe("validateStay", () => {
  const ok = { checkIn: "2026-11-10", checkOut: "2026-11-17", guests: 2 };
  it("accepte une demande valide", () => expect(validateStay(ok, none, today)).toBeNull());
  it("refuse un format de date invalide", () => expect(validateStay({ ...ok, checkIn: "2026-02-30" }, none, today)).toBe("dates"));
  it("refuse une date passée", () => expect(validateStay({ ...ok, checkIn: "2026-10-01", checkOut: "2026-10-08" }, none, today)).toBe("past"));
  it("refuse moins de 2 nuits", () => expect(validateStay({ ...ok, checkOut: "2026-11-11" }, none, today)).toBe("minNights"));
  it("refuse plus de 60 nuits", () => expect(validateStay({ ...ok, checkOut: "2027-01-15" }, none, today)).toBe("maxNights"));
  it("refuse une arrivée à plus de 18 mois", () => expect(validateStay({ ...ok, checkIn: "2028-06-01", checkOut: "2028-06-08" }, none, today)).toBe("dates"));
  it.each([0, 7, 2.5, "2a", true, null, -1])("refuse %s voyageurs", (g) => expect(validateStay({ ...ok, guests: g }, none, today)).toBe("guests"));
  it("accepte un nombre de voyageurs en texte", () => expect(validateStay({ ...ok, guests: "4" }, none, today)).toBeNull());
  it("refuse si une nuit est prise", () => expect(validateStay(ok, new Set(["2026-11-13"]), today)).toBe("unavailable"));
  it("autorise un départ le jour d'une arrivée suivante", () => expect(validateStay(ok, new Set(["2026-11-17"]), today)).toBeNull());
});

describe("formule B&B (logement seul)", () => {
  it("compte un prix par nuit pour toute la maison", () => {
    expect(quote("2026-11-10", "2026-11-12", 6, "bnb")).toMatchObject({ formula: "bnb", nights: 2, total: 200 });
    expect(quote("2026-11-10", "2026-11-12", 1, "bnb").total).toBe(200);
  });
  it("accepte 2 nuits en B&B, refuse 1 nuit", () => {
    const s = { checkIn: "2026-11-10", checkOut: "2026-11-12", guests: 2 };
    expect(validateStay({ ...s, formula: "bnb" }, none, today)).toBeNull();
    expect(validateStay({ ...s, checkOut: "2026-11-11", formula: "bnb" }, none, today)).toBe("minNights");
  });
  it("refuse une formule inconnue", () => {
    expect(validateStay({ checkIn: "2026-11-10", checkOut: "2026-11-17", guests: 2, formula: "x" }, none, today)).toBe("formula");
  });
});

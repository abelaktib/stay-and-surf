import { describe, it, expect, vi, beforeEach } from "vitest";

// Intégration de la route de paiement de l'excursion, Stripe et places simulés
const create = vi.fn(async () => ({ url: "https://checkout.stripe.com/c/pay/cs_test_exc" }));
const state = { taken: new Map(), degraded: false, openHolds: 0, stripe: true };
vi.mock("@/lib/availability", () => ({
  APP_TAG: "dar-nejma",
  get stripe() {
    return state.stripe ? { checkout: { sessions: { create } } } : null;
  },
}));
vi.mock("@/lib/excursionStore", () => ({
  EXCURSION_TAG: "dar-nejma-excursion",
  getTakenSeats: async () => ({ taken: state.taken, degraded: state.degraded, openHolds: state.openHolds }),
}));

const { POST } = await import("@/app/api/excursion/checkout/route.js");

let ip = 0;
const call = (body, headers = {}) =>
  POST(
    new Request("https://stayandsurf.com/api/excursion/checkout", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": `10.1.0.${++ip}`, ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );
const valid = {
  date: "2026-12-12",
  adults: 2,
  children: 1,
  name: "Anas B",
  email: "a@example.com",
  phone: "+212 660 43 21 58",
  options: ["horse", "oysters", "hack"],
  locale: "fr",
};

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-03T10:00:00Z"));
  create.mockClear();
  Object.assign(state, { taken: new Map(), degraded: false, openHolds: 0, stripe: true });
});

describe("POST /api/excursion/checkout", () => {
  it("crée une session Stripe avec adultes et enfants au prix serveur", async () => {
    const r = await call({ ...valid, total: 1 });
    expect(r.status).toBe(200);
    const arg = create.mock.calls[0][0];
    expect(arg.line_items).toHaveLength(2);
    expect(arg.line_items[0]).toMatchObject({ quantity: 2, price_data: { unit_amount: 2400, currency: "eur" } });
    expect(arg.line_items[1].quantity).toBe(1);
    expect(arg.metadata).toMatchObject({ app: "dar-nejma-excursion", date: "2026-12-12", adults: "2", children: "1", seats: "3" });
    // Seules les options connues sont gardées
    expect(arg.metadata.options).toBe("horse,oysters");
    expect(arg.success_url).toContain("/fr/merci?session_id=");
    expect(arg.cancel_url).toContain("/fr/excursion-oualidia?annule=1");
  });
  it("exige un téléphone (WhatsApp) pour transmettre le rendez-vous", async () => {
    const r = await call({ ...valid, phone: "" });
    expect(r.status).toBe(400);
    expect((await r.json()).error).toBe("phoneRequired");
  });
  it("refuse une origine étrangère", async () => {
    expect((await call(valid, { origin: "https://evil.example" })).status).toBe(403);
  });
  it("refuse un samedi complet", async () => {
    state.taken = new Map([["2026-12-12", 12]]);
    const r = await call(valid);
    expect(r.status).toBe(409);
    expect((await r.json()).error).toBe("full");
  });
  it("refuse un autre jour qu'un samedi", async () => {
    expect((await (await call({ ...valid, date: "2026-12-11" })).json()).error).toBe("date");
  });
  it("suspend le paiement si Stripe ne répond pas pour compter les places", async () => {
    state.degraded = true;
    expect((await (await call(valid)).json()).error).toBe("sync");
  });
  it("répond payments_off sans clé Stripe", async () => {
    state.stripe = false;
    expect((await (await call(valid)).json()).error).toBe("payments_off");
  });
});

import "server-only";
import { stripe } from "./availability";
import { EXCURSION } from "./excursion";

// Étiquette distincte du séjour : une excursion ne bloque jamais les dates de la maison
export const EXCURSION_TAG = "dar-nejma-excursion";

/**
 * Places prises par samedi, lues dans Stripe (paiements réussis + paiements en cours récents).
 * `degraded` = Stripe n'a pas répondu : on refuse alors de vendre des places.
 */
export async function getTakenSeats() {
  const taken = new Map();
  if (!stripe) return { taken, degraded: false, openHolds: 0 };
  let openHolds = 0;
  try {
    const since = Math.floor(Date.now() / 1000) - 200 * 86400;
    const holdLimit = Date.now() / 1000 - EXCURSION.holdMinutes * 60 - 300;
    for await (const s of stripe.checkout.sessions.list({ limit: 100, created: { gte: since } })) {
      if (s.metadata?.app !== EXCURSION_TAG) continue;
      const paid = s.payment_status === "paid";
      const pending = s.status === "open" && s.created > holdLimit;
      if (!paid && !pending) continue;
      if (pending) openHolds++;
      const seats = Number(s.metadata.seats) || 0;
      taken.set(s.metadata.date, (taken.get(s.metadata.date) || 0) + seats);
    }
    return { taken, degraded: false, openHolds };
  } catch (e) {
    console.error("[excursion] lecture des réservations impossible :", e?.message);
    return { taken, degraded: true, openHolds };
  }
}

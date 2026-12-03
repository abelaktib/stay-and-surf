import { stripe } from "@/lib/availability";
import { getTakenSeats, EXCURSION_TAG } from "@/lib/excursionStore";
import { EXCURSION, excursionQuote, validateExcursion, cleanOptions, casablancaNow, hasSouk } from "@/lib/excursion";
import { validateContact, LOCALE_OK } from "@/lib/booking";
import { createLimiter, clientIp } from "@/lib/ratelimit";
import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";

const MAX_BODY = 8 * 1024;
const limiter = createLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });
const MAX_OPEN_HOLDS = 6;

const fail = (error, status, headers) => Response.json({ error }, { status, headers });

export async function POST(req) {
  const selfOrigin = new URL(req.url).origin;
  const origin = req.headers.get("origin");
  // Protection CSRF : seules les pages du site peuvent lancer un paiement
  if (origin && origin !== selfOrigin && origin !== SITE.url) return fail("forbidden", 403);
  if (!(req.headers.get("content-type") || "").includes("application/json")) return fail("date", 415);
  if (Number(req.headers.get("content-length") || 0) > MAX_BODY) return fail("date", 413);

  const rl = limiter(clientIp(req));
  if (!rl.ok) return fail("rate", 429, { "Retry-After": String(rl.retryAfter) });

  let body;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return fail("date", 413);
    body = JSON.parse(raw);
  } catch {
    return fail("date", 400);
  }
  const lang = LOCALE_OK(body?.locale);
  const contact = validateContact(body);
  if (contact.error) return fail(contact.error, 400);
  const { name, email, phone, message } = contact.data;
  // Le point et l'heure de rendez-vous sont envoyés par WhatsApp
  if (!phone) return fail("phoneRequired", 400);
  const options = cleanOptions(body.options);
  if (!stripe) return fail("payments_off", 503);

  try {
    const { taken, degraded, openHolds } = await getTakenSeats();
    if (degraded) return fail("sync", 503);
    const { date, adults, children = 0, babies = 0 } = body;
    const err = validateExcursion({ date, adults, children, babies }, taken, casablancaNow());
    if (err) return fail(err, err === "full" || err === "seats" ? 409 : 400);
    if (openHolds >= MAX_OPEN_HOLDS) return fail("busy", 429, { "Retry-After": "600" });

    const q = excursionQuote(Number(adults), Number(children), Number(babies));
    const fr = lang === "fr";
    const sat = hasSouk(date);
    const title = fr ? `Excursion à Oualidia, ${sat ? "samedi" : "dimanche"} ${date}` : `Oualidia day trip, ${sat ? "Saturday" : "Sunday"} ${date}`;
    const line = (qty, price, who) => ({
      quantity: qty,
      price_data: {
        currency: EXCURSION.currency,
        unit_amount: price * 100,
        product_data: { name: `${title} (${who})` },
      },
    });
    const items = [line(q.adults, EXCURSION.priceAdult, fr ? "adulte" : "adult")];
    if (q.children) items.push(line(q.children, EXCURSION.priceChild, fr ? `enfant jusqu'à ${EXCURSION.childAgeMax} ans` : `child up to ${EXCURSION.childAgeMax}`));

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      locale: lang,
      customer_email: email,
      line_items: items,
      metadata: {
        app: EXCURSION_TAG,
        type: "excursion",
        date,
        adults: String(q.adults),
        children: String(q.children),
        babies: String(q.babies),
        seats: String(q.people),
        total: String(q.total),
        name,
        phone,
        options: options.join(","),
        message,
        locale: lang,
      },
      payment_intent_data: {
        description: `Excursion ${date} (${q.people} pers.${q.babies ? `, dont ${q.babies} bébé(s) gratuit(s)` : ""})`,
      },
      expires_at: Math.floor(Date.now() / 1000) + Math.max(31, EXCURSION.holdMinutes) * 60,
      success_url: `${selfOrigin}/${lang}/merci?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${selfOrigin}/${lang}/excursion-oualidia?annule=1#reserver-excursion`,
    });
    return Response.json({ url: session.url });
  } catch (e) {
    console.error("[excursion checkout]", e?.type || "", e?.message);
    return fail("generic", 502);
  }
}

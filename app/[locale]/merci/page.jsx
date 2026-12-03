import Image from "next/image";
import PageShell from "@/components/PageShell";
import { getDict } from "@/lib/i18n";
import { stripe, APP_TAG } from "@/lib/availability";
import { isISODate } from "@/lib/pricing";
import { EXCURSION_TAG } from "@/lib/excursionStore";
import { excursionText } from "@/lib/excursionText";
import { SITE } from "@/lib/config";

export const dynamic = "force-dynamic";
export const metadata = { robots: { index: false, follow: false } };

export default async function Merci({ params, searchParams }) {
  const { locale } = await params;
  const { session_id } = await searchParams;
  const d = getDict(locale);
  const t = d.thanks;

  let session = null;
  if (stripe && typeof session_id === "string" && /^cs_(test|live)_[A-Za-z0-9]{10,200}$/.test(session_id)) {
    session = await stripe.checkout.sessions.retrieve(session_id).catch(() => null);
    if (![APP_TAG, EXCURSION_TAG].includes(session?.metadata?.app)) session = null;
  }
  const m = session?.metadata || {};
  const trip = m.app === EXCURSION_TAG;
  const paid = session?.payment_status === "paid" && (trip ? isISODate(m.date) : isISODate(m.checkIn) && isISODate(m.checkOut));
  const x = excursionText(locale).thanks;
  const fmt = (iso) =>
    new Date(iso + "T00:00:00Z").toLocaleDateString(d.dateLocale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      timeZone: "UTC",
    });

  return (
    <PageShell locale={locale} className="thanks">
      <div className="thanks-inner">
        <div className="arch">
          <Image src="/photos/rooftop-nuit.webp" alt="" fill sizes="260px" style={{ objectFit: "cover", transform: "none" }} />
        </div>
        <h1 className="h2">{paid ? (trip ? x.title : t.title) : t.pendingTitle}</h1>
        <p>
          {!paid
            ? t.pending
            : trip
              ? x.text((m.name || "").split(" ")[0], fmt(m.date), Number(m.seats) || 1)
              : t.text((m.name || "").split(" ")[0], fmt(m.checkIn), fmt(m.checkOut))}
        </p>
        {paid && trip && SITE.whatsapp && (
          <p>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp +{SITE.whatsapp}</a>
          </p>
        )}
        <a className="btn" href={`/${locale}`}>
          {t.back}
        </a>
      </div>
    </PageShell>
  );
}

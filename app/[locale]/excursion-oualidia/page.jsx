import Image from "next/image";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ExcursionBooking from "@/components/ExcursionBooking";
import Star from "@/components/Star";
import { excursionText } from "@/lib/excursionText";
import { EXCURSION } from "@/lib/excursion";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/config";

const PATH = "/excursion-oualidia";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = excursionText(locale);
  return pageMeta({ locale, path: PATH, title: t.metaTitle, description: t.description });
}

export default async function Excursion({ params }) {
  const { locale } = await params;
  const t = excursionText(locale);
  const url = `${SITE.url}/${locale}${PATH}`;
  const tripLd = {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: t.title,
    description: t.description,
    url,
    inLanguage: locale,
    touristType: locale === "fr" ? "Découverte" : "Sightseeing",
    image: `${SITE.url}/photos/flyer-excursion.webp`,
    provider: { "@id": `${SITE.url}/#organization` },
    itinerary: {
      "@type": "ItemList",
      itemListElement: t.program.map(([name], i) => ({ "@type": "ListItem", position: i + 1, name })),
    },
    offers: {
      "@type": "Offer",
      price: EXCURSION.priceAdult,
      priceCurrency: "EUR",
      url: `${url}#reserver-excursion`,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <PageShell locale={locale} className="page page-excursion">
      <JsonLd data={tripLd} />
      <JsonLd data={breadcrumbLd([[t.home, `/${locale}`], [t.crumb, `/${locale}${PATH}`]])} />
      <div className="wrap">
        <nav className="crumbs" aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"}>
          <a href={`/${locale}`}>{t.home}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.crumb}</span>
        </nav>

        <header className="exc-head">
          <div className="exc-head-copy">
            <p className="kicker">{t.kicker}</p>
            <h1 className="h2">{t.title}</h1>
            <p className="lead">{t.lead}</p>
            <div className="exc-price">
              <strong>{EXCURSION.priceAdult} €</strong>
              <span>
                {t.priceUnit} · {t.priceDh}
                <br />
                {t.childNote(EXCURSION.priceChild, EXCURSION.childAgeMax)}
              </span>
            </div>
            <a className="btn" href="#reserver-excursion">{t.book.title}</a>
          </div>
          <figure className="exc-flyer">
            <Image
              src="/photos/flyer-excursion.webp"
              alt={locale === "fr" ? "Flyer de l’excursion du samedi à Oualidia" : "Flyer for the Saturday day trip in Oualidia"}
              width={1024}
              height={1535}
              sizes="(max-width: 900px) 80vw, 420px"
              priority
            />
          </figure>
        </header>

        <div className="exc-grid">
          <section aria-labelledby="exc-program">
            <h2 id="exc-program" className="exc-h2">{t.programTitle}</h2>
            <ol className="exc-program">
              {t.program.map(([name, desc]) => (
                <li key={name}>
                  <Star className="exc-star" />
                  <div>
                    <h3>{name}</h3>
                    <p>{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <aside className="exc-side">
            <section aria-labelledby="exc-options">
              <h2 id="exc-options" className="exc-h2">{t.optionsTitle}</h2>
              <ul className="exc-list">
                {EXCURSION.options.map((o) => (
                  <li key={o}>{t.options[o]}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="exc-notes">
              <h2 id="exc-notes" className="exc-h2">{t.goodToKnow}</h2>
              <ul className="exc-list">
                {t.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </div>

      <section className="book exc-book" id="reserver-excursion" aria-labelledby="exc-book-title">
        <div className="wrap">
          <div className="book-head">
            <h2 className="h2" id="exc-book-title">{t.book.title}</h2>
            <p className="lead">{t.book.lead}</p>
          </div>
          <ExcursionBooking locale={locale} />
        </div>
      </section>
    </PageShell>
  );
}

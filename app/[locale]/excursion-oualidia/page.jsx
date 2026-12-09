import Image from "next/image";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import ExcursionBooking from "@/components/ExcursionBooking";
import ExcursionGallery from "@/components/ExcursionGallery";
import { Reveal, Stagger, StaggerItem, ArchReveal, LineTitle } from "@/components/Motion";
import { StarSticker, ArchTag, Pill } from "@/components/Stickers";
import { offersText } from "@/lib/offersText";
import { excursionText } from "@/lib/excursionText";
import { EXCURSION } from "@/lib/excursion";
import { breadcrumbLd, pageMeta } from "@/lib/seo";
import { SITE } from "@/lib/config";

const PATH = "/excursion-oualidia";
const IMG = (f) => `/photos/excursion/${f}.webp`;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = excursionText(locale);
  return pageMeta({ locale, path: PATH, title: t.metaTitle, description: t.description, image: "/og-excursion.jpg" });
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
    image: [`${SITE.url}/og-excursion.jpg`, ...t.gallery.slice(0, 4).map(([f]) => `${SITE.url}${IMG(f)}`)],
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
            <Reveal as="p" className="kicker" y={12}>{t.kicker}</Reveal>
            <LineTitle as="h1" className="h2" lines={t.titleLines} />
            <Reveal as="p" className="lead" delay={0.35}>{t.lead}</Reveal>
            <Reveal className="exc-price" delay={0.5}>
              <strong>{EXCURSION.priceAdult} €</strong>
              <span>
                {t.priceUnit} · {t.priceDh}
                <br />
                {t.childNote(EXCURSION.priceChild, EXCURSION.childAgeMax)}
              </span>
            </Reveal>
            <Reveal delay={0.6}>
              <a className="btn" href="#reserver-excursion">{t.book.title}</a>
            </Reveal>
          </div>
          <div className="exc-hero-wrap">
          <ArchReveal className="exc-hero-img">
            <Image
              src={IMG("oualidia-lagune-coucher-soleil")}
              alt={t.gallery[1][1]}
              fill
              sizes="(max-width: 900px) 80vw, 420px"
              priority
              style={{ objectFit: "cover" }}
            />
          </ArchReveal>
            <StarSticker tone="saffron" tilt={-9} size={124} className="exc-hero-star">
              {offersText(locale).tripStar}
            </StarSticker>
            <ArchTag tone="brick" tilt={4} className="exc-hero-tag">{locale === "fr" ? "Nouveau" : "New"}</ArchTag>
          </div>
        </header>

        <div className="exc-grid">
          <section aria-labelledby="exc-program">
            <Reveal as="h2" id="exc-program" className="exc-h2">{t.programTitle}</Reveal>
            <Stagger as="ol" className="exc-program" gap={0.09}>
              {t.program.map(([name, desc], i) => (
                <StaggerItem as="li" key={name}>
                  <div className="exc-thumb">
                    <Image src={IMG(t.programImages[i][0])} alt={t.programImages[i][1]} fill sizes="96px" style={{ objectFit: "cover" }} />
                  </div>
                  <div>
                    <h3>{name}</h3>
                    <p>{desc}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
          <Reveal as="aside" className="exc-side" delay={0.15}>
            <section aria-labelledby="exc-options">
              <h2 id="exc-options" className="exc-h2">{t.optionsTitle}</h2>
              <ul className="exc-list">
                {EXCURSION.options.map((o) => (
                  <li key={o}>{t.options[o]}</li>
                ))}
              </ul>
            </section>
            <figure className="exc-flyer">
              <a href="/photos/flyer-excursion.webp" target="_blank" rel="noopener">
                <Image
                  src="/photos/flyer-excursion.webp"
                  alt={locale === "fr" ? "Flyer de l’excursion du samedi à Oualidia" : "Flyer for the Saturday day trip in Oualidia"}
                  width={1024}
                  height={1535}
                  sizes="(max-width: 900px) 60vw, 300px"
                />
              </a>
            </figure>
            <section aria-labelledby="exc-notes">
              <h2 id="exc-notes" className="exc-h2">{t.goodToKnow}</h2>
              <ul className="exc-list">
                {t.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>

        <section className="exc-gallery-wrap" aria-labelledby="exc-gallery">
          <Reveal as="h2" id="exc-gallery" className="exc-h2">{t.galleryTitle}</Reveal>
          <ExcursionGallery locale={locale} />
        </section>
      </div>

      <section className="book exc-book" id="reserver-excursion" aria-labelledby="exc-book-title">
        <div className="wrap">
          <Reveal className="book-head">
            <h2 className="h2" id="exc-book-title">{t.book.title}</h2>
            <p className="lead">{t.book.lead}</p>
          </Reveal>
          <ExcursionBooking locale={locale} />
        </div>
      </section>
    </PageShell>
  );
}

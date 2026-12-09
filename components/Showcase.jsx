import Image from "next/image";
import { getDict } from "@/lib/i18n";
import { SITE } from "@/lib/config";
import { Reveal, Stagger, StaggerItem } from "./Motion";
import { Icon, StarSticker, Starfish } from "./Stickers";

/* Sections vitrine de la maison d'hôtes : la table, les équipements, les avis. */

export function Table({ locale }) {
  const t = getDict(locale).table;
  const wa = SITE.whatsapp && `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t.message)}`;
  return (
    <section className="table-sec" id="table" aria-labelledby="table-title">
      <div className="wrap">
        <Reveal className="table-head">
          <h2 className="h2 sf-title" id="table-title"><Starfish className="title-starfish" /><span>{t.title}</span></h2>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <Stagger as="ul" className="table-grid" gap={0.12}>
          {t.items.map((it, i) => (
            <StaggerItem as="li" key={it.img} className="dish">
              <div className="dish-img">
                <Image
                  src={`/photos/excursion/${it.img}.webp`}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 90vw, 30vw"
                  style={{ objectFit: "cover" }}
                />
                {i === 0 && (
                  <StarSticker tone="saffron" tilt={-8} size={92} className="dish-star">
                    {locale === "fr" ? "Compris" : "Included"}
                  </StarSticker>
                )}
              </div>
              <h3>{it.t}</h3>
              <p>{it.d}</p>
            </StaggerItem>
          ))}
        </Stagger>
        <div className="table-foot">
          <p>{t.note}</p>
          {wa && (
            <a className="btn btn-ghost" href={wa} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" size={18} /> {t.cta}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export function Amenities({ locale }) {
  const t = getDict(locale).amenities;
  return (
    <section className="amen" id="infos" aria-labelledby="amen-title">
      <div className="wrap amen-grid">
        <Reveal>
          <h2 className="h2" id="amen-title">{t.title}</h2>
          <p className="lead">{t.lead}</p>
          <ul className="amen-list">
            {t.items.map(([icon, label]) => (
              <li key={label}>
                <span className="amen-ico"><Icon name={icon} size={22} /></span>
                {label}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="rules-card" delay={0.1}>
          <h3>{t.rulesTitle}</h3>
          <dl>
            {t.rules.map(([icon, k, v]) => (
              <div key={k} className={icon === "no" ? "is-no" : ""}>
                <dt><Icon name={icon} size={18} /> {k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

export function Reviews({ locale }) {
  const t = getDict(locale).reviews;
  const tilts = [-2, 1.5, -1, 2, -1.5, 1];
  return (
    <section className="reviews" id="avis" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews-top">
          <Reveal className="reviews-head">
            <h2 className="h2 sf-title" id="reviews-title"><Starfish className="title-starfish" tone="light" /><span>{t.title}</span></h2>
            <div className="score-badge">
              <StarSticker tone="saffron" tilt={-6} size={176} className="score-star">
                <b>{t.score}</b>
                <small>{t.outOf}</small>
              </StarSticker>
              <div>
                <p>{t.count}</p>
                <p className="fav-badge"><Icon name="star" size={16} /> {t.badge}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="sr-only">{t.scoresLabel}</h3>
            <ul className="score-bars">
              {t.scores.map(([label, v]) => (
                <li key={label}>
                  <span>{label}</span>
                  <span className="bar" aria-hidden="true">
                    <i style={{ width: `${v * 20}%` }} />
                  </span>
                  <b>{v.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB", { minimumFractionDigits: 1 })}</b>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
      <ul className="postcards" tabIndex={0} aria-label={t.title}>
        {t.items.map((r, i) => (
          <li key={r.n} className="postcard" style={{ "--tilt": `${tilts[i % tilts.length]}deg` }}>
            <blockquote>
              <p>{r.q}</p>
            </blockquote>
            <p className="postcard-by">
              <b>{r.n}</b>
              <span>{r.c}</span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Welcome({ locale }) {
  const t = getDict(locale).welcome;
  return (
    <section className="welcome" aria-labelledby="welcome-title">
      <div className="wrap">
        <Reveal className="welcome-card">
          <h2 className="h2 sf-title welcome-title" id="welcome-title">
            <Starfish className="title-starfish" />
            <span>{t.title}</span>
          </h2>
          {t.paras.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="welcome-sign">
            {t.sign}
            <span>{t.by}</span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import { offersText } from "@/lib/offersText";
import { getDict } from "@/lib/i18n";
import { SITE } from "@/lib/config";
import { ArchTag, StarSticker, Pill, Icon, Starfish } from "./Stickers";
import { Reveal, Stagger, StaggerItem } from "./Motion";

// Lien d'une formule : ancre de la page, page dédiée ou WhatsApp avec message prêt
const hrefFor = (href, locale) => {
  if (href === "whatsapp") {
    const msg = getDict(locale).stay.bnb.message;
    return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;
  }
  return href.startsWith("#") ? `/${locale}${href}` : `/${locale}${href}`;
};

/** Les formules présentées comme une vitrine : photo en arche, sticker, prix, arguments, bouton. */
export default function Offers({ locale }) {
  const t = offersText(locale).offers;
  const tilts = [-7, 6, -4];
  return (
    <section className="offers" id="formules" aria-labelledby="offers-title">
      <div className="wrap">
        <Reveal className="offers-head">
          <h2 className="h2 sf-title" id="offers-title"><Starfish className="title-starfish" /><span>{t.title}</span></h2>
          <p className="lead">{t.lead}</p>
        </Reveal>
        <Stagger as="ul" className="offers-grid" gap={0.12}>
          {t.items.map((o, i) => {
            const href = hrefFor(o.href, locale);
            const external = o.href === "whatsapp";
            return (
              <StaggerItem as="li" key={o.key} className={`offer offer-${o.key}`}>
                <a className="offer-link" href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  <div className="offer-media">
                    <Image src={o.img} alt={o.alt} fill sizes="(max-width: 760px) 90vw, 30vw" style={{ objectFit: "cover" }} />
                    <ArchTag tone={o.tagTone} className="offer-tag">{o.tag}</ArchTag>
                    <StarSticker tone={i === 0 ? "saffron" : i === 1 ? "sand" : "zellige"} tilt={tilts[i]} size={104} className="offer-star">
                      {o.sticker}
                    </StarSticker>
                  </div>
                  <div className="offer-body">
                    <h3>{o.title}</h3>
                    <p className="offer-price">
                      {o.from && <small>{o.from} </small>}
                      <strong>
                        <Starfish className="price-starfish" />
                        <span className="price-num">{o.price}</span>
                      </strong>
                      <span>{o.unit}</span>
                    </p>
                    <ul className="offer-pills">
                      {o.pills.map(([icon, label]) => (
                        <li key={label}>
                          <Pill icon={icon}>{label}</Pill>
                        </li>
                      ))}
                    </ul>
                    <span className="offer-cta">
                      {external && <Icon name="chat" size={18} />}
                      {o.cta}
                    </span>
                  </div>
                </a>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

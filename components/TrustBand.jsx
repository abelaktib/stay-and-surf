import { offersText } from "@/lib/offersText";
import Star from "./Star";
import { Icon } from "./Stickers";

/**
 * Bandeau de réassurance qui défile (paiement, annulation, repas…).
 * Le texte est lu une seule fois par les lecteurs d'écran ; la copie qui sert à la boucle est masquée.
 * Sous « réduire les animations », le bandeau s'arrête et passe à la ligne.
 */
export default function TrustBand({ locale }) {
  const t = offersText(locale);
  const row = (hidden) => (
    <ul className="trust-row" aria-hidden={hidden || undefined}>
      {t.trust.map(([icon, label]) => (
        <li key={label}>
          <Icon name={icon} size={20} />
          <span>{label}</span>
          <Star className="trust-star" />
        </li>
      ))}
    </ul>
  );
  return (
    <section className="trust-band" aria-label={t.trustTitle}>
      <div className="trust-track">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}

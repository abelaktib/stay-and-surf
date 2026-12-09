/*
 * Système de stickers et de badges de Dar Nejma.
 * Trois formes tirées de la maison : l'étoile à huit branches (« nejma »),
 * l'arche des portes et le tampon rond. Chaque sticker a un liseré blanc
 * « découpé » et une ombre portée nette, comme un autocollant imprimé.
 * Composants serveur : aucun JavaScript envoyé au navigateur.
 */

const starPoints = (outer, inner, n = 8, c = 50) => {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / n) * i - Math.PI / 2;
    pts.push(`${(c + r * Math.cos(a)).toFixed(2)},${(c + r * Math.sin(a)).toFixed(2)}`);
  }
  return pts.join(" ");
};

/** Étoile à huit branches avec un texte court au centre (prix, argument fort) */
/**
 * Silhouette d'étoile de mer : cinq bras arrondis, tracé polaire lissé.
 * R : rayon du bout des bras, r : rayon au creux entre deux bras.
 */
export function starfishPath(R = 48, r = 22, cx = 50, cy = 50, steps = 150) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const k = Math.pow((1 + Math.cos(5 * a)) / 2, 1.7);
    const rad = r + (R - r) * k;
    const x = cx + rad * Math.cos(a - Math.PI / 2);
    const y = cy + rad * Math.sin(a - Math.PI / 2);
    d += `${i ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return d + "Z";
}

/** Étoile de mer décorative, placée derrière un prix ou un titre */
export function Starfish({ className = "", tone = "saffron" }) {
  return (
    <svg className={`starfish tone-${tone} ${className}`} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path d={starfishPath(49, 21)} />
    </svg>
  );
}

export function StarSticker({ children, tone = "saffron", tilt = -8, size = 128, className = "" }) {
  return (
    <span
      className={`sticker sticker-star tone-${tone} ${className}`}
      style={{ "--tilt": `${tilt}deg`, "--size": `${size}px` }}
    >
      <svg viewBox="-4 -4 108 108" aria-hidden="true">
        <path d={starfishPath(54, 30)} className="sticker-cut" />
        <path d={starfishPath(50, 27)} className="sticker-fill" />
      </svg>
      <span className="sticker-text">{children}</span>
    </span>
  );
}

/** Tampon rond : texte en cercle autour d'une étoile, rotation lente */
export function Stamp({ text, tone = "zellige", size = 132, className = "", spin = true }) {
  const id = `stamp-${text.length}-${size}`;
  return (
    <span className={`sticker stamp tone-${tone} ${spin ? "is-spinning" : ""} ${className}`} style={{ "--size": `${size}px` }} aria-hidden="true">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="58" className="sticker-cut" />
        <circle cx="60" cy="60" r="54" className="sticker-fill" />
        <defs>
          <path id={id} d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <g className="stamp-ring">
          <text className="stamp-text">
            <textPath href={`#${id}`} textLength="250" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </g>
        <polygon points={starPoints(16, 11.5, 8, 60)} className="stamp-star" />
      </svg>
    </span>
  );
}

/** Étiquette en arche, comme les portes de la maison : « Nouveau », « Le plus complet »… */
export function ArchTag({ children, tone = "brick", tilt = 0, className = "" }) {
  return (
    <span className={`sticker arch-tag tone-${tone} ${className}`} style={{ "--tilt": `${tilt}deg` }}>
      {children}
    </span>
  );
}

/* Pictogrammes au trait, même épaisseur partout */
const ICONS = {
  meal: <path d="M4 11h16a8 8 0 0 1-16 0Zm4-3c0-1.5 1-2 1-3.5M12 8c0-1.5 1-2 1-3.5M16 8c0-1.5 1-2 1-3.5" />,
  pool: <path d="M3 15c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M3 19c2 1.5 4 1.5 6 0s4-1.5 6 0 4 1.5 6 0M8 13V5a2 2 0 0 1 4 0M14 13V5a2 2 0 0 1 4 0M8 9h6" />,
  board: <path d="M15.5 3.5c3 3 2 10-3 15l-2 2-4-4 2-2c5-5 6-12 7-11ZM9 15l-3 3" />,
  house: <path d="M4 20V10l8-6 8 6v10M10 20v-5a2 2 0 0 1 4 0v5M2 20h20" />,
  lock: <path d="M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3M12 15v2" />,
  calendar: <path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M8.5 15l2 2 4-4" />,
  chat: <path d="M5 18.5 3.5 21l3.2-1A9 9 0 1 0 5 18.5ZM8.5 10.5h7M8.5 13.5h4" />,
  car: <path d="M5 16h14M6.5 16l1.6-5.2A2 2 0 0 1 10 9.4h4a2 2 0 0 1 1.9 1.4L17.5 16M5 16v2.5M19 16v2.5" />,
  people: <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20a6 6 0 0 1 12 0M16 5.5a3 3 0 0 1 0 5.5M18 14.5a5 5 0 0 1 3 4.5" />,
  tea: <path d="M5 10h11v4a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5v-4ZM16 11h1.5a2 2 0 0 1 0 4H16M8 4c0 1.5 1 2 1 3.5M12 4c0 1.5 1 2 1 3.5" />,
  clock: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 7v5l3 2" />,
  sun: <path d="M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />,
  wifi: <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01" />,
  plane: <path d="M10.5 13.5 3 11l1.5-1.5 8 1 4-4.5a2 2 0 0 1 3 3L15 13l1 8-1.5 1.5-2.5-7.5-3 3V21l-1.5 1-1-3.5L3 17.5l1-1.5h2.5Z" />,
  kitchen: <path d="M5 3v8a2 2 0 0 0 2 2v8M7 3v6M9 3v8a2 2 0 0 1-2 2M17 21V3c-2.5 1-4 4-4 8h4" />,
  no: <path d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM5.6 5.6l12.8 12.8" />,
  star: <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7Z" />,
};

export function Icon({ name, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="icon">
      {ICONS[name]}
    </svg>
  );
}

/** Pastille d'argument avec pictogramme : « Repas compris », « Piscine »… */
export function Pill({ icon, children, tone = "light" }) {
  return (
    <span className={`pill tone-${tone}`}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </span>
  );
}

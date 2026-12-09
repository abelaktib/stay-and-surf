/** Paragraphe avec liens internes écrits [texte](cible) : "/chemin" ou un slug d'article */
export default function RichText({ text, locale }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const href = m[2].startsWith("/") ? `/${locale}${m[2] === "/" ? "" : m[2]}`.replace(`/${locale}/#`, `/${locale}#`) : `/${locale}/blog/${m[2]}`;
    parts.push(<a key={m.index} href={href}>{m[1]}</a>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <p>{parts}</p>;
}

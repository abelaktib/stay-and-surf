import Image from "next/image";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
import { POSTS, BLOG_UPDATED, getPost, blogText } from "@/lib/blog";
import { LOCALES } from "@/lib/i18n";
import { articleLd, breadcrumbLd, faqLd, pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => POSTS.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const a = post[locale];
  return pageMeta({ locale, path: `/blog/${slug}`, title: a.metaTitle, description: a.description, image: `/photos/excursion/${post.img}.webp` });
}

export default async function Post({ params }) {
  const { locale, slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const a = post[locale];
  const t = blogText(locale);
  const path = `/${locale}/blog/${slug}`;
  const image = `/photos/excursion/${post.img}.webp`;
  const date = new Date(BLOG_UPDATED + "T00:00:00Z").toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const questions = [...a.sections.map((s) => [s.h, s.p.join(" ").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")]), ...a.faq];
  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <PageShell locale={locale} className="page page-guide">
      <JsonLd data={articleLd({ locale, path, title: a.title, description: a.description, updated: BLOG_UPDATED, image })} />
      <JsonLd data={breadcrumbLd([[t.home, `/${locale}`], [t.crumb, `/${locale}/blog`], [a.title, path]])} />
      <JsonLd data={faqLd(questions)} />
      <article className="wrap guide">
        <nav className="crumbs" aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"}>
          <a href={`/${locale}`}>{t.home}</a>
          <span aria-hidden="true">/</span>
          <a href={`/${locale}/blog`}>{t.crumb}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{a.title}</span>
        </nav>
        <header className="guide-head">
          <h1 className="h2">{a.title}</h1>
          <p className="guide-updated">
            {t.updated} <time dateTime={BLOG_UPDATED}>{date}</time>
          </p>
          <p className="lead guide-lead">{a.lead}</p>
        </header>
        <figure className="guide-figure">
          <Image src={image} alt="" fill priority sizes="(max-width: 900px) 100vw, 760px" style={{ objectFit: "cover" }} />
        </figure>

        <div className="guide-body">
          {a.sections.map((s) => (
            <section key={s.h} className="guide-section">
              <h2>{s.h}</h2>
              {s.p.map((p, i) => (
                <RichText key={i} text={p} locale={locale} />
              ))}
            </section>
          ))}

          <section className="guide-section post-faq" aria-labelledby="post-faq-title">
            <h2 id="post-faq-title">{t.faqTitle}</h2>
            {a.faq.map(([q, r]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{r}</p>
              </details>
            ))}
          </section>

          <aside className="guide-cta" aria-labelledby="post-cta-title">
            <div className="guide-cta-img">
              <Image src="/photos/salon.webp" alt="" fill sizes="(max-width: 900px) 100vw, 360px" style={{ objectFit: "cover" }} />
            </div>
            <div>
              <h2 id="post-cta-title">{t.cta.h}</h2>
              <p>{t.cta.p}</p>
              <div className="status-actions">
                <a className="btn" href={`/${locale}#reserver`}>{t.cta.book}</a>
                <a className="btn btn-ghost" href={`/${locale}#maison`}>{t.cta.house}</a>
              </div>
            </div>
          </aside>

          <nav className="post-related" aria-labelledby="post-related-title">
            <h2 id="post-related-title">{t.relatedTitle}</h2>
            <ul>
              {related.map((p) => (
                <li key={p.slug}>
                  <a href={`/${locale}/blog/${p.slug}`}>{p[locale].title}</a>
                </li>
              ))}
            </ul>
          </nav>

          <section className="guide-sources" aria-labelledby="post-sources-title">
            <h2 id="post-sources-title">{t.sourcesTitle}</h2>
            <ul>
              {post.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} rel="noopener noreferrer" target="_blank">{s.name}</a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </PageShell>
  );
}

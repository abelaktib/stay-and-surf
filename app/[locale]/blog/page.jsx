import Image from "next/image";
import PageShell from "@/components/PageShell";
import JsonLd from "@/components/JsonLd";
import { Starfish } from "@/components/Stickers";
import { POSTS, BLOG_UPDATED, blogText } from "@/lib/blog";
import { blogLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = blogText(locale);
  return pageMeta({ locale, path: "/blog", title: t.metaTitle, description: t.description });
}

export default async function Blog({ params }) {
  const { locale } = await params;
  const t = blogText(locale);
  const posts = POSTS.map((p) => ({ slug: p.slug, img: p.img, updated: BLOG_UPDATED, ...p[locale] }));
  return (
    <PageShell locale={locale} className="page page-blog">
      <JsonLd data={blogLd({ locale, title: t.title, description: t.description, posts })} />
      <JsonLd data={breadcrumbLd([[t.home, `/${locale}`], [t.crumb, `/${locale}/blog`]])} />
      <div className="wrap blog">
        <nav className="crumbs" aria-label={locale === "fr" ? "Fil d’Ariane" : "Breadcrumb"}>
          <a href={`/${locale}`}>{t.home}</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.crumb}</span>
        </nav>
        <header className="blog-head">
          <h1 className="h2 sf-title">
            <Starfish className="title-starfish" />
            <span>{t.title}</span>
          </h1>
          <p className="lead">{t.lead}</p>
        </header>
        <ul className="blog-grid">
          {posts.map((p, i) => (
            <li key={p.slug} className="post-card">
              <a href={`/${locale}/blog/${p.slug}`}>
                <div className="post-card-img">
                  <Image src={`/photos/excursion/${p.img}.webp`} alt="" fill sizes="(max-width: 760px) 92vw, 380px" style={{ objectFit: "cover" }} priority={i < 2} />
                </div>
                <h2>{p.title}</h2>
                <p>{p.excerpt}</p>
                <span className="post-card-more">{t.read}</span>
              </a>
            </li>
          ))}
          <li className="post-card">
            <a href={`/${locale}/surf-oualidia`}>
              <div className="post-card-img">
                <Image src="/photos/facade-escalier.webp" alt="" fill sizes="(max-width: 760px) 92vw, 380px" style={{ objectFit: "cover" }} />
              </div>
              <h2>{t.surfGuide.title}</h2>
              <p>{t.surfGuide.excerpt}</p>
              <span className="post-card-more">{t.read}</span>
            </a>
          </li>
        </ul>
      </div>
    </PageShell>
  );
}

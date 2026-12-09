import { SITE } from "@/lib/config";
import { excursionText } from "@/lib/excursionText";
import { POSTS } from "@/lib/blog";

const BUILT = new Date();
const photo = (f) => `${SITE.url}/photos/excursion/${f}.webp`;

export default function sitemap() {
  const page = (path, priority, changeFrequency, images) =>
    ["fr", "en"].map((l) => ({
      url: `${SITE.url}/${l}${path}`,
      lastModified: BUILT,
      changeFrequency,
      priority: l === "fr" ? priority : Math.round(priority * 90) / 100,
      alternates: { languages: { fr: `${SITE.url}/fr${path}`, en: `${SITE.url}/en${path}`, "x-default": `${SITE.url}/fr${path}` } },
      ...(images ? { images } : {}),
    }));
  // Les photos de l'excursion sont déclarées pour Google Images
  const t = excursionText("fr");
  const tripImages = [...t.programImages, ...t.gallery].map(([f]) => photo(f));
  return [
    ...page("", 1, "weekly", [`${SITE.url}/photos/salon.webp`, `${SITE.url}/photos/rooftop-jour.webp`, `${SITE.url}/photos/rooftop-nuit.webp`]),
    ...page("/surf-oualidia", 0.8, "monthly", [photo("oualidia-lagune-coucher-soleil"), photo("barques-port-peche-oualidia")]),
    ...page("/excursion-oualidia", 0.8, "weekly", [...new Set(tripImages)]),
    ...page("/blog", 0.7, "weekly"),
    ...POSTS.flatMap((p) => page(`/blog/${p.slug}`, 0.7, "monthly", [photo(p.img)])),
    ...page("/informations-legales", 0.3, "yearly"),
  ];
}

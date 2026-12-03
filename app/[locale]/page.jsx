import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Rooms from "@/components/Rooms";
import Night from "@/components/Night";
import VideoTour from "@/components/VideoTour";
import BookingSection from "@/components/BookingSection";
import StickyBook from "@/components/StickyBook";
import { HouseHead, Stay, Place, ExcursionTeaser, Faq, Footer } from "@/components/Sections";
import { SITE } from "@/lib/config";
import { rentalLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";

export default async function Home({ params }) {
  const { locale } = await params;
  return (
    <Experience house={SITE.house}>
      <JsonLd data={rentalLd(locale)} />
      <Header locale={locale} />
      <main id="contenu" tabIndex={-1}>
        <Hero locale={locale} />
        <Intro locale={locale} />
        <HouseHead locale={locale} />
        <Rooms locale={locale} />
        <VideoTour locale={locale} />
        <Stay locale={locale} />
        <Place locale={locale} />
        <ExcursionTeaser locale={locale} />
        <Night locale={locale} />
        <BookingSection locale={locale} />
        <Faq locale={locale} />
      </main>
      <Footer locale={locale} />
      <StickyBook locale={locale} />
    </Experience>
  );
}

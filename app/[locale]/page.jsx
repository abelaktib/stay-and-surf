import Experience from "@/components/Experience";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Rooms from "@/components/Rooms";
import Night from "@/components/Night";
import VideoTour from "@/components/VideoTour";
import Offers from "@/components/Offers";
import TrustBand from "@/components/TrustBand";
import { Table, Amenities, Reviews, Welcome } from "@/components/Showcase";
import BookingSection from "@/components/BookingSection";
import StickyBook from "@/components/StickyBook";
import { HouseHead, Stay, Place, Faq, Footer } from "@/components/Sections";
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
        <Welcome locale={locale} />
        <Offers locale={locale} />
        <TrustBand locale={locale} />
        <HouseHead locale={locale} />
        <Rooms locale={locale} />
        <VideoTour locale={locale} />
        <Table locale={locale} />
        <Amenities locale={locale} />
        <Reviews locale={locale} />
        <Stay locale={locale} />
        <Place locale={locale} />
        <Night locale={locale} />
        <BookingSection locale={locale} />
        <Faq locale={locale} />
      </main>
      <Footer locale={locale} />
      <StickyBook locale={locale} />
    </Experience>
  );
}

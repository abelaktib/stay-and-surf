import { getTakenSeats } from "@/lib/excursionStore";
import { EXCURSION, upcomingDates, bookingClosed, seatsLeft, casablancaNow, hasSouk } from "@/lib/excursion";

export const dynamic = "force-dynamic";

/** Samedis et dimanches à venir avec les places restantes */
export async function GET() {
  const now = casablancaNow();
  const { taken, degraded } = await getTakenSeats();
  const dates = upcomingDates(now).map((date) => ({
    date,
    left: seatsLeft(date, taken),
    souk: hasSouk(date),
    closed: bookingClosed(date, now) || EXCURSION.closedDates.includes(date),
  }));
  return Response.json(
    { dates, capacity: EXCURSION.capacity, degraded },
    { headers: { "Cache-Control": degraded ? "no-store" : "public, s-maxage=60, stale-while-revalidate=300" } }
  );
}

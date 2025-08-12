import RentalTable from "@/src/components/rentals/list"
import { type Rental } from "@prisma/client"
import prisma from "@/src/lib/prisma";

// Force dynamic rendering for this page to always fetch fresh data from the database.
// This is intentionally enabled here because this is a test app.
// In a production-grade application, a better approach would be to fetch data
// on the client or use server actions combined with incremental static regeneration (ISR)
// or a state management solution (e.g., React Query, SWR, Zustand) to avoid disabling caching globally.
export const dynamic = "force-dynamic";
async function getRentals(): Promise<Rental[]> {
  return await prisma.rental.findMany({
    orderBy: { startDate: 'desc' },
  })
}

export default async function HomePage() {
  let rentals: Rental[] = []
  try {
    rentals = await getRentals()
  } catch (error) {
    // Handle error, e.g., log it or show a notification
    console.error("Error fetching rentals:", error)
  }

  return <RentalTable initialRentals={rentals} />
}

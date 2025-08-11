import RentalTable from "@/src/components/rentals/list"
import prisma from "@/src/lib/prisma"


async function getRentals() {
  return await prisma.rental.findMany({
    include: { Car: true },
    orderBy: { startDate: 'desc' }
  })
}

export default async function HomePage() {
  const rentals = await getRentals()

  return <RentalTable initialRentals={rentals} />
}

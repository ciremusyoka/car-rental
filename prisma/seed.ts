import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Bulk create test cars
  await prisma.car.createMany({
    data: [
      {
        id: 'car-001',
        odometer: 25000,
        status: 'Rented'
      },
      {
        id: 'car-002',
        odometer: 15000,
        status: 'Active'
      },
      {
        id: 'car-003',
        odometer: 35000,
        status: 'Rented'
      },
      {
        id: 'car-004',
        odometer: 8000,
        status: 'Active'
      }
    ]
  })

  // Bulk create test rentals
  await prisma.rental.createMany({
    data: [
      {
        id: 'rental-001',
        carId: 'car-001',
        customerEmail: 'john.doe@example.com',
        startDate: new Date('2024-01-15'),
        endDate: new Date('2024-01-22'),
        odometerStart: 24500,
        status: 'Active'
      },
      {
        id: 'rental-002',
        carId: 'car-002',
        customerEmail: 'jane.smith@example.com',
        startDate: new Date('2024-01-10'),
        endDate: new Date('2024-01-17'),
        returnedAt: new Date('2024-01-17'),
        odometerStart: 14500,
        odometerEnd: 15000,
        status: 'Returned'
      },
      {
        id: 'rental-003',
        carId: 'car-003',
        customerEmail: 'mike.johnson@example.com',
        startDate: new Date('2024-01-20'),
        endDate: new Date('2024-01-27'),
        odometerStart: 34200,
        status: 'Active'
      },
      {
        id: 'rental-004',
        carId: 'car-004',
        customerEmail: 'sarah.wilson@example.com',
        startDate: new Date('2024-01-25'),
        endDate: new Date('2024-02-01'),
        odometerStart: 7800,
        status: 'Draft'
      },
      {
        id: 'rental-005',
        carId: 'car-001',
        customerEmail: 'robert.brown@example.com',
        startDate: new Date('2024-01-05'),
        endDate: new Date('2024-01-12'),
        returnedAt: new Date('2024-01-12'),
        odometerStart: 24000,
        odometerEnd: 24500,
        damageReport: 'Minor scratch on rear bumper',
        status: 'Returned'
      }
    ]
  })

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

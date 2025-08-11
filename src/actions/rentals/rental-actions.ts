'use server'

import { z } from 'zod'
import { RentalStatus, VehicleStatus, type Rental } from '@prisma/client'
import { canReturnRental, RentalPermissionResponse } from '@/src/lib/permissions'
import prisma from '@/src/lib/prisma'
import { notifyCustomer } from '@/src/lib/utils'

// Input validation schema
const ReturnRentalSchema = z.object({
  rentalId: z.string().min(1, 'Rental ID is required'),
  odometerEnd: z.number().int().positive('Odometer reading must be a positive integer'),
  damageReport: z.string().optional()
})

// Type for the validated input
type ReturnRentalInput = z.infer<typeof ReturnRentalSchema>
type ReturnRentalResponse = {
  message?: string;
  details?: string;
  data?: Rental
} & RentalPermissionResponse

const thankYouMessage = `
  Dear Customer,

  Your car rental return has been successfully processed.

  Thank you for choosing us!

  Best regards,  
  The Car Rental Team
`

/**
 * Server action for returning a rental
 * @param {ReturnRentalInput} input - Input data for returning a rental
 * @returns {Promise<ReturnRentalResponse>} - Result of the return operation
 */
export async function returnRental(input: ReturnRentalInput): Promise<ReturnRentalResponse> {
  try {
    // Check user permissions
    const { success, error } = canReturnRental()
    if (!success) {
      return { success, error }
    }

    // Validate input with zod
    const { rentalId, odometerEnd, damageReport } = ReturnRentalSchema.parse(input)

    // Fetch rental by ID
    const rental = await prisma.rental.findUnique({
      where: { id: rentalId },
      include: { Car: true }
    })

    if (!rental) {
      return {
        success: false,
        error: 'Rental information not found'
      }
    }

    // Verify rental status is Active
    if (rental.status !== RentalStatus.Active) {
      return {
        success: false,
        error: `Cannot return rental with status: ${rental.status}. Only Active rentals can be returned.`
      }
    }

    // Validate odometer reading
    if (odometerEnd < rental.odometerStart) {
      return {
        success: false,
        error: 'End odometer reading cannot be less than start reading'
      }
    }

    // Update rental and car records in a transaction
    const result = await prisma.$transaction([
      prisma.rental.update({
        where: { id: rentalId },
        data: {
          odometerEnd,
          returnedAt: new Date(),
          damageReport: damageReport || null,
          status: RentalStatus.Returned
        }
      }),
      prisma.car.update({
        where: { id: rental.carId },
        data: {
          status: VehicleStatus.Active,
          odometer: odometerEnd
        }
      })
    ])

    // Notify customer
    // Assuming this function implements retries and error handling we don't need to await
    // Also this could be pushing to a queue and the console a logger
    notifyCustomer(rental.customerEmail, thankYouMessage)
      .catch(err => console.error('Notification failed:', err))

    return {
      success: true,
      message: 'Rental returned successfully',
      data: { ...result[0] }
    }

  } catch (error) {
    // Handle validation errors
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: 'Validation failed',
        details: error.message
      }
    }

    // Handle other errors
    return {
      success: false,
      error: 'Failed to process rental return',
      details: error instanceof Error ? error.message : 'Unknown error'
    }
  }
}

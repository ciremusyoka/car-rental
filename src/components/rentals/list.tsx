'use client'

import { useState } from 'react'
import { RentalStatus, type Rental, type Car } from '@prisma/client'
import ReturnRentalModal from './return-rental-modal'
import SuccessModal from '../success-modal'

type RentalWithCar = Rental & { Car: Car }

enum FilterStatus {
  All = 'All',
  Active = 'Active',
  Returned = 'Returned'
}

interface RentalTableProps {
  initialRentals: RentalWithCar[]
}

export default function RentalTable({ initialRentals }: RentalTableProps) {
  const [rentals, setRentals] = useState<RentalWithCar[]>(initialRentals)
  const [filter, setFilter] = useState<FilterStatus>(FilterStatus.All)
  const [showReturnModal, setShowReturnModal] = useState<string | null>(null)
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false)

  const filteredRentals = rentals.filter(rental => {
    if (filter === FilterStatus.All) return true
    return rental.status === filter
  })

  const rentalUpdateSuccess = (data: Rental) => {
    setShowReturnModal(null)
    setShowSuccessModal(true)
    const updatedRentals = rentals.map(rental =>
      rental.id === data.id ? { ...rental, ...data } : rental
    )
    setRentals(updatedRentals)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Rental Management</h1>

      {/* Filters */}
      <div className="mb-4 flex gap-2">
        {Object.values(FilterStatus).map((status) => (
          <button
            key={status}
            onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-md ${filter === status
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full border-gray-300">
          <thead>
            <tr>
              <th className="px-4 py-2 border text-left">Rental ID</th>
              <th className="px-4 py-2 border text-left">Car ID</th>
              <th className="px-4 py-2 border text-left">Customer Email</th>
              <th className="px-4 py-2 border text-left">Start Date</th>
              <th className="px-4 py-2 border text-left">End Date</th>
              <th className="px-4 py-2 border text-left">Status</th>
              <th className="px-4 py-2 border text-left">Odometer Start</th>
              <th className="px-4 py-2 border text-left">Odometer End</th>
              <th className="px-4 py-2 border text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRentals.map((rental) => (
              <tr key={rental.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                <td className="px-4 py-2 border">{rental.id}</td>
                <td className="px-4 py-2 border">{rental.carId}</td>
                <td className="px-4 py-2 border">{rental.customerEmail}</td>
                <td className="px-4 py-2 border">
                  {rental.startDate.toLocaleDateString()}
                </td>
                <td className="px-4 py-2 border">
                  {rental.endDate.toLocaleDateString()}
                </td>
                <td className="px-4 py-2 border">
                  <span className={`px-2 py-1 rounded text-sm ${rental.status === 'Active'
                    ? 'bg-green-100 text-green-800'
                    : rental.status === 'Returned'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-800'
                    }`}>
                    {rental.status}
                  </span>
                </td>
                <td className="px-4 py-2 border">{rental.odometerStart.toLocaleString()}</td>
                <td className="px-4 py-2 border">
                  {rental.odometerEnd?.toLocaleString() || '-'}
                </td>
                <td className="px-4 py-2 border">
                  {rental.status === RentalStatus.Active && (
                    <button
                      onClick={() => setShowReturnModal(rental.id)}
                      className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
                    >
                      Mark as Returned
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredRentals.length === 0 && (
        <p className="text-gray-500 text-center py-8">
          No rentals found for the selected filter.
        </p>
      )}

      <ReturnRentalModal
        isOpen={!!showReturnModal}
        onClose={() => setShowReturnModal(null)}
        rentalId={showReturnModal || ''}
        onSubmitSuccess={rentalUpdateSuccess}
      />

      <SuccessModal
        onClose={() => setShowSuccessModal(false)}
        message={"Rental has been updated successfully."}
        show={showSuccessModal}
      />
    </div>
  )
}
'use client'

import { returnRental } from '@/src/actions/rentals/rental-actions'
import { Rental } from '@prisma/client'
import { useState } from 'react'

interface ReturnRentalModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmitSuccess: (data: Rental) => void
  rentalId: string
}

export default function ReturnRentalModal({
  isOpen,
  onClose,
  onSubmitSuccess,
  rentalId,
}: ReturnRentalModalProps) {
  const [odometerEnd, setOdometerEnd] = useState('')
  const [damageReport, setDamageReport] = useState('')
  const [isLoading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (!isOpen) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const odometerValue = parseInt(odometerEnd)
    if (isNaN(odometerValue) || odometerValue <= 0) {
      setError('Please enter a valid odometer reading')
      return
    }

    try {
      const result = await returnRental({
        rentalId,
        odometerEnd: odometerValue,
        damageReport: damageReport || undefined,
      })

      if (result.success) {
        onSubmitSuccess(result.data as Rental)
      } else {
        setError(`Error: ${result.error}`)
      }
    } catch (error) {
      setError(`Failed to process rental return: ${error}`)
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (isLoading) {
      return;
    }
    setOdometerEnd('')
    setDamageReport('')
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-[#10101094] bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md text-black">
        <h2 className="text-xl font-bold mb-4">Return Rental: {rentalId}</h2>

        <form onSubmit={handleSubmit}>
          {error && <p className="text-red-500 mb-4">{error}</p>}
          <div className="mb-4">
            <label htmlFor="odometerEnd" className="block text-sm font-medium text-gray-700 mb-2">
              End Odometer Reading *
            </label>
            <input
              type="number"
              id="odometerEnd"
              value={odometerEnd}
              onChange={(e) => setOdometerEnd(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter current odometer reading"
              required
              disabled={isLoading}
            />
          </div>

          <div className="mb-6">
            <label htmlFor="damageReport" className="block text-sm font-medium text-gray-700 mb-2">
              Damage Report (Optional)
            </label>
            <textarea
              id="damageReport"
              value={damageReport}
              onChange={(e) => setDamageReport(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Describe any damage to the vehicle..."
              rows={3}
              disabled={isLoading}
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={handleClose}
              className="px-4 py-2 text-gray-600 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:opacity-50"
              disabled={isLoading}
            >
              {isLoading ? 'Processing...' : 'Mark as Returned'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

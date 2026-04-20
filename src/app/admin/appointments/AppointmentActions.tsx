'use client'

import { useState } from 'react'
import { updateAppointmentStatus } from '@/app/actions/appointments'
import { useRouter } from 'next/navigation'

export default function AppointmentActions({ id, currentStatus }: { id: string; currentStatus: string }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  async function handleUpdate(status: string) {
    setLoading(true)
    await updateAppointmentStatus(id, status)
    router.refresh()
    setLoading(false)
  }

  return (
    <div className="flex space-x-1">
      {currentStatus !== 'confirmed' && currentStatus !== 'completed' && (
        <button
          onClick={() => handleUpdate('confirmed')}
          disabled={loading}
          className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-medium hover:bg-green-200 disabled:opacity-50"
        >
          Confirm
        </button>
      )}
      {currentStatus !== 'completed' && (
        <button
          onClick={() => handleUpdate('completed')}
          disabled={loading}
          className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 disabled:opacity-50"
        >
          Complete
        </button>
      )}
      {currentStatus !== 'cancelled' && (
        <button
          onClick={() => handleUpdate('cancelled')}
          disabled={loading}
          className="px-2 py-1 bg-red-100 text-red-700 rounded-lg text-xs font-medium hover:bg-red-200 disabled:opacity-50"
        >
          Cancel
        </button>
      )}
    </div>
  )
}

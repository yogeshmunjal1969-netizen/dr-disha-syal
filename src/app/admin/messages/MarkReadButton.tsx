'use client'

import { useRouter } from 'next/navigation'

export default function MarkReadButton({ id }: { id: string }) {
  const router = useRouter()

  async function handleMarkRead() {
    await fetch(`/api/admin/messages/${id}/read`, { method: 'POST' })
    router.refresh()
  }

  return (
    <button
      onClick={handleMarkRead}
      className="px-3 py-1.5 bg-sky-100 text-sky-700 rounded-lg text-xs font-medium hover:bg-sky-200 transition-colors"
    >
      Mark Read
    </button>
  )
}

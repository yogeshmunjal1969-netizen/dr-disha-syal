import { prisma } from '@/lib/prisma'
import { formatDate } from '@/lib/utils'
import MarkReadButton from './MarkReadButton'

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
        <p className="text-gray-500 mt-1">
          {messages.filter(m => !m.read).length} unread · {messages.length} total
        </p>
      </div>

      <div className="space-y-4">
        {messages.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center text-gray-400">
            No messages yet
          </div>
        ) : (
          messages.map((msg) => (
            <div key={msg.id} className={`bg-white rounded-2xl border shadow-sm p-6 ${!msg.read ? 'border-sky-200 bg-sky-50/30' : 'border-gray-100'}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {msg.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <p className="font-semibold text-gray-900">{msg.name}</p>
                      {!msg.read && (
                        <span className="text-xs px-2 py-0.5 bg-sky-100 text-sky-600 rounded-full font-medium">New</span>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 text-xs text-gray-500 mt-0.5">
                      <span>{msg.email}</span>
                      {msg.phone && <span>· {msg.phone}</span>}
                    </div>
                    <p className="font-medium text-gray-800 mt-3 text-sm">{msg.subject}</p>
                    <p className="text-gray-600 text-sm mt-1 leading-relaxed">{msg.message}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-2 ml-4">
                  <p className="text-xs text-gray-400">{formatDate(msg.createdAt.toISOString())}</p>
                  {!msg.read && <MarkReadButton id={msg.id} />}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

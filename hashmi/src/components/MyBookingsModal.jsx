import Modal from './Modal'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'

export default function MyBookingsModal({ isOpen, onClose }) {
  const { user } = useAuth()
  const { getUserBookings, cancelBooking } = useBooking()
  const bookings = user ? getUserBookings(user.id) : []

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      await cancelBooking(id, user.id)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="My Bookings" wide>
      {bookings.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <div className="text-5xl mb-4">🏏</div>
          <p>No bookings yet. Book your first slot!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div
              key={b.id}
              className={`glass rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                b.status === 'cancelled' ? 'opacity-50' : ''
              }`}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-neon font-bold text-sm">{b.id}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      b.status === 'confirmed'
                        ? 'bg-neon/20 text-neon'
                        : 'bg-red-500/20 text-red-400'
                    }`}
                  >
                    {b.status}
                  </span>
                </div>
                <p className="text-white font-medium">
                  {b.lane} · {b.date} · {b.time}
                </p>
                <p className="text-gray-400 text-sm">
                  {b.players} players · {b.duration}hr{b.duration > 1 ? 's' : ''}
                  {b.notes && ` · ${b.notes}`}
                </p>
              </div>
              {b.status === 'confirmed' && (
                <button
                  onClick={() => handleCancel(b.id)}
                  className="px-4 py-2 text-sm border border-red-500/50 text-red-400 rounded-lg hover:bg-red-500/10 transition-colors shrink-0"
                >
                  Cancel
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </Modal>
  )
}

import { useState } from 'react'
import Modal from './Modal'
import { useAuth } from '../context/AuthContext'
import { useBooking } from '../context/BookingContext'

export default function BookingModal({ isOpen, onClose, onRequireLogin }) {
  const { user } = useAuth()
  const { createBooking, LANES, TIME_SLOTS } = useBooking()
  const [form, setForm] = useState({
    date: '',
    time: '',
    lane: '',
    players: '2',
    duration: '1',
    notes: '',
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      onRequireLogin()
      return
    }
    setError('')
    setSuccess('')
    setLoading(true)

    const result = await createBooking({
      userId: user.id,
      userName: user.name,
      userEmail: user.email,
      userPhone: user.phone,
      date: form.date,
      time: form.time,
      lane: form.lane,
      players: parseInt(form.players),
      duration: parseInt(form.duration),
      notes: form.notes,
    })

    setLoading(false)
    if (result.success) {
      setSuccess(`Booking confirmed! ID: ${result.booking.id}`)
      setForm({ date: '', time: '', lane: '', players: '2', duration: '1', notes: '' })
      setTimeout(() => {
        setSuccess('')
        onClose()
      }, 2500)
    } else {
      setError(result.message)
    }
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Book Your Slot" wide>
      {!user && (
        <div className="bg-yellow-500/20 border border-yellow-500/50 text-yellow-200 px-4 py-3 rounded-lg text-sm mb-4">
          Please login or sign up to book a slot.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-300 px-4 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}
        {success && (
          <div className="bg-neon/20 border border-neon/50 text-neon px-4 py-2 rounded-lg text-sm">
            {success}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Date</label>
            <input
              name="date"
              type="date"
              min={today}
              value={form.date}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Time Slot</label>
            <select
              name="time"
              value={form.time}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
            >
              <option value="" className="bg-gray-900">Select time</option>
              {TIME_SLOTS.map((t) => (
                <option key={t} value={t} className="bg-gray-900">{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Lane</label>
            <select
              name="lane"
              value={form.lane}
              onChange={handleChange}
              required
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
            >
              <option value="" className="bg-gray-900">Select lane</option>
              {LANES.map((l) => (
                <option key={l} value={l} className="bg-gray-900">{l}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Players</label>
            <select
              name="players"
              value={form.players}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
            >
              {[2, 4, 6, 8, 10, 12].map((n) => (
                <option key={n} value={n} className="bg-gray-900">{n} Players</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Duration (hours)</label>
            <select
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
            >
              {[1, 2, 3, 4].map((n) => (
                <option key={n} value={n} className="bg-gray-900">{n} Hour{n > 1 ? 's' : ''}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1">Price Estimate</label>
            <div className="w-full bg-neon/10 border border-neon/30 rounded-xl px-4 py-3 text-neon font-bold">
              Rs. {(parseInt(form.duration) || 1) * 2500 * (parseInt(form.players) || 2) / 2}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-1">Special Notes (optional)</label>
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            rows={2}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors resize-none"
            placeholder="Any special requirements..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-neon text-black font-bold py-3 rounded-xl hover:bg-neon-dark transition-colors neon-glow disabled:opacity-50 text-lg"
        >
          {loading ? 'Booking...' : 'Confirm Booking →'}
        </button>
      </form>
    </Modal>
  )
}

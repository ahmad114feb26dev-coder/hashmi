import { createContext, useContext, useState, useEffect } from 'react'
import { getBookings, persistBookings, loadBookings } from '../utils/storage'

const BookingContext = createContext(null)

const LANES = Array.from({ length: 12 }, (_, i) => `Lane ${i + 1}`)
const TIME_SLOTS = [
  '06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM',
  '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM',
]

export function BookingProvider({ children }) {
  const [bookings, setBookings] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    async function init() {
      const loaded = await loadBookings()
      setBookings(loaded)
      setReady(true)
    }
    init()
  }, [])

  const createBooking = async (bookingData) => {
    const all = bookings.length ? bookings : getBookings()
    const conflict = all.find(
      (b) =>
        b.date === bookingData.date &&
        b.time === bookingData.time &&
        b.lane === bookingData.lane &&
        b.status !== 'cancelled'
    )
    if (conflict) {
      return { success: false, message: 'This slot is already booked! Choose another.' }
    }

    const booking = {
      id: `BK-${Date.now()}`,
      ...bookingData,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
    }
    const updated = [...all, booking]
    await persistBookings(updated)
    setBookings(updated)
    return { success: true, message: 'Booking confirmed & saved!', booking }
  }

  const getUserBookings = (userId) => bookings.filter((b) => b.userId === userId)

  const cancelBooking = async (bookingId, userId) => {
    const all = [...bookings]
    const idx = all.findIndex((b) => b.id === bookingId && b.userId === userId)
    if (idx === -1) return { success: false, message: 'Booking not found.' }
    all[idx] = { ...all[idx], status: 'cancelled' }
    await persistBookings(all)
    setBookings(all)
    return { success: true, message: 'Booking cancelled.' }
  }

  return (
    <BookingContext.Provider value={{ bookings, ready, createBooking, getUserBookings, cancelBooking, LANES, TIME_SLOTS }}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used within BookingProvider')
  return ctx
}

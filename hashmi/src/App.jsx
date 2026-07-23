import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Products from './components/Products'
import Categories from './components/Categories'
import About from './components/About'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import RegisterModal from './components/RegisterModal'
import BookingModal from './components/BookingModal'
import MyBookingsModal from './components/MyBookingsModal'
import Blogs from './components/Blogs'

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const [registerOpen, setRegisterOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [myBookingsOpen, setMyBookingsOpen] = useState(false)

  const openLogin = () => { setRegisterOpen(false); setLoginOpen(true) }
  const openRegister = () => { setLoginOpen(false); setRegisterOpen(true) }
  const openBooking = () => setBookingOpen(true)
  const scrollToGallery = () => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <BrowserRouter>
      {/* Navbar ab Routes se bahar hai, isliye Blogs aur Home dono par show hoga */}
      <Navbar
        onLogin={openLogin}
        onRegister={openRegister}
        onBook={openBooking}
        onMyBookings={() => setMyBookingsOpen(true)}
      />

      <Routes>
        {/* Route 1: Main Home Page */}
        <Route path="/" element={
          <>
            <Hero onBook={openBooking} onGallery={scrollToGallery} />
            <Products onBook={openBooking} />
            <Categories onBook={openBooking} />
            <About />
            <Gallery />
            <Contact />
            <Footer />
          </>
        } />

        {/* Route 2: Blogs Page */}
        <Route path="/blogs" element={<Blogs />} />
      </Routes>

      {/* Modals bhi bahar nikal diye taake Blogs page se bhi Login ya Booking ho sake */}
      <LoginModal
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSwitchToRegister={openRegister}
      />
      <RegisterModal
        isOpen={registerOpen}
        onClose={() => setRegisterOpen(false)}
        onSwitchToLogin={openLogin}
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        onRequireLogin={openLogin}
      />
      <MyBookingsModal
        isOpen={myBookingsOpen}
        onClose={() => setMyBookingsOpen(false)}
      />
    </BrowserRouter>
  )
}
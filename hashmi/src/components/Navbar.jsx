import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

// Href mein "/" add kiya taake Blogs page se wapis Home par aa sakein
const NAV_LINKS = [
  { label: 'Home', href: '/' }, 
  { label: 'Products', href: '/#products' },
  { label: 'Categories', href: '/#categories' },
  { label: 'Blogs', href: '/blogs' }, // target hata diya taake same page par open ho aur Back button chale
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
]

export default function Navbar({ onLogin, onRegister, onBook, onMyBookings }) {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]">
      <div className="border-b border-gold/30 bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="/" className="flex items-center gap-1 shrink-0">
              <span className="font-[family-name:var(--font-display)] italic text-neon text-lg md:text-xl font-bold">
                The
              </span>
              <span className="font-[family-name:var(--font-display)] italic text-white text-lg md:text-xl font-bold">
                Crease
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-300 hover:text-white transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {user ? (
                <>
                  <button
                    onClick={onMyBookings}
                    className="text-sm text-gray-300 hover:text-neon transition-colors"
                  >
                    My Bookings
                  </button>
                  <span className="text-neon text-sm font-medium">{user.name.split(' ')[0]}</span>
                  <button
                    onClick={logout}
                    className="px-5 py-2 text-sm border border-neon/50 text-neon rounded-full hover:bg-neon/10 transition-colors"
                  >
                    Logout
                  </button>
                  <button
                    onClick={onBook}
                    className="px-5 py-2 text-sm bg-neon text-black font-bold rounded-full hover:bg-neon-dark transition-colors"
                  >
                    Book Now
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={onLogin}
                    className="px-5 py-2 text-sm border border-neon/50 text-neon rounded-full hover:bg-neon/10 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={onRegister}
                    className="px-5 py-2 text-sm bg-neon text-black font-bold rounded-full hover:bg-neon-dark transition-colors"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0a0a0a] border-b border-white/10">
          <div className="px-4 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="block text-gray-300 hover:text-white py-2"
              >
                {link.label}
              </a>
            ))}
            <hr className="border-white/10" />
            {user ? (
              <>
                <button onClick={() => { onMyBookings(); setMenuOpen(false) }} className="block w-full text-left text-gray-300 py-2">
                  My Bookings
                </button>
                <button onClick={() => { logout(); setMenuOpen(false) }} className="block w-full text-left text-neon py-2">
                  Logout ({user.name})
                </button>
                <button
                  onClick={() => { onBook(); setMenuOpen(false) }}
                  className="w-full bg-neon text-black font-bold py-2 rounded-full"
                >
                  Book Now
                </button>
              </>
            ) : (
              <div className="flex gap-3">
                <button onClick={() => { onLogin(); setMenuOpen(false) }} className="flex-1 border border-neon/50 text-neon py-2 rounded-full">
                  Login
                </button>
                <button onClick={() => { onRegister(); setMenuOpen(false) }} className="flex-1 bg-neon text-black font-bold py-2 rounded-full">
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
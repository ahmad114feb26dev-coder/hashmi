import { useState } from 'react'
import { saveMessage } from '../utils/storage'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await saveMessage(form)
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setLoading(false)
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="text-neon text-sm font-semibold tracking-widest uppercase">Contact</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-6">Get In Touch</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Have questions about bookings, packages, or events? Reach out and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-neon text-xl">📍</div>
                <div>
                  <div className="text-white font-medium">Location</div>
                  <div className="text-gray-400 text-sm">DHA Phase 6, Lahore, Pakistan</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-neon text-xl">📞</div>
                <div>
                  <div className="text-white font-medium">Phone</div>
                  <div className="text-gray-400 text-sm">+92 300 1234567</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-neon text-xl">✉️</div>
                <div>
                  <div className="text-white font-medium">Email</div>
                  <div className="text-gray-400 text-sm">info@thecrease.pk</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-neon text-xl">🕐</div>
                <div>
                  <div className="text-white font-medium">Hours</div>
                  <div className="text-gray-400 text-sm">Open 24/7 — All days</div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-4">
            {sent && (
              <div className="bg-neon/20 border border-neon/50 text-neon px-4 py-2 rounded-lg text-sm">
                Message sent & saved! We&apos;ll get back to you soon.
              </div>
            )}
            <div>
              <label className="block text-sm text-gray-400 mb-1">Name</label>
              <input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors"
                placeholder="you@email.com"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Message</label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon transition-colors resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-neon text-black font-bold py-3 rounded-xl hover:bg-neon-dark transition-colors neon-glow disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

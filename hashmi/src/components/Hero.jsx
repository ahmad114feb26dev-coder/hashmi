import StatsBar from './StatsBar'
import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

export default function Hero({ onBook, onGallery }) {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      <div className="absolute inset-0">
        <SafeImage
          src={IMAGES.hero}
          alt="Indoor cricket arena"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6 animate-fade-in-up">
            <span className="text-neon">★</span>
            <span className="text-neon text-sm font-medium">Premium Indoor Cricket Experience</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            <span className="text-white block">STEP UP TO</span>
            <span className="text-neon text-glow block">THE CREASE</span>
          </h1>

          <p className="text-gray-300 text-base md:text-lg max-w-xl mb-8 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            State-of-the-art turf, stadium-grade lighting, and instant slot booking.
            Train, compete, and play your best game any hour of the day.
          </p>

          <div className="flex flex-wrap gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={onBook}
              className="px-8 py-4 bg-neon text-black font-bold rounded-full text-lg hover:bg-neon-dark transition-all neon-glow animate-pulse-glow flex items-center gap-2"
            >
              Book Your Slot Now
              <span>→</span>
            </button>
            <button
              onClick={onGallery}
              className="px-8 py-4 border border-white/30 text-white font-medium rounded-full text-lg hover:bg-white/10 transition-colors"
            >
              View Gallery
            </button>
          </div>

          <StatsBar />
        </div>
      </div>
    </section>
  )
}

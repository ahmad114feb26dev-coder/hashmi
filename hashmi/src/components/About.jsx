import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

const FEATURES = [
  { icon: '💡', title: 'Stadium Lighting', desc: 'Professional floodlights for day & night play' },
  { icon: '🌿', title: 'Pro Turf', desc: 'ICC-standard artificial turf with proper bounce' },
  { icon: '📹', title: 'Video Analysis', desc: 'HD cameras for technique review and improvement' },
  { icon: '🏋️', title: 'Fitness Zone', desc: 'Dedicated gym area for cricket-specific training' },
  { icon: '🍹', title: 'Café & Lounge', desc: 'Premium refreshments and team gathering space' },
  { icon: '🔒', title: 'Secure Lockers', desc: 'Personal lockers for all your cricket gear' },
]

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-neon text-sm font-semibold tracking-widest uppercase">About Us</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mt-3 mb-6">
              Pakistan&apos;s Finest Indoor Cricket Arena
            </h2>
            <p className="text-gray-400 leading-relaxed mb-4">
              The Crease is a state-of-the-art indoor cricket facility designed for players of all levels.
              Whether you&apos;re a weekend warrior or a professional athlete, our 12 pro turf lanes,
              24/7 access, and world-class amenities give you everything you need to elevate your game.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
              Founded with a passion for cricket, we&apos;ve created a space where the game never stops —
              rain or shine, day or night. Book your slot instantly and step up to the crease.
            </p>
            <div className="flex gap-8">
              <div>
                <div className="text-3xl font-black text-neon">500+</div>
                <div className="text-gray-400 text-sm">Happy Players</div>
              </div>
              <div>
                <div className="text-3xl font-black text-neon">3+</div>
                <div className="text-gray-400 text-sm">Years Running</div>
              </div>
              <div>
                <div className="text-3xl font-black text-neon">50+</div>
                <div className="text-gray-400 text-sm">Tournaments</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <SafeImage
              src={IMAGES.match}
              alt="Indoor cricket facility"
              className="rounded-2xl w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-4 -left-4 glass rounded-xl px-6 py-4 neon-glow">
              <div className="text-neon font-black text-2xl">VIP</div>
              <div className="text-gray-300 text-sm">Premium Experience</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass rounded-xl p-5 flex gap-4 hover:border-neon/20 transition-colors">
              <span className="text-3xl shrink-0">{f.icon}</span>
              <div>
                <h3 className="text-white font-bold mb-1">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

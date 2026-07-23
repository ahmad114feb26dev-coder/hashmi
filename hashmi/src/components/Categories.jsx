import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

const CATEGORIES = [
  { title: 'Batting Practice', image: IMAGES.batting, desc: 'Perfect your cover drive and pull shot on pro-grade turf.' },
  { title: 'Bowling Nets', image: IMAGES.nets, desc: 'High-speed bowling machines and professional net sessions.' },
  { title: 'Match Play', image: IMAGES.match, desc: 'Full indoor cricket matches with scoreboards and umpiring.' },
  { title: 'Youth Academy', image: IMAGES.training, desc: 'Structured programs for young cricketers aged 8-18.' },
]

export default function Categories({ onBook }) {
  return (
    <section id="categories" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-[#0f1a0f] to-dark" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-neon text-sm font-semibold tracking-widest uppercase">Categories</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3">What We Offer</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onClick={onBook}
            >
              <div className="aspect-[3/4]">
                <SafeImage
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <h3 className="text-xl font-bold text-white mb-1">{cat.title}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {cat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

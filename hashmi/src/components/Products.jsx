import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

const PRODUCTS = [
  {
    title: 'Lane Booking',
    price: 'Rs. 2,500/hr',
    desc: 'Premium turf lane with full cricket setup, bowling machine available.',
    image: IMAGES.nets,
    tag: 'Popular',
  },
  {
    title: 'Coaching Session',
    price: 'Rs. 5,000/hr',
    desc: 'Professional coaching with video analysis and personalized training plans.',
    image: IMAGES.training,
    tag: 'Pro',
  },
  {
    title: 'Team Package',
    price: 'Rs. 15,000',
    desc: 'Full team booking for 2 hours — includes equipment, refreshments & locker room.',
    image: IMAGES.match,
    tag: 'Best Value',
  },
  {
    title: 'VIP Lounge Access',
    price: 'Rs. 3,000',
    desc: 'Exclusive lounge with live match streaming, premium seating & refreshments.',
    image: IMAGES.hero,
    tag: 'VIP',
  },
]

export default function Products({ onBook }) {
  return (
    <section id="products" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-neon text-sm font-semibold tracking-widest uppercase">Our Services</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3">Premium Packages</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Choose from our range of world-class indoor cricket experiences tailored for every player.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCTS.map((p) => (
            <div
              key={p.title}
              className="glass rounded-2xl overflow-hidden hover:border-neon/30 transition-all group hover:-translate-y-1"
            >
              <div className="h-40 overflow-hidden relative">
                <SafeImage
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <span className="absolute top-3 right-3 text-xs bg-neon/20 text-neon px-2 py-1 rounded-full font-medium backdrop-blur-sm">
                  {p.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-neon font-bold text-lg mb-3">{p.price}</p>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">{p.desc}</p>
                <button
                  onClick={onBook}
                  className="w-full py-2.5 border border-neon/40 text-neon rounded-xl text-sm font-medium group-hover:bg-neon group-hover:text-black transition-all"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

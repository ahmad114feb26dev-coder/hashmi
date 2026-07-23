import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

const GALLERY_IMAGES = [
  { src: IMAGES.hero, alt: 'Indoor cricket arena', span: 'col-span-2 row-span-2' },
  { src: IMAGES.batting, alt: 'Cricket batting practice', span: '' },
  { src: IMAGES.match, alt: 'Indoor cricket match', span: '' },
  { src: IMAGES.training, alt: 'Cricket training session', span: '' },
  { src: IMAGES.equipment, alt: 'Cricket equipment', span: 'col-span-2' },
]

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-[#0a0f0a] to-dark" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-neon text-sm font-semibold tracking-widest uppercase">Gallery</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3">Inside The Crease</h2>
          <p className="text-gray-400 mt-4">Experience the atmosphere before you step in.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[180px] md:auto-rows-[200px]">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.alt}
              className={`relative rounded-xl overflow-hidden group ${img.span}`}
            >
              <SafeImage
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-neon/0 group-hover:bg-neon/10 transition-colors" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-white text-sm font-medium">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

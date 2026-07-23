import SafeImage from './SafeImage'
import { IMAGES } from '../constants/images'

const BLOGS = [
  {
    id: 1,
    title: '5 Ways Indoor Cricket Improves Your Game',
    date: 'July 5, 2026',
    author: 'Coach Ahmed',
    image: IMAGES.training,
    excerpt:
      'From consistent bounce to floodlit sessions, indoor cricket helps you refine technique without weather delays. Here is how regular net practice can level up your batting and bowling.',
  },
  {
    id: 2,
    title: 'How to Book the Perfect Slot at The Crease',
    date: 'July 8, 2026',
    author: 'The Crease Team',
    image: IMAGES.nets,
    excerpt:
      'Choosing the right lane, time, and duration matters. Learn tips for peak-hour booking, team packages, and getting the most out of every hour on our pro turf lanes.',
  },
  {
    id: 3,
    title: 'Beginner Guide: Stepping Up to Your First Indoor Match',
    date: 'July 12, 2026',
    author: 'Sara Khan',
    image: IMAGES.match,
    excerpt:
      'New to indoor cricket? This guide covers kit basics, court rules, and match formats so you can walk onto the pitch with confidence on your first visit.',
  },
]

export default function Blogs() {
  return (
    <section id="blogs" className="py-20 md:py-28 bg-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="text-neon text-sm font-semibold tracking-widest uppercase">Blogs</span>
          <h2 className="text-3xl md:text-5xl font-black text-white mt-3">Cricket Tips &amp; Stories</h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Training tips, booking guides, and indoor cricket insights from The Crease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BLOGS.map((blog) => (
            <article
              key={blog.id}
              className="glass rounded-2xl overflow-hidden hover:border-neon/30 transition-all group hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden">
                <SafeImage
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                  <span>{blog.date}</span>
                  <span>·</span>
                  <span>{blog.author}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">{blog.excerpt}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

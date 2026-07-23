import { downloadJSON } from '../utils/storage'

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-1 mb-4">
              <span className="font-[family-name:var(--font-display)] italic text-neon text-xl font-bold">The</span>
              <span className="font-[family-name:var(--font-display)] italic text-white text-xl font-bold">Crease</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Pakistan&apos;s premier indoor cricket experience. Train harder, play smarter, anytime.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['Home', 'Products', 'Categories', 'Blogs', 'About', 'Contact'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-gray-400 text-sm hover:text-neon transition-colors"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Follow Us</h4>
            <div className="flex gap-3">
              {['Facebook', 'Instagram', 'Twitter', 'YouTube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 glass rounded-lg flex items-center justify-center text-gray-400 hover:text-neon hover:border-neon/30 transition-colors text-xs"
                  title={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} The Crease. All rights reserved.
          </p>
          <button
            onClick={downloadJSON}
            className="text-xs text-gray-500 hover:text-neon transition-colors"
            title="Export all user & booking data as JSON"
          >
            Export Data (JSON)
          </button>
        </div>
      </div>
    </footer>
  )
}

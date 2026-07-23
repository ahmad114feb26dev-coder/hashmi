const STATS = [
  { value: '12', label: 'Pro Turf Lanes' },
  { value: '24/7', label: 'Open Access' },
  { value: '4.9', label: 'Player Rating' },
]

export default function StatsBar() {
  return (
    <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-12 md:mt-16">
      {STATS.map((stat) => (
        <div
          key={stat.label}
          className="glass rounded-2xl px-8 py-5 text-center min-w-[140px] hover:border-neon/30 transition-colors"
        >
          <div className="text-3xl md:text-4xl font-black text-neon text-glow">{stat.value}</div>
          <div className="text-sm text-gray-300 mt-1">{stat.label}</div>
        </div>
      ))}
    </div>
  )
}

import { ArrowUpRight } from 'lucide-react'

const feature1 = 'https://motionsites.ai/assets/hero-finlytic-preview-CV9g0FHP.gif'
const feature2 = 'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif'

const rows = [
  {
    title: 'Designed to convert. Built to perform.',
    body: 'Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.',
    button: 'Learn more',
    image: feature1,
    reverse: false,
  },
  {
    title: 'It gets smarter. Automatically.',
    body: "Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.",
    button: 'See how it works',
    image: feature2,
    reverse: true,
  },
]

export default function FeaturesChess() {
  return (
    <section id="services" className="py-24 px-6 md:px-16 lg:px-24">
      {/* Section Header */}
      <div className="text-center mb-16">
        <div className="inline-flex liquid-glass rounded-full px-3.5 py-1 mb-6">
          <span className="text-white text-xs font-medium font-body">
            Capabilities
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading italic text-white tracking-tight leading-[0.9]">
          Pro features. Zero complexity.
        </h2>
      </div>

      {/* Chess rows */}
      <div className="space-y-16 max-w-6xl mx-auto">
        {rows.map((row, idx) => (
          <div
            key={idx}
            className={`flex flex-col lg:flex-row items-center gap-12 ${
              row.reverse ? 'lg:flex-row-reverse' : ''
            }`}
          >
            {/* Text */}
            <div className="flex-1 space-y-6">
              <h3 className="text-3xl md:text-4xl font-heading italic text-white leading-tight">
                {row.title}
              </h3>
              <p className="text-white/60 font-body font-light text-sm md:text-base leading-relaxed">
                {row.body}
              </p>
              <button className="liquid-glass-strong rounded-full px-5 py-2.5 text-white font-body text-sm font-medium flex items-center gap-2 hover:bg-white/10 transition-colors">
                {row.button}
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Image */}
            <div className="flex-1">
              <div className="liquid-glass rounded-2xl overflow-hidden">
                <img
                  src={row.image}
                  alt={row.title}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

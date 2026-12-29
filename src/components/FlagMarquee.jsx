const svgs = import.meta.glob('../../node_modules/flag-icons/flags/4x3/{us,gb,au,ng,ph,vn,ke,np}.svg', { eager: true, query: '?url', import: 'default' });
const flag = (code) => svgs[`../../node_modules/flag-icons/flags/4x3/${code}.svg`];

// Markets we can manufacture for. This is not a list of past shipments.
const MARKETS = [['ke', 'Kenya'], ['np', 'Nepal'], ['us', 'United States'], ['gb', 'United Kingdom'], ['au', 'Australia'], ['ng', 'Nigeria'], ['ph', 'Philippines'], ['vn', 'Vietnam']];

export default function FlagMarquee() {
  // The list is repeated so the strip can loop without a gap; copies are hidden from screen readers.
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
      <ul aria-label="Markets we can serve" className="flex w-max animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center">
        {[...MARKETS, ...MARKETS, ...MARKETS, ...MARKETS].map(([code, name], i) => (
          <li key={i} aria-hidden={i >= MARKETS.length} className={`w-44 py-3 text-center ${i >= MARKETS.length ? 'motion-reduce:hidden' : ''}`}>
            <img src={flag(code)} alt="" className={`mx-auto h-20 transition duration-300 hover:scale-110 ${code === 'np' ? '' : 'rounded-sm shadow-md'}`} />
            <span className="mt-4 block text-sm font-medium">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

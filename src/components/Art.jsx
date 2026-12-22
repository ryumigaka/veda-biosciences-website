// Original pack illustrations for the hero showcase (no stock photography).
const Label = ({ x, y, w, h, title, sub }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="#fff" />
    <text x={x + w / 2} y={y + 18} textAnchor="middle" fontSize="7" letterSpacing="2" fill="#4F6D1F" fontWeight="700">YOUR BRAND</text>
    <text x={x + w / 2} y={y + h / 2 + 8} textAnchor="middle" fontSize="15" fontWeight="800" fill="#17231a">{title}</text>
    <text x={x + w / 2} y={y + h - 12} textAnchor="middle" fontSize="7" letterSpacing="1" fill="#5d6b5f">{sub}</text>
  </g>
);

const art = {
  rtd: (
    <>
      <rect x="98" y="14" width="44" height="22" rx="5" fill="#4F6D1F" />
      <path d="M102 36h36v18c0 14 26 20 26 46v150c0 10-8 18-18 18H94c-10 0-18-8-18-18V100c0-26 26-32 26-46z" fill="url(#liquid)" />
      <Label x={76} y={128} w={88} h={92} title="PROTEIN" sub="WATER · 250 ml" />
      <path d="M90 100v145" stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".35" />
    </>
  ),
  whey: (
    <>
      <rect x="66" y="40" width="108" height="32" rx="8" fill="#7FA62E" />
      <rect x="50" y="70" width="140" height="198" rx="24" fill="#22331f" stroke="#7FA62E" strokeOpacity=".5" />
      <Label x={62} y={112} w={116} h={108} title="WHEY" sub="PROTEIN · 1 kg" />
    </>
  ),
  gummy: (
    <>
      <rect x="72" y="48" width="96" height="30" rx="8" fill="#e9eee4" />
      <rect x="58" y="76" width="124" height="190" rx="22" fill="#fff" fillOpacity=".16" stroke="#fff" strokeOpacity=".4" />
      {[[80,100],[112,92],[146,102],[96,122],[132,120],[78,238],[110,246],[144,236],[162,216]].map(([x,y]) => <rect key={`${x}${y}`} x={x-13} y={y-12} width="28" height="26" rx="11" fill="#c2415b" />)}
      <Label x={68} y={138} w={104} h={82} title="GUMMIES" sub="PECTIN BASED" />
    </>
  ),
  eff: (
    <>
      <rect x="88" y="26" width="64" height="30" rx="6" fill="#e9eee4" />
      <rect x="84" y="54" width="72" height="214" rx="10" fill="#e8951f" />
      <Label x={90} y={100} w={60} h={120} title="VIT C" sub="20 TABS" />
      <ellipse cx="182" cy="252" rx="30" ry="14" fill="#f6b95a" /><ellipse cx="182" cy="246" rx="30" ry="14" fill="#ffd28a" />
      {[[170,205,4],[190,185,6],[180,160,3],[198,215,3]].map(([x,y,r]) => <circle key={y} cx={x} cy={y} r={r} fill="#fff" opacity=".5" />)}
    </>
  ),
};

export default function Art({ kind, label }) {
  return (
    <svg viewBox="0 0 240 290" role="img" aria-label={label} className="mx-auto h-64 w-auto sm:h-72">
      <defs><linearGradient id="liquid" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d9ef9f" /><stop offset="1" stopColor="#6f9428" /></linearGradient></defs>
      <ellipse cx="120" cy="274" rx="90" ry="9" fill="#000" opacity=".3" />
      {art[kind]}
    </svg>
  );
}

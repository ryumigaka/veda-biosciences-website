// Simple pack illustrations, used until real photographs are added.
const Label = ({ x, y, w, title }) => (
  <g>
    <rect x={x} y={y} width={w} height="62" fill="#fff" />
    <rect x={x} y={y} width={w} height="6" fill="#7FA62E" />
    <text x={x + w / 2} y={y + 32} textAnchor="middle" fontSize="7" letterSpacing="1.5" fill="#4F6D1F">YOUR BRAND</text>
    <text x={x + w / 2} y={y + 49} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1b3f2c">{title}</text>
  </g>
);

const Jar = ({ x, w, h, title, body = '#fff', cap = '#1b3f2c' }) => (
  <g>
    <rect x={x + w * 0.14} y={176 - h - 16} width={w * 0.72} height="20" rx="4" fill={cap} />
    <rect x={x} y={176 - h} width={w} height={h} rx="14" fill={body} stroke="#c9d3c0" />
    <Label x={x} y={176 - h * 0.66} w={w} title={title} />
  </g>
);

const Capsule = ({ x, y, r }) => (
  <g transform={`rotate(${r} ${x} ${y})`}>
    <rect x={x - 16} y={y - 6} width="32" height="12" rx="6" fill="#fff" stroke="#c9d3c0" />
    <path d={`M${x} ${y - 6}h10a6 6 0 0 1 0 12h-10z`} fill="#7FA62E" />
  </g>
);

const art = {
  range: <><Jar x={34} w={82} h={124} title="WHEY" body="#24452f" cap="#4F6D1F" /><Jar x={128} w={66} h={96} title="CAPSULES" /><Jar x={204} w={58} h={78} title="GUMMIES" body="#f3d9de" cap="#4F6D1F" /><Capsule x={130} y={184} r={-14} /><Capsule x={176} y={188} r={22} /></>,
  powders: <><Jar x={96} w={104} h={132} title="PROTEIN" body="#24452f" cap="#4F6D1F" /><ellipse cx="232" cy="176" rx="34" ry="10" fill="#d8c49a" /></>,
  beverages: <><path d="M134 24h32v14l14 22v106q0 10-10 10h-40q-10 0-10-10V60l14-22z" fill="#cfe39b" /><rect x="132" y="16" width="36" height="14" rx="3" fill="#1b3f2c" /><Label x={120} y={92} w={60} title="WATER" /></>,
  capsules: <><Jar x={104} w={84} h={112} title="CAPSULES" /><Capsule x={70} y={170} r={-20} /><Capsule x={220} y={164} r={30} /><Capsule x={236} y={182} r={-8} /></>,
  gummies: <><Jar x={104} w={88} h={104} title="GUMMIES" body="#f3d9de" cap="#4F6D1F" />{[[66,168],[84,180],[218,172],[238,180]].map(([x,y]) => <rect key={x} x={x-9} y={y-9} width="18" height="17" rx="7" fill="#b8455c" />)}</>,
  effervescent: <><rect x="122" y="22" width="46" height="18" rx="4" fill="#1b3f2c" /><rect x="120" y="36" width="50" height="140" rx="8" fill="#e9a33a" /><Label x={120} y={78} w={50} title="VIT C" /><ellipse cx="212" cy="174" rx="24" ry="10" fill="#f6c877" /></>,
  softgels: <><Jar x={104} w={84} h={108} title="OMEGA-3" body="#e8d9a8" />{[[68,176,-20],[228,170,25],[250,183,-5]].map(([x,y,r]) => <ellipse key={x} cx={x} cy={y} rx="15" ry="8" fill="#e0a82e" transform={`rotate(${r} ${x} ${y})`} />)}</>,
};

export default function Art({ kind, label }) {
  return (
    <svg viewBox="0 0 296 200" role="img" aria-label={label} className="h-full max-h-96 w-full p-3">
      <ellipse cx="148" cy="180" rx="120" ry="9" fill="#1b3f2c" opacity=".08" />
      {art[kind] ?? art.range}
    </svg>
  );
}

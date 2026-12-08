// Small abstract line illustrations. Decorative only.
const B = 'rgb(var(--burgundy))'
const R = 'rgb(var(--rose))'
const G = 'rgb(var(--gold))'
const C = 'rgb(var(--cream))'

const art = {
  community: (
    <>
      <circle cx="120" cy="80" r="52" fill={R} opacity=".35" />
      {[[120, 42], [158, 70], [144, 114], [96, 114], [82, 70]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <line x1="120" y1="80" x2={x} y2={y} stroke={G} strokeWidth="1.5" />
          <circle cx={x} cy={y} r="11" fill={B} />
        </g>
      ))}
      <circle cx="120" cy="80" r="17" fill={C} stroke={B} strokeWidth="2" />
    </>
  ),
  flood: (
    <>
      <circle cx="172" cy="46" r="20" fill={G} />
      <path d="M82 92V66l34-26 34 26v26z" fill={C} stroke={B} strokeWidth="2" />
      <path d="M94 92v20M138 92v20" stroke={B} strokeWidth="3" />
      {[106, 122, 138].map((y, i) => (
        <path key={y} d={`M24 ${y}q24-14 48 0t48 0t48 0t48 0`} fill="none" stroke={i === 1 ? B : R} strokeWidth="2.5" />
      ))}
    </>
  ),
  medha: (
    <>
      <rect x="78" y="22" width="62" height="118" rx="14" fill={C} stroke={B} strokeWidth="2" />
      <circle cx="109" cy="66" r="20" fill="none" stroke={R} strokeWidth="2.5" />
      <path d="M109 54v12l9 6" fill="none" stroke={B} strokeWidth="2.5" />
      <rect x="92" y="104" width="34" height="8" rx="4" fill={G} />
      <g transform="rotate(-35 170 96)">
        <rect x="146" y="84" width="48" height="24" rx="12" fill={R} />
        <path d="M170 84h12a12 12 0 0 1 0 24h-12z" fill={B} />
      </g>
    </>
  ),
  field: (
    <>
      <circle cx="108" cy="72" r="40" fill={C} stroke={B} strokeWidth="4" />
      <path d="M138 102l34 32" stroke={B} strokeWidth="9" strokeLinecap="round" />
      {[8, 16, 24].map((r) => (
        <path key={r} d={`M${108 - r} ${80}v-8a${r} ${r} 0 0 1 ${r * 2} 0v8`} fill="none" stroke={R} strokeWidth="2.5" />
      ))}
      <circle cx="180" cy="40" r="7" fill={G} />
    </>
  ),
  people: (
    <>
      <circle cx="92" cy="62" r="20" fill={B} />
      <circle cx="148" cy="62" r="20" fill={R} />
      <path d="M58 132a34 38 0 0 1 68 0zM114 132a34 38 0 0 1 68 0z" fill="none" stroke={B} strokeWidth="2" />
      <path d="M96 30q24-20 48 0" fill="none" stroke={G} strokeWidth="2" />
    </>
  ),
  ideas: (
    <>
      <circle cx="100" cy="80" r="44" fill={R} opacity=".55" />
      <circle cx="140" cy="80" r="44" fill="none" stroke={B} strokeWidth="2" />
      <path d="M120 52l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill={G} />
    </>
  ),
  learning: (
    <>
      <path d="M48 134h36v-24h36V86h36V62h36" fill="none" stroke={B} strokeWidth="2.5" />
      <circle cx="192" cy="40" r="12" fill={G} />
      <circle cx="66" cy="116" r="9" fill={R} />
      <circle cx="102" cy="92" r="9" fill={R} />
      <circle cx="138" cy="68" r="9" fill={B} />
    </>
  ),
}

export default function Art({ name, className = '' }) {
  return (
    <svg viewBox="0 0 240 160" className={className} aria-hidden="true" focusable="false">
      {art[name]}
    </svg>
  )
}

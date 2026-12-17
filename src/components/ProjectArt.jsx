// Small decorative chart drawings used as project card banners.
const ProjectArt = ({ type }) => {
  const common = 'w-40 h-20 text-white/90'
  if (type === 'line') {
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden="true">
        <polyline points="6,48 26,36 44,40 62,22 80,28 98,12 114,16" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="62" cy="22" r="4" fill="currentColor" />
        <circle cx="98" cy="12" r="4" fill="currentColor" />
      </svg>
    )
  }
  if (type === 'donut') {
    return (
      <svg viewBox="0 0 120 60" className={common} aria-hidden="true">
        <circle cx="34" cy="30" r="20" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="10" />
        <circle cx="34" cy="30" r="20" fill="none" stroke="currentColor" strokeWidth="10" strokeDasharray="80 126" transform="rotate(-90 34 30)" />
        <rect x="66" y="12" width="44" height="8" rx="3" fill="currentColor" />
        <rect x="66" y="26" width="32" height="8" rx="3" fill="currentColor" fillOpacity="0.7" />
        <rect x="66" y="40" width="40" height="8" rx="3" fill="currentColor" fillOpacity="0.5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 120 60" className={common} aria-hidden="true" fill="currentColor">
      {[[10, 35, 20], [28, 22, 33], [46, 28, 27], [64, 12, 43], [82, 18, 37], [100, 6, 49]].map(([x, y, h]) => (
        <rect key={x} x={x} y={y} width="12" height={h} rx="2" />
      ))}
    </svg>
  )
}

export default ProjectArt

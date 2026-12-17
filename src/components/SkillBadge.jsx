import { getSkillIcon } from '../data/skillIcons'

// A pill showing a skill's icon in its brand colour next to its name.
// size: 'sm' for project tags, 'md' for tech-stack rows.
const SkillBadge = ({ name, size = 'md' }) => {
  const { icon: Icon, color } = getSkillIcon(name)
  const sm = size === 'sm'
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border bg-white/5 text-gray-200 font-medium transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/10 ${
        sm ? 'px-2.5 py-1 text-xs' : 'px-4 py-2 text-sm'
      }`}
      style={{ borderColor: `${color}55` }}
    >
      <Icon style={{ color }} className={sm ? 'text-sm' : 'text-lg'} aria-hidden="true" />
      {name}
    </span>
  )
}

export default SkillBadge

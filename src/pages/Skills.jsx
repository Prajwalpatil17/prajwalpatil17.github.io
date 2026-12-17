import { useState } from 'react'
import { FaDatabase, FaChartBar, FaFileExcel, FaPython, FaTools, FaBrain } from 'react-icons/fa'
import { skillGroups, coreSkills } from '../data/profile'
import { getSkillIcon } from '../data/skillIcons'
import Reveal from '../components/Reveal'

const groupIcons = {
  db: FaDatabase,
  bi: FaChartBar,
  excel: FaFileExcel,
  python: FaPython,
  tools: FaTools,
  brain: FaBrain,
}

// Big icon tile: brand-coloured icon, name, and what the skill is used for. Glows in the brand colour on hover.
const SkillTile = ({ name, use }) => {
  const { icon: Icon, color } = getSkillIcon(name)
  const [hover, setHover] = useState(false)
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="glass p-4 sm:p-5 h-full flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2"
      style={{
        borderColor: hover ? `${color}99` : undefined,
        boxShadow: hover ? `0 18px 40px -12px ${color}66` : undefined,
      }}
    >
      <div
        className="w-14 h-14 sm:w-16 sm:h-16 mb-3 sm:mb-4 rounded-2xl flex items-center justify-center transition-transform duration-300"
        style={{ backgroundColor: `${color}1f`, border: `1px solid ${color}40`, transform: hover ? 'scale(1.1) rotate(-4deg)' : 'none' }}
      >
        <Icon className="text-3xl sm:text-4xl" style={{ color }} aria-hidden="true" />
      </div>
      <h3 className="font-semibold text-gray-100 mb-1 text-sm sm:text-base">{name}</h3>
      <p className="text-xs text-gray-400 leading-snug">{use}</p>
    </div>
  )
}

const Skills = () => (
  <div className="section-padding pt-28 sm:pt-32">
    <div className="container-custom">
      <h1 className="page-title animate-fade-in-up">Skills &amp; Technologies</h1>
      <p className="page-subtitle">The tools I use to query, clean, analyse and visualise data.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5 mb-14 sm:mb-20">
        {coreSkills.map((s, i) => (
          <Reveal key={s.name} delay={(i % 5) * 80}>
            <SkillTile {...s} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">
          Techniques I <span className="gradient-text">Apply</span>
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-8">
        {skillGroups.map((g, i) => {
          const GroupIcon = groupIcons[g.icon]
          return (
            <Reveal key={g.title} delay={(i % 3) * 100} className="glass p-5 sm:p-6 card-hover">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-lg bg-primary-500/20 border border-primary-500/30 flex items-center justify-center">
                  <GroupIcon className="text-primary-400 text-xl" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold">{g.title}</h3>
              </div>
              <ul className="space-y-2">
                {g.items.map((item) => {
                  const { icon: Icon, color } = getSkillIcon(item)
                  return (
                    <li key={item} className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-gray-200">
                      <Icon className="text-lg shrink-0" style={{ color }} aria-hidden="true" />
                      {item}
                    </li>
                  )
                })}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </div>
  </div>
)

export default Skills

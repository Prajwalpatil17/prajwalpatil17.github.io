import { FaGithub, FaCheckCircle } from 'react-icons/fa'
import ProjectArt from './ProjectArt'
import SkillBadge from './SkillBadge'

const banners = {
  bars: 'from-primary-500 to-indigo-600',
  line: 'from-emerald-500 to-primary-600',
  donut: 'from-amber-500 to-pink-600',
}

const ProjectCard = ({ project, compact = false }) => (
  <article className="glass card-hover rounded-xl overflow-hidden group flex flex-col h-full">
    <div className={`relative h-36 sm:h-44 flex items-center justify-center bg-gradient-to-br ${banners[project.art] || banners.bars}`}>
      <div className="transition-transform duration-500 group-hover:scale-110">
        <ProjectArt type={project.art} />
      </div>
    </div>
    <div className="p-5 sm:p-6 flex flex-col flex-grow">
      <h3 className="text-lg sm:text-xl font-bold mb-3 text-gray-100 group-hover:text-primary-400 transition-colors">{project.title}</h3>
      {compact ? (
        <p className="text-gray-400 mb-4 leading-relaxed flex-grow">{project.summary}</p>
      ) : (
        <ul className="space-y-2.5 mb-5 flex-grow">
          {project.points.map((pt) => (
            <li key={pt} className="flex gap-2.5 text-sm text-gray-300 leading-relaxed">
              <FaCheckCircle className="text-primary-400 shrink-0 mt-1" aria-hidden="true" /> {pt}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2 mb-5">
        {project.tags.map((t) => (
          <SkillBadge key={t} name={t} size="sm" />
        ))}
      </div>
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-primary-400 hover:text-primary-300 font-semibold"
      >
        <FaGithub /> View on GitHub <span className="transition-transform group-hover:translate-x-1">→</span>
      </a>
    </div>
  </article>
)

export default ProjectCard

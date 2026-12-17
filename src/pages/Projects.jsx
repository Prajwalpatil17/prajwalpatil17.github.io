import { FaGithub } from 'react-icons/fa'
import { projects, projectsIntro, profile } from '../data/profile'
import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/Reveal'

const Projects = () => (
  <div className="section-padding pt-28 sm:pt-32">
    <div className="container-custom">
      <h1 className="page-title animate-fade-in-up">My Projects</h1>
      <p className="page-subtitle">{projectsIntro}</p>

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal className="text-center mt-14">
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center gap-2">
          <FaGithub /> See all repositories on GitHub
        </a>
      </Reveal>
    </div>
  </div>
)

export default Projects

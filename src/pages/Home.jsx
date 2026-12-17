import { Link } from 'react-router-dom'
import { FaEnvelope, FaDownload, FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa'
import { profile, projects, techStack } from '../data/profile'
import Typewriter from '../components/Typewriter'
import Reveal from '../components/Reveal'
import ProjectCard from '../components/ProjectCard'
import SkillBadge from '../components/SkillBadge'

const Home = () => (
  <>
    {/* Hero */}
    <section className="relative min-h-[100svh] flex items-center justify-center section-padding pt-24 sm:pt-28 overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-72 sm:h-72 bg-primary-500/20 rounded-full blur-3xl animate-blob" />
        <div className="absolute bottom-1/4 right-1/4 w-56 h-56 sm:w-80 sm:h-80 bg-indigo-500/20 rounded-full blur-3xl animate-blob [animation-delay:4s]" />
        <div className="absolute top-1/2 right-1/3 w-40 h-40 sm:w-64 sm:h-64 bg-emerald-500/10 rounded-full blur-3xl animate-blob [animation-delay:8s]" />
      </div>

      <div className="container-custom text-center animate-fade-in-up">
        <div className="max-w-3xl mx-auto">
          <div className="w-20 h-20 sm:w-28 sm:h-28 mx-auto mb-5 sm:mb-6 rounded-full p-1 bg-gradient-to-br from-primary-400 to-primary-700 shadow-2xl shadow-primary-500/30">
            <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center text-2xl sm:text-3xl font-extrabold">
              <span className="gradient-text">{profile.initials}</span>
            </div>
          </div>

          <span className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 mb-5 sm:mb-6 rounded-full glass text-xs sm:text-sm text-gray-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            Open to opportunities
          </span>

          <h1 className="text-[2.5rem] leading-tight min-[400px]:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-600 bg-clip-text text-transparent">
            {profile.name}
          </h1>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-300 mb-5 sm:mb-6 h-8 sm:h-10">
            <Typewriter words={profile.roles} />
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-8 max-w-2xl mx-auto">{profile.tagline}</p>

          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 justify-center items-stretch sm:items-center max-w-xs sm:max-w-none mx-auto">
            <Link to="/projects" className="btn-primary inline-flex items-center justify-center gap-2">
              View Projects <FaArrowRight />
            </Link>
            {profile.resume && (
              <a href={profile.resume} download={profile.resumeFileName} className="btn-secondary inline-flex items-center justify-center gap-2">
                <FaDownload /> Download Resume
              </a>
            )}
            <Link to="/contact" className="btn-secondary inline-flex items-center justify-center gap-2">
              <FaEnvelope /> Contact Me
            </Link>
          </div>

          <div className="flex justify-center gap-5 mt-8">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-primary-400 hover:-translate-y-1 transition-all"><FaGithub className="text-2xl" /></a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-primary-400 hover:-translate-y-1 transition-all"><FaLinkedin className="text-2xl" /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email" className="text-gray-400 hover:text-primary-400 hover:-translate-y-1 transition-all"><FaEnvelope className="text-2xl" /></a>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 animate-bounce hidden [@media(min-height:640px)]:block" aria-hidden="true">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full mx-auto flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-gray-400 rounded-full" />
          </div>
        </div>
      </div>
    </section>


    {/* Tech stack strip */}
    <section className="px-4 sm:px-6 lg:px-8">
      <Reveal className="container-custom text-center">
        <p className="text-sm uppercase tracking-widest text-gray-500 mb-4">Tech Stack</p>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {techStack.map((t) => (
            <SkillBadge key={t} name={t} />
          ))}
        </div>
      </Reveal>
    </section>

    {/* Featured projects */}
    <section className="section-padding">
      <div className="container-custom">
        <Reveal>
          <h2 className="page-title mb-12">Featured Projects</h2>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {projects.filter((p) => p.featured).map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <ProjectCard project={p} compact />
            </Reveal>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link to="/projects" className="text-primary-400 hover:text-primary-300 font-semibold inline-flex items-center gap-2">
            Project details <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="section-padding !pt-0">
      <Reveal className="container-custom">
        <div className="glass p-5 sm:p-6 sm:p-10 lg:p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6 sm:mb-8">Let's turn your data into decisions</h2>
          <Link to="/contact" className="btn-primary inline-flex items-center gap-2">
            <FaEnvelope /> Get In Touch
          </Link>
        </div>
      </Reveal>
    </section>
  </>
)

export default Home

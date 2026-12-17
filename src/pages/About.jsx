import { Link } from 'react-router-dom'
import { FaBriefcase, FaMapMarkerAlt, FaArrowRight, FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa'
import { about, openRoles, process, profile, connectText } from '../data/profile'
import Reveal from '../components/Reveal'

const About = () => (
  <div className="section-padding pt-28 sm:pt-32">
    <div className="container-custom">
      <div className="max-w-5xl mx-auto">
        <h1 className="page-title animate-fade-in-up">About Me</h1>
        <p className="page-subtitle flex items-center justify-center gap-2">
          <FaMapMarkerAlt className="text-primary-400" /> {profile.location}
        </p>

        <div className="grid md:grid-cols-5 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          <Reveal className="glass p-5 sm:p-8 md:col-span-3 lg:col-span-2">
            {about.map((para) => (
              <p key={para.slice(0, 20)} className="text-lg text-gray-300 leading-relaxed mb-6 last:mb-0">{para}</p>
            ))}
          </Reveal>

          <div className="space-y-6 lg:space-y-8 md:col-span-2 lg:col-span-1">
            <Reveal delay={100} className="glass p-5 sm:p-6 border-primary-500/30">
              <div className="flex items-center gap-3 mb-4">
                <FaBriefcase className="text-primary-400 text-xl" />
                <h2 className="text-xl font-semibold">Open to Opportunities</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {openRoles.map((r) => <span key={r} className="chip">{r}</span>)}
              </div>
            </Reveal>


            <Reveal delay={200} className="glass p-5 sm:p-6">
              <h2 className="text-xl font-semibold mb-3">Connect With Me</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-5">{connectText}</p>
              <div className="flex flex-wrap gap-3">
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-4 !py-2 text-sm inline-flex items-center gap-2"><FaGithub /> GitHub</a>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-4 !py-2 text-sm inline-flex items-center gap-2"><FaLinkedin className="text-[#0A66C2]" /> LinkedIn</a>
                <a href={`mailto:${profile.email}`} className="btn-secondary !px-4 !py-2 text-sm inline-flex items-center gap-2"><FaEnvelope className="text-primary-400" /> Email</a>
                {profile.resume && (
                  <a href={profile.resume} download={profile.resumeFileName} className="btn-primary !px-4 !py-2 text-sm inline-flex items-center gap-2"><FaDownload /> Resume</a>
                )}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-10">How I <span className="gradient-text">Work</span></h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {process.map((step, i) => (
            <Reveal key={step.title} delay={i * 100} className="glass p-5 sm:p-6 card-hover relative">
              <span className="text-5xl font-extrabold text-primary-500/20 absolute top-3 right-4">0{i + 1}</span>
              <h3 className="text-lg font-semibold text-primary-300 mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm">{step.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center mt-14">
          <Link to="/projects" className="btn-primary inline-flex items-center gap-2">
            See My Work <FaArrowRight />
          </Link>
        </Reveal>
      </div>
    </div>
  </div>
)

export default About

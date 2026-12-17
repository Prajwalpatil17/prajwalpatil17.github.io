import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { profile } from '../data/profile'

const Footer = () => (
  <footer className="glass-dark !rounded-none border-x-0 border-b-0 mt-12">
    <div className="container-custom px-4 sm:px-6 lg:px-8 py-10 sm:py-12 grid gap-8 sm:gap-10 sm:grid-cols-2 md:grid-cols-3">
      <div>
        <h3 className="text-2xl font-bold gradient-text mb-3">{profile.name}</h3>
        <p className="text-gray-400">{profile.title} · Bengaluru</p>
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-4 text-gray-200">Quick Links</h4>
        <ul className="space-y-2">
          {[
            { path: '/about', label: 'About' },
            { path: '/skills', label: 'Skills' },
            { path: '/projects', label: 'Projects' },
            { path: '/contact', label: 'Contact' },
          ].map((l) => (
            <li key={l.path}>
              <Link to={l.path} className="text-gray-400 hover:text-primary-400 transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-semibold mb-4 text-gray-200">Connect</h4>
        <p className="text-gray-400 flex items-center gap-2 mb-4">
          <FaMapMarkerAlt className="text-primary-400" /> {profile.location}
        </p>
        <div className="flex gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-primary-400 transition-colors"><FaGithub className="text-2xl" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-primary-400 transition-colors"><FaLinkedin className="text-2xl" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-gray-400 hover:text-primary-400 transition-colors"><FaEnvelope className="text-2xl" /></a>
        </div>
      </div>
    </div>
    <div className="border-t border-gray-700/50 py-6 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} {profile.name}.
    </div>
  </footer>
)

export default Footer

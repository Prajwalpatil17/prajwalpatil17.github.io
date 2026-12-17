import { NavLink, Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { FaBars, FaTimes, FaBriefcase } from 'react-icons/fa'
import { profile } from '../data/profile'
import { useHire } from '../context/HireContext'

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/skills', label: 'Skills' },
  { path: '/projects', label: 'Projects' },
  { path: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `relative text-sm lg:text-[0.95rem] font-medium transition-colors duration-200 after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:bg-primary-400 after:transition-all after:duration-300 ${
    isActive ? 'text-primary-400 after:w-full' : 'text-gray-300 hover:text-primary-400 after:w-0 hover:after:w-full'
  }`

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openHire } = useHire()
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close the mobile menu on navigation, on Esc, and when the screen grows to desktop width
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const mq = window.matchMedia('(min-width: 768px)')
    const onMq = (e) => e.matches && setOpen(false)
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onMq)
    return () => {
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onMq)
    }
  }, [open])

  const hire = () => {
    setOpen(false)
    openHire()
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || open ? 'glass-dark !rounded-none shadow-lg' : 'bg-transparent'}`}>
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="text-2xl font-extrabold gradient-text" aria-label={`${profile.name} - home`}>
            {profile.initials}
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((l) => (
              <NavLink key={l.path} to={l.path} end={l.path === '/'} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <button onClick={openHire} className="btn-primary !px-4 !py-2 text-sm">
              Hire Me
            </button>
          </div>

          <button
            className="md:hidden w-11 h-11 -mr-2 flex items-center justify-center text-gray-300 hover:text-primary-400 transition-colors"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>

        {open && (
          <div className="md:hidden border-t border-gray-700/50 animate-fade-in max-h-[calc(100dvh-4rem)] overflow-y-auto">
            <div className="flex flex-col p-4 sm:px-6">
              {navLinks.map((l) => (
                <NavLink
                  key={l.path}
                  to={l.path}
                  end={l.path === '/'}
                  className={({ isActive }) =>
                    `py-3 text-base font-medium border-b border-white/5 transition-colors ${isActive ? 'text-primary-400' : 'text-gray-300 hover:text-primary-400'}`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <button onClick={hire} className="btn-primary mt-4 w-full inline-flex items-center justify-center gap-2">
                <FaBriefcase /> Hire Me
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar

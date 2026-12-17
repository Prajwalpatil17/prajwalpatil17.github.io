import { useEffect, useRef } from 'react'
import { FaTimes, FaBriefcase, FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa'
import { profile, openRoles } from '../data/profile'
import ContactInfo from './ContactInfo'
import ContactForm from './ContactForm'

// "Hire Me" pop-up: role chips, contact details, resume, and a pre-filled email form.
// Closes on Esc, the X button, or a click on the dark backdrop.
const HireModal = ({ open, onClose }) => {
  const nameRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    // On desktop (form beside the details) jump straight into the Name field.
    // On phones/tablets keep the details in view and don't pop the keyboard up uninvited.
    const t = setTimeout(() => {
      if (window.matchMedia('(min-width: 1024px)').matches) nameRef.current?.focus({ preventScroll: true })
      else dialogRef.current?.focus({ preventScroll: true })
    }, 50)

    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      // keep Tab focus inside the dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const els = dialogRef.current.querySelectorAll('a[href], button, input, textarea')
        const first = els[0]
        const last = els[els.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      previouslyFocused?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center sm:p-6 bg-black/70 backdrop-blur-sm animate-fade-in"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="hire-title"
        tabIndex={-1}
        className="relative w-full sm:max-w-3xl lg:max-w-5xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-2xl outline-none border border-white/15 bg-gray-900/95 shadow-2xl animate-modal-in"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-8 pt-5 sm:pt-7 pb-4 bg-gray-900/95 backdrop-blur border-b border-white/10">
          <div>
            <h2 id="hire-title" className="text-xl sm:text-2xl md:text-3xl font-bold">
              Let's <span className="gradient-text">Work Together</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mt-1">
              Thanks for your interest! Add the role details and hit send.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
          >
            <FaTimes />
          </button>
        </div>

        <div className="grid lg:grid-cols-5 gap-6 lg:gap-8 p-5 sm:p-8">
          {/* Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="glass p-4">
              <div className="flex items-center gap-2 mb-3">
                <FaBriefcase className="text-primary-400" aria-hidden="true" />
                <h3 className="font-semibold">Open to Opportunities</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {openRoles.map((r) => <span key={r} className="chip">{r}</span>)}
              </div>
            </div>

            <ContactInfo compact />

            <div className="flex flex-wrap gap-2 pt-1">
              {profile.resume && (
                <a href={profile.resume} download={profile.resumeFileName} className="btn-primary !px-4 !py-2 text-sm inline-flex items-center gap-2">
                  <FaDownload /> Resume
                </a>
              )}
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-4 !py-2 text-sm inline-flex items-center gap-2">
                <FaLinkedin className="text-[#0A66C2]" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn-secondary !px-4 !py-2 text-sm inline-flex items-center gap-2">
                <FaGithub /> GitHub
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm hiring ref={nameRef} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default HireModal

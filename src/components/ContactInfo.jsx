import { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaCalendarCheck, FaCopy, FaCheck } from 'react-icons/fa'
import { profile } from '../data/profile'

const items = [
  { icon: FaEnvelope, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { icon: FaMapMarkerAlt, label: 'Location', value: profile.location },
  { icon: FaCalendarCheck, label: 'Availability', value: profile.availability },
]

// Email (with copy), location and availability. `compact` is the tighter version used in the Hire Me pop-up.
const ContactInfo = ({ compact = false, Wrapper = 'div' }) => {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return items.map(({ icon: Icon, label, value, href, copy }, i) => (
    <Wrapper
      key={label}
      {...(Wrapper === 'div' ? {} : { delay: i * 100 })}
      className={`glass flex items-center gap-3 sm:gap-4 ${compact ? 'p-4' : 'p-4 sm:p-6 card-hover'}`}
    >
      <div className={`shrink-0 rounded-lg bg-primary-500/20 border border-primary-500/30 flex items-center justify-center ${compact ? 'w-10 h-10' : 'w-11 h-11 sm:w-12 sm:h-12'}`}>
        <Icon className="text-primary-400 text-lg sm:text-xl" aria-hidden="true" />
      </div>
      <div className="flex-grow min-w-0">
        <h3 className="font-semibold text-gray-200 text-sm sm:text-base">{label}</h3>
        {href ? (
          <a href={href} className={`text-gray-400 hover:text-primary-400 [overflow-wrap:anywhere] ${compact ? 'text-sm' : 'text-sm sm:text-base'}`}>{value}</a>
        ) : (
          <p className={`text-gray-400 ${compact ? 'text-sm' : 'text-sm sm:text-base'}`}>{value}</p>
        )}
      </div>
      {copy && (
        <button
          type="button"
          onClick={copyEmail}
          className="btn-secondary !px-3 !py-2.5 text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0"
          aria-label="Copy email address"
        >
          {copied ? <><FaCheck className="text-emerald-400" /> <span className="hidden min-[400px]:inline">Copied</span></> : <><FaCopy /> <span className="hidden min-[400px]:inline">Copy</span></>}
        </button>
      )}
    </Wrapper>
  ))
}

export default ContactInfo

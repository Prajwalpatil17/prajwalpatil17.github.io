import { forwardRef, useState } from 'react'
import { FaPaperPlane } from 'react-icons/fa'
import { profile } from '../data/profile'

const HIRE_TEMPLATE = {
  subject: 'Job Opportunity - Data Analyst Role',
  message:
    'Hi Prajwal,\n\nWe have an opening that matches your profile.\nRole: \nCompany: \nLocation / Mode: \n\nWould you be available for a quick call?',
}

// Email form. GitHub Pages has no backend, so submitting opens the visitor's
// mail app with everything filled in. `hiring` pre-fills a job-opportunity template.
const ContactForm = forwardRef(({ hiring = false, className = '' }, nameRef) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: hiring ? HIRE_TEMPLATE.subject : '',
    message: hiring ? HIRE_TEMPLATE.message : '',
  })
  const [error, setError] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please fill in your name, email and message.')
      return
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    const subject = form.subject || `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={submit} noValidate className={`space-y-4 sm:space-y-5 ${className}`}>
      <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
        <label className="block text-sm text-gray-300">
          Your Name
          <input ref={nameRef} className="input" name="name" value={form.name} onChange={update} placeholder="John Doe" autoComplete="name" />
        </label>
        <label className="block text-sm text-gray-300">
          Your Email
          <input className="input" type="email" name="email" value={form.email} onChange={update} placeholder="john@company.com" autoComplete="email" />
        </label>
      </div>
      <label className="block text-sm text-gray-300">
        Subject
        <input className="input" name="subject" value={form.subject} onChange={update} placeholder="Job opportunity / Collaboration" />
      </label>
      <label className="block text-sm text-gray-300">
        Message
        <textarea className="input resize-y" rows={hiring ? 7 : 5} name="message" value={form.message} onChange={update} placeholder="Hi Prajwal, ..." />
      </label>
      {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
      <button type="submit" className="btn-primary w-full inline-flex items-center justify-center gap-2">
        <FaPaperPlane /> Send Email
      </button>
      <p className="text-xs text-gray-500 text-center">This opens your email app with the message ready to send.</p>
    </form>
  )
})

ContactForm.displayName = 'ContactForm'
export default ContactForm

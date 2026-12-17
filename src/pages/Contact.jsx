import { contactIntro } from '../data/profile'
import Reveal from '../components/Reveal'
import ContactInfo from '../components/ContactInfo'
import ContactForm from '../components/ContactForm'

const Contact = () => (
  <div className="section-padding pt-28 sm:pt-32">
    <div className="container-custom">
      <h1 className="page-title animate-fade-in-up">Get In Touch</h1>
      <p className="page-subtitle">{contactIntro}</p>

      <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto">
        <div className="space-y-4 sm:space-y-6">
          <ContactInfo Wrapper={Reveal} />
        </div>

        <Reveal delay={150} className="glass p-5 sm:p-8">
          <h2 className="text-xl sm:text-2xl font-semibold mb-5">Send Me an Email</h2>
          <ContactForm />
        </Reveal>
      </div>
    </div>
  </div>
)

export default Contact

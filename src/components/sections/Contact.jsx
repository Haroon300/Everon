import Reveal from '../effects/Reveal.jsx'
import Section from '../layout/Section.jsx'
import AnimatedShinyText from '../ui/AnimatedShinyText.jsx'
import { services } from '../../data/services.js'
import { site } from '../../data/site.js'

const field = 'w-full rounded-lg border border-electric/30 bg-void p-3 outline-none focus:border-electric'

export default function Contact() {
  // Opens the visitor's email app with the message filled in. No server needed.
  const send = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = `${data.get('service')} enquiry from ${data.get('name')}`
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(data.get('message'))}`
  }

  return (
    <Section id="contact" eyebrow="Contact" title={<>Got something <AnimatedShinyText>in mind?</AnimatedShinyText></>}>
      <Reveal effect="zoom">
      <form onSubmit={send} className="panel mx-auto grid max-w-2xl gap-4 p-7">
        <label>Your name<input name="name" required className={field} /></label>
        <label>Service
          <select name="service" className={field}>
            {services.map((s) => <option key={s.title}>{s.title}</option>)}
          </select>
        </label>
        <label>Your idea<textarea name="message" rows="5" required className={field} /></label>
        <button className="btn-primary">Write email</button>
        <p className="text-center text-sm text-slate-400">
          Or write to <a className="block break-all text-ice underline" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </form>
      </Reveal>
    </Section>
  )
}

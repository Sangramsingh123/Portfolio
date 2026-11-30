import { useState } from 'react'
import { profile } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // No backend needed: opens the visitor's mail app with the message pre-filled.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const cards = [
    { icon: 'mail', label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: 'phone', label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}` },
    { icon: 'pin', label: 'Location', value: profile.location },
  ]

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle eyebrow="Let's work together" title="Get In" highlight="Touch" />
        <div className="contact-grid">
          <Reveal variant="left" className="contact-info">
            <h3>Have a project in mind?</h3>
            <p>
              I&apos;m open to full-time roles, freelance work and collaborations — especially anything involving
              scalable web apps or AI-powered products. Drop me a message!
            </p>
            {cards.map((c) => {
              const inner = (
                <>
                  <span className="ci-icon"><Icon name={c.icon} size={20} /></span>
                  <span><small>{c.label}</small>{c.value}</span>
                </>
              )
              return c.href
                ? <a key={c.label} href={c.href} className="contact-card glass">{inner}</a>
                : <div key={c.label} className="contact-card glass">{inner}</div>
            })}
            <div className="socials">
              {profile.socials.github && <a href={profile.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Icon name="github" /></a>}
              {profile.socials.linkedin && <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Icon name="linkedin" /></a>}
            </div>
          </Reveal>

          <Reveal variant="right" delay={150} as="form" className="contact-form glass" onSubmit={submit}>
            <div className="field">
              <input id="name" name="name" required value={form.name} onChange={update} placeholder=" " />
              <label htmlFor="name">Your Name</label>
            </div>
            <div className="field">
              <input id="email" name="email" type="email" required value={form.email} onChange={update} placeholder=" " />
              <label htmlFor="email">Your Email</label>
            </div>
            <div className="field">
              <textarea id="message" name="message" rows="5" required value={form.message} onChange={update} placeholder=" " />
              <label htmlFor="message">Your Message</label>
            </div>
            <button type="submit" className="btn btn-primary full">
              Send Message <Icon name="send" size={18} />
            </button>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

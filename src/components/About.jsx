import { useEffect, useState } from 'react'
import { summary, stats, profile } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'
import useInView from '../hooks/useInView.js'

function Counter({ value, suffix }) {
  const [ref, inView] = useInView()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1)
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value])
  return <span ref={ref}>{n}{suffix}</span>
}

const codeLines = [
  [['k', 'const '], ['v', 'developer'], ['', ' = {']],
  [['', '  name: '], ['s', `'${profile.name}'`], ['', ',']],
  [['', '  role: '], ['s', `'${profile.role}'`], ['', ',']],
  [['', '  experience: '], ['n', "'3+ years'"], ['', ',']],
  [['', '  location: '], ['s', "'Chandigarh, IN'"], ['', ',']],
  [['', '  stack: ['], ['s', "'React'"], ['', ', '], ['s', "'Node'"], ['', ', '], ['s', "'MySQL'"], ['', ', '], ['s', "'Redis'"], ['', '],']],
  [['', '  loves: '], ['s', "'AI-powered products'"], ['', ',']],
  [['', '}']],
]

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle eyebrow="Get to know me" title="About" highlight="Me" />
        <div className="about-grid">
          <Reveal variant="left" className="about-card glass">
            <div className="code-header">
              <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
              <span className="file">about-me.js</span>
            </div>
            <pre className="code-block">
              {codeLines.map((line, i) => (
                <div key={i} className="code-line" style={{ '--l': i }}>
                  <span className="ln">{i + 1}</span>
                  {line.map(([cls, txt], j) => <span key={j} className={cls}>{txt}</span>)}
                </div>
              ))}
            </pre>
          </Reveal>

          <Reveal variant="right" delay={150} className="about-text">
            <h3>Building fast, scalable &amp; <span className="gradient-text">intelligent</span> web apps</h3>
            <p>{summary}</p>
            <p>
              During my 3+ years at <strong>Virtuoso Netsoft Pvt Ltd</strong>, I built end-to-end products — from real-time
              outbound dialer dashboards handling high concurrent call volumes, to multi-tenant AI chatbot SaaS
              platforms powered by OpenAI and local LLMs.
            </p>
            <div className="about-contact">
              <a href={`mailto:${profile.email}`}><Icon name="mail" size={18} /> {profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s/g, '')}`}><Icon name="phone" size={18} /> {profile.phone}</a>
            </div>
          </Reveal>
        </div>

        <div className="stats">
          {stats.map((s, i) => (
            <Reveal key={s.label} variant="zoom" delay={i * 100} className="stat glass">
              <strong className="gradient-text"><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

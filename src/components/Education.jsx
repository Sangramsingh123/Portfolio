import { education } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle eyebrow="My background" title="My" highlight="Education" />
        <div className="edu-grid">
          {education.map((e, i) => (
            <Reveal key={e.degree} variant={i % 2 ? 'right' : 'left'} delay={i * 120} className="edu-card glass lift">
              <div className="edu-icon"><Icon name="grad" size={28} /></div>
              <span className="period"><Icon name="calendar" size={14} /> {e.period}</span>
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
              <span className="score">{e.score}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { experience } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle eyebrow="Where I've worked" title="Work" highlight="Experience" />
        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={job.company + i} variant="left" className="timeline-item">
              <div className="timeline-dot"><Icon name="briefcase" size={18} /></div>
              <div className="timeline-card glass">
                <div className="timeline-head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="company">{job.company} · <span>{job.location}</span></p>
                  </div>
                  <span className="period"><Icon name="calendar" size={14} /> {job.period}</span>
                </div>
                <ul className="check-list">
                  {job.points.map((p, j) => (
                    <Reveal as="li" key={j} variant="fade" delay={200 + j * 120}>
                      <Icon name="check" size={16} className="check" /> <span>{p}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

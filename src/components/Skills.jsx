import { skills } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import Icon from './Icon.jsx'

const marquee = ['React.js', 'Next.js', 'Node.js', 'Express.js', 'JavaScript', 'MySQL', 'Redis', 'Tailwind CSS', 'OpenAI', 'LangChain', 'ChromaDB', 'FAISS', 'Ollama', 'Git', 'Linux', 'Postman']

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionTitle eyebrow="What I work with" title="My" highlight="Skills" />
        <div className="skills-grid">
          {skills.map((group, i) => (
            <Reveal key={group.title} variant="up" delay={i * 120} className="skill-card glass lift">
              <div className="skill-icon"><Icon name={group.icon} size={26} /></div>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i}>{t}<em>✦</em></span>
          ))}
        </div>
      </div>
    </section>
  )
}

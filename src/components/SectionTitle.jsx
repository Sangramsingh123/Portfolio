import Reveal from './Reveal.jsx'

export default function SectionTitle({ eyebrow, title, highlight }) {
  return (
    <Reveal className="section-title">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
      <span className="title-bar" />
    </Reveal>
  )
}

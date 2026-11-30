import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../data/portfolio.js'
import SectionTitle from './SectionTitle.jsx'
import Reveal from './Reveal.jsx'
import SmartImage from './SmartImage.jsx'
import Icon from './Icon.jsx'
import useInView from '../hooks/useInView.js'

function Gallery({ project, onOpen }) {
  const [i, setI] = useState(0)
  const n = project.images.length

  // Auto-advance every 4s; pauses while hovered or scrolled off-screen
  const [paused, setPaused] = useState(false)
  const [ref, visible] = useInView({ threshold: 0.3, once: false })
  const touchX = useRef(0)
  useEffect(() => {
    if (paused || !visible || n < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % n), 4000)
    return () => clearInterval(t)
  }, [paused, visible, n])

  return (
    <div
      ref={ref}
      className="gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40 && n > 1) setI((x) => (x + (dx < 0 ? 1 : -1) + n) % n)
      }}
    >
      <div className="browser-bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <span className="url">{project.title.toLowerCase().replace(/\s+/g, '-')}.app</span>
      </div>
      <div className="gallery-track" style={{ transform: `translateX(-${i * 100}%)` }}>
        {project.images.map((src, k) => (
          <button key={src} className="gallery-slide" onClick={() => onOpen(k)} aria-label={`Open screenshot ${k + 1}`}>
            <SmartImage src={src} alt={`${project.title} screenshot ${k + 1}`} placeholder={`Screenshot ${k + 1}`} />
            <span className="zoom-hint"><Icon name="expand" size={18} /></span>
          </button>
        ))}
      </div>
      {n > 1 && (
        <>
          <button className="g-nav prev" onClick={() => setI((i - 1 + n) % n)} aria-label="Previous"><Icon name="left" /></button>
          <button className="g-nav next" onClick={() => setI((i + 1) % n)} aria-label="Next"><Icon name="right" /></button>
          <div className="g-dots">
            {project.images.map((_, k) => (
              <button key={k} className={k === i ? 'active' : ''} onClick={() => setI(k)} aria-label={`Go to ${k + 1}`} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

function Lightbox({ project, start, onClose }) {
  const [i, setI] = useState(start)
  const n = project.images.length
  const prev = useCallback(() => setI((x) => (x - 1 + n) % n), [n])
  const next = useCallback(() => setI((x) => (x + 1) % n), [n])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose, prev, next])

  return (
    <div className="lightbox" onClick={onClose}>
      <button className="lb-close" onClick={onClose} aria-label="Close"><Icon name="close" size={26} /></button>
      <div className="lb-content" onClick={(e) => e.stopPropagation()}>
        <SmartImage key={i} src={project.images[i]} alt={`${project.title} screenshot ${i + 1}`} className="lb-img" placeholder={`Screenshot ${i + 1}`} />
        <p className="lb-caption">{project.title} — {i + 1} / {n}</p>
      </div>
      {n > 1 && (
        <>
          <button className="lb-nav prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Previous"><Icon name="left" size={28} /></button>
          <button className="lb-nav next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Next"><Icon name="right" size={28} /></button>
        </>
      )}
    </div>
  )
}

export default function Projects() {
  const [lightbox, setLightbox] = useState(null) // { project, index }

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle eyebrow="Things I've built" title="Featured" highlight="Projects" />

        <div className="projects">
          {projects.map((p, idx) => (
            <article key={p.id} className={`project ${idx % 2 ? 'reverse' : ''}`} style={{ '--accent': p.accent }}>
              <Reveal variant={idx % 2 ? 'right' : 'left'} className="project-media">
                <Gallery project={p} onOpen={(k) => setLightbox({ project: p, index: k })} />
              </Reveal>

              <Reveal variant={idx % 2 ? 'left' : 'right'} delay={150} className="project-info">
                <span className="project-num">0{idx + 1}</span>
                <h3>{p.title}</h3>
                <p className="project-sub">{p.subtitle}</p>
                <p className="project-desc glass">{p.description}</p>

                <ul className="feature-list">
                  {p.features.map((f) => (
                    <li key={f}><Icon name="check" size={14} /> {f}</li>
                  ))}
                </ul>

                <div className="tech-tags">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>

                {(p.live || p.github) && (
                  <div className="project-links">
                    {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary sm"><Icon name="external" size={16} /> Live Demo</a>}
                    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost sm"><Icon name="github" size={16} /> Code</a>}
                  </div>
                )}
              </Reveal>
            </article>
          ))}
        </div>
      </div>

      {lightbox && (
        <Lightbox project={lightbox.project} start={lightbox.index} onClose={() => setLightbox(null)} />
      )}
    </section>
  )
}

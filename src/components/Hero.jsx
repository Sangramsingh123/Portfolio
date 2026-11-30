import { profile } from '../data/portfolio.js'
import useTyping from '../hooks/useTyping.js'
import SmartImage from './SmartImage.jsx'
import Icon from './Icon.jsx'

const floating = ['React', 'Node.js', 'OpenAI', 'Redis', 'MySQL', 'LangChain']

export default function Hero() {
  const typed = useTyping(profile.roles)

  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <p className="hero-hello anim-fade-up" style={{ '--d': '0.1s' }}>
            <span className="wave">👋</span> Hello, I&apos;m
          </p>
          <h1 className="hero-name anim-fade-up" style={{ '--d': '0.25s' }}>
            <span className="gradient-text">{profile.name}</span>
          </h1>
          <h2 className="hero-role anim-fade-up" style={{ '--d': '0.4s' }}>
            <span className="typed">{typed}</span>
            <span className="caret">|</span>
          </h2>
          <p className="hero-tagline anim-fade-up" style={{ '--d': '0.55s' }}>
            {profile.tagline}
          </p>

          <div className="hero-cta anim-fade-up" style={{ '--d': '0.7s' }}>
            <a href="#projects" className="btn btn-primary">
              View My Work <Icon name="arrow" size={18} />
            </a>
            <a href={profile.resume} className="btn btn-ghost" download={profile.resumeFileName}>
              <Icon name="download" size={18} /> Download CV
            </a>
          </div>

          <div className="hero-meta anim-fade-up" style={{ '--d': '0.85s' }}>
            <span><Icon name="pin" size={16} /> {profile.location}</span>
            <a href={`mailto:${profile.email}`}><Icon name="mail" size={16} /> {profile.email}</a>
          </div>
        </div>

        <div className="hero-visual anim-zoom" style={{ '--d': '0.3s' }}>
          <div className="photo-ring">
            <div className="photo-frame">
              <SmartImage src={profile.photo} alt={profile.name} className="photo" placeholder="Add profile.jpg" icon="user" />
            </div>
          </div>
          {floating.map((t, i) => (
            <span key={t} className={`float-chip chip-${i + 1}`}>{t}</span>
          ))}
          <div className="exp-badge">
            <strong>3+</strong>
            <span>Years<br />Experience</span>
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-indicator" aria-label="Scroll down">
        <span className="mouse"><span className="wheel" /></span>
      </a>
    </section>
  )
}

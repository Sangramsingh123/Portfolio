import { useEffect, useState } from 'react'
import Icon from './Icon.jsx'

const links = ['home', 'about', 'skills', 'experience', 'projects', 'education', 'contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let ticking = false
    const update = () => {
      ticking = false
      setScrolled(window.scrollY > 30)
      const y = window.scrollY + window.innerHeight * 0.35
      for (const id of [...links].reverse()) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) {
          setActive(id)
          break
        }
      }
    }
    // Throttle to one check per animation frame
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(update)
      }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
  }, [open])

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <nav className="container nav-inner">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>
          <span className="logo-mark">S</span>
          <span>angram<span className="accent">.</span></span>
        </a>

        <ul className={`nav-links ${open ? 'open' : ''}`}>
          {links.map((id, i) => (
            <li key={id} style={{ '--i': i }}>
              <a href={`#${id}`} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}>
                {id}
              </a>
            </li>
          ))}
        </ul>

        <button className="menu-btn" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
      </nav>
    </header>
  )
}

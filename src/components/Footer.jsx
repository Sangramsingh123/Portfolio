import { profile } from '../data/portfolio.js'
import Icon from './Icon.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React &amp; ❤️</p>
        <a href="#home" className="to-top" aria-label="Back to top"><Icon name="arrowUp" size={18} /></a>
      </div>
    </footer>
  )
}

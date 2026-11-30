import { useState } from 'react'
import Icon from './Icon.jsx'

/** Image that falls back to a styled placeholder if the file is missing. */
export default function SmartImage({ src, alt, className = '', placeholder = 'Add screenshot', icon = 'image' }) {
  const [failed, setFailed] = useState(!src)

  if (failed) {
    return (
      <div className={`img-placeholder ${className}`} role="img" aria-label={alt}>
        <Icon name={icon} size={34} />
        <span>{placeholder}</span>
        {src && <code>{src}</code>}
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}

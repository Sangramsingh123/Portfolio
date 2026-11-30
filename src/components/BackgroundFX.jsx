import { useEffect, useRef } from 'react'

/** Floating gradient blobs + a soft glow that follows the cursor (desktop only). */
export default function BackgroundFX() {
  const glow = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const move = (e) => {
      if (glow.current) glow.current.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return (
    <div className="bg-fx" aria-hidden="true">
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />
      <div className="grid-overlay" />
      <div className="cursor-glow" ref={glow} />
    </div>
  )
}

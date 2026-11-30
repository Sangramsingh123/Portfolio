import { useEffect, useRef, useState } from 'react'

/**
 * Returns [ref, inView].
 * once=true  → becomes true the first time the element is seen and stays true (reveal animations).
 * once=false → tracks visibility continuously (e.g. pause sliders when off-screen).
 */
export default function useInView({ threshold = 0.12, rootMargin = '0px 0px -40px 0px', once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (once) observer.disconnect()
      } else if (!once) {
        setInView(false)
      }
    }, { threshold, rootMargin })
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold, rootMargin, once])

  return [ref, inView]
}

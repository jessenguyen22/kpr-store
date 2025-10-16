// frontend/components/COMPONENT_NAME.jsx
import { h } from 'preact'
import { useEffect, useRef, useState } from 'preact/hooks'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * COMPONENT_NAME Component
 * Description: Your component description here
 */
export function COMPONENT_NAME({ title, data }) {
  const containerRef = useRef(null)
  const [isActive, setIsActive] = useState(false)

  useEffect(() => {
    if (!containerRef.current) return

    // GSAP Context for cleanup
    const ctx = gsap.context(() => {
      // Your GSAP animations here
      gsap.from(containerRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1,
        },
      })
    }, containerRef)

    return () => ctx.revert() // Cleanup
  }, [])

  return (
    <div ref={containerRef} className="COMPONENT_NAME">
      <h2 className="COMPONENT_NAME__title">{title}</h2>
      <div className="COMPONENT_NAME__content">
        {/* Your JSX here */}
      </div>
    </div>
  )
}

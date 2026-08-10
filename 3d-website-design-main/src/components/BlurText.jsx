import { useRef, useEffect, useState, useMemo } from 'react'
import { motion } from 'motion/react'

export default function BlurText({
  text = '',
  delay = 200,
  className = '',
  animateBy = 'words',
  direction = 'bottom',
}) {
  const containerRef = useRef(null)
  const [inView, setInView] = useState(false)

  const elements = useMemo(() => {
    if (animateBy === 'words') {
      return text.split(' ')
    }
    return text.split('')
  }, [text, animateBy])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const getInitial = () => {
    switch (direction) {
      case 'bottom':
        return { filter: 'blur(10px)', opacity: 0, y: 50 }
      case 'top':
        return { filter: 'blur(10px)', opacity: 0, y: -50 }
      case 'left':
        return { filter: 'blur(10px)', opacity: 0, x: -50 }
      case 'right':
        return { filter: 'blur(10px)', opacity: 0, x: 50 }
      default:
        return { filter: 'blur(10px)', opacity: 0, y: 50 }
    }
  }

  return (
    <p ref={containerRef} className={`flex flex-wrap ${className}`}>
      {elements.map((el, i) => (
        <motion.span
          key={i}
          initial={getInitial()}
          animate={
            inView
              ? [
                  { filter: 'blur(5px)', opacity: 0.5, y: direction === 'bottom' ? -5 : direction === 'top' ? 5 : 0, x: direction === 'left' ? 5 : direction === 'right' ? -5 : 0 },
                  { filter: 'blur(0px)', opacity: 1, y: 0, x: 0 },
                ]
              : getInitial()
          }
          transition={{
            duration: 0.35,
            delay: (i * delay) / 1000,
            ease: 'easeOut',
          }}
          className="inline-block"
          style={{ marginRight: animateBy === 'words' ? '0.3em' : '0' }}
        >
          {el}
        </motion.span>
      ))}
    </p>
  )
}

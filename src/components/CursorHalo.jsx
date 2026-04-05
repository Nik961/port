import { useEffect, useRef } from 'react'

export default function CursorHalo() {
  const haloRef = useRef(null)

  useEffect(() => {
    const handleMove = (event) => {
      const { clientX, clientY } = event
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
      }
    }

    const handleLeave = () => {
      if (haloRef.current) {
        haloRef.current.style.opacity = '0'
      }
    }

    const handleEnter = () => {
      if (haloRef.current) {
        haloRef.current.style.opacity = '1'
      }
    }

    window.addEventListener('pointermove', handleMove)
    window.addEventListener('pointerenter', handleEnter)
    window.addEventListener('pointerleave', handleLeave)

    return () => {
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerenter', handleEnter)
      window.removeEventListener('pointerleave', handleLeave)
    }
  }, [])

  return <div ref={haloRef} className="cursor-halo" aria-hidden="true" />
}

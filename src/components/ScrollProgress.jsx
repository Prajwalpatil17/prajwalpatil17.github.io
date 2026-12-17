import { useEffect, useState } from 'react'

// Thin bar at the very top showing how far the page has been scrolled.
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div
      className="fixed top-0 left-0 h-0.5 z-[60] bg-gradient-to-r from-primary-400 to-primary-600 transition-[width] duration-150"
      style={{ width: `${progress}%` }}
      aria-hidden="true"
    />
  )
}

export default ScrollProgress

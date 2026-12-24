import { useEffect, useRef } from 'react'
import { Abstractions } from './components/Abstractions'
import { Capabilities } from './components/Capabilities'
import { Commands } from './components/Commands'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Install } from './components/Install'
import { LongRunning } from './components/LongRunning'
import { MobileBar } from './components/MobileBar'
import { Nav } from './components/Nav'
import { Reference } from './components/Reference'
import { SpecRail } from './components/SpecRail'

export default function App() {
  const progress = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const node = progress.current
      if (!node) return
      const max = document.documentElement.scrollHeight - window.innerHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      node.style.transform = `scaleX(${ratio})`
    }

    const onScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <div className="progress" ref={progress} aria-hidden="true" />
      <Nav />
      <main id="main">
        <Hero />
        <SpecRail />
        <Abstractions />
        <Capabilities />
        <LongRunning />
        <Install />
        <Commands />
        <Reference />
      </main>
      <Footer />
      <MobileBar />
    </>
  )
}

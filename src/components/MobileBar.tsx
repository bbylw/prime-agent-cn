import { useEffect, useState } from 'react'
import { GitHubIcon } from './Mark'

const sections = [
  { id: 'abstractions', label: '核心抽象' },
  { id: 'capabilities', label: '能力' },
  { id: 'long-running', label: '长期任务' },
  { id: 'install', label: '安装' },
  { id: 'commands', label: '命令' },
  { id: 'reference', label: '资料' },
]

export function MobileBar() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(0)
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const footer = document.querySelector<HTMLElement>('.footer')
    let frame = 0

    const update = () => {
      frame = 0
      setVisible(window.scrollY > 420)

      const mark = window.innerHeight * 0.45
      let current = 0
      sections.forEach((section, index) => {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= mark) current = index
      })
      setActive(current)

      if (footer) {
        setDark(footer.getBoundingClientRect().top < window.innerHeight - 48)
      }
    }

    const request = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)

    return () => {
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  const section = sections[active]

  return (
    <div
      className="mobile-bar"
      data-visible={visible ? 'true' : 'false'}
      data-tone={dark ? 'dark' : 'light'}
    >
      <p className="bar-status">
        <span className="bar-index">{String(active + 1).padStart(2, '0')}</span>
        <span className="bar-slash" aria-hidden="true">
          /
        </span>
        <span className="bar-label">{section.label}</span>
      </p>

      <div className="bar-actions">
        <a
          className="bar-github"
          href="https://github.com/PrimeIntellect-ai/prime-agent"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="在 GitHub 查看"
        >
          <GitHubIcon size={17} />
        </a>
        <a className="btn btn-ink bar-cta" href="#install">
          开始安装
        </a>
      </div>
    </div>
  )
}

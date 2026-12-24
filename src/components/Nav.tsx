import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { GitHubIcon, Mark } from './Mark'

const links = [
  { href: '#abstractions', label: '核心抽象' },
  { href: '#capabilities', label: '能力' },
  { href: '#long-running', label: '长期任务' },
  { href: '#install', label: '安装' },
  { href: '#reference', label: '资料' },
]

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.dataset.menuOpen = 'true'
    document.addEventListener('keydown', onKey)
    const first = menuRef.current?.querySelector<HTMLAnchorElement>('.mobile-link')
    first?.focus()

    return () => {
      document.body.style.overflow = previous
      delete document.body.dataset.menuOpen
      document.removeEventListener('keydown', onKey)
      toggleRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  return (
    <header className="nav" data-scrolled={scrolled ? 'true' : 'false'}>
      <div className="container nav-inner">
        <a className="brand" href="#top" aria-label="Prime Agent 首页">
          <Mark size={20} />
          <span className="brand-type">
            PRIME<span className="brand-thin">/</span>AGENT
          </span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="nav-github"
            href="https://github.com/PrimeIntellect-ai/prime-agent"
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubIcon />
            <span>GitHub</span>
          </a>
          <a className="btn btn-ink nav-install" href="#install">
            开始使用
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="nav-toggle"
            data-open={open ? 'true' : 'false'}
            aria-expanded={open}
            aria-controls={open ? 'mobile-menu' : undefined}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="nav-toggle-bar" aria-hidden="true" />
            <span className="sr-only">{open ? '关闭菜单' : '打开菜单'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <div className="mobile-menu" id="mobile-menu" ref={menuRef}>
          <nav aria-label="移动导航">
            {links.map((link, index) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-link"
                style={{ '--i': index } as CSSProperties}
                onClick={() => setOpen(false)}
              >
                <span className="mobile-index">{String(index + 1).padStart(2, '0')}</span>
                {link.label}
              </a>
            ))}
            <a
              className="mobile-link"
              style={{ '--i': links.length } as CSSProperties}
              href="https://github.com/PrimeIntellect-ai/prime-agent"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <span className="mobile-index">{String(links.length + 1).padStart(2, '0')}</span>
              GitHub
            </a>
          </nav>
          <div className="mobile-cta">
            <a className="btn btn-ink" href="#install" onClick={() => setOpen(false)}>
              开始安装
            </a>
            <p className="mobile-note">MIT 许可 · 开源编码与研究智能体</p>
          </div>
        </div>
      ) : null}
    </header>
  )
}

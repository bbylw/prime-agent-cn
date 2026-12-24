import { useEffect, useState } from 'react'
import { GitHubIcon } from './Mark'

export function MobileBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="mobile-bar" data-visible={visible ? 'true' : 'false'}>
      <a className="btn btn-ink" href="#install">
        开始安装
      </a>
      <a
        className="mobile-bar-icon"
        href="https://github.com/PrimeIntellect-ai/prime-agent"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="在 GitHub 查看"
      >
        <GitHubIcon size={16} />
      </a>
    </div>
  )
}

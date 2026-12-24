import { GitHubIcon, Mark } from './Mark'

const columns = [
  {
    title: '产品',
    links: [
      { label: '核心抽象', href: '#abstractions' },
      { label: '能力', href: '#capabilities' },
      { label: '长期任务', href: '#long-running' },
      { label: '安装', href: '#install' },
    ],
  },
  {
    title: '资料',
    links: [
      { label: 'README', href: 'https://github.com/PrimeIntellect-ai/prime-agent#install' },
      { label: 'RLM 说明', href: 'https://www.primeintellect.ai/blog/rlm' },
      { label: 'Prime Agent 论文', href: 'https://arxiv.org/abs/2608.23552' },
      {
        label: 'GitHub Discussions',
        href: 'https://github.com/PrimeIntellect-ai/prime-agent/discussions',
      },
    ],
  },
  {
    title: '生态',
    links: [
      { label: 'GitHub', href: 'https://github.com/PrimeIntellect-ai/prime-agent' },
      { label: 'Verifiers', href: 'https://github.com/PrimeIntellect-ai/verifiers' },
      { label: 'PRIME-RL', href: 'https://github.com/PrimeIntellect-ai/prime-rl' },
      { label: 'Prime Intellect', href: 'https://www.primeintellect.ai' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <Mark size={26} />
            <p>开源的编码与研究智能体，为长期运行的工作而生。</p>
            <a
              className="footer-github"
              href="https://github.com/PrimeIntellect-ai/prime-agent"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              GitHub
            </a>
          </div>

          <div className="footer-cols">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="footer-col-title">{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <p className="footer-mark" aria-hidden="true">
          PRIME AGENT
        </p>

        <div className="footer-legal">
          <div className="footer-legal-meta">
            <span>MIT License</span>
            <span>arXiv:2608.23552</span>
            <span>© 2026 Prime Intellect</span>
          </div>
          <a className="footer-top-link" href="#top">
            回到顶部
          </a>
        </div>
      </div>
    </footer>
  )
}

import { Reveal } from './Reveal'

const resources = [
  {
    label: 'README',
    title: '安装与能力总览',
    desc: '安装方式、快速开始、长期任务能力与常用命令，一页读完整套运行时。',
    href: 'https://github.com/PrimeIntellect-ai/prime-agent#install',
  },
  {
    label: 'RLM',
    title: '递归语言模型',
    desc: '把上下文当作变量、把子智能体当作函数调用的设计说明。',
    href: 'https://www.primeintellect.ai/blog/rlm',
  },
  {
    label: 'ARXIV 2608.23552',
    title: 'Prime Agent 论文',
    desc: 'A Self-Improving RLM Harness：架构、训练与评估的完整论述。',
    href: 'https://arxiv.org/abs/2608.23552',
  },
  {
    label: 'ARXIV 2605.09998',
    title: '持续框架论文',
    desc: 'Continual Harness 如何把补充状态变成可积累、可回滚的改进。',
    href: 'https://arxiv.org/abs/2605.09998',
  },
  {
    label: 'DISCUSSIONS',
    title: '提问与功能建议',
    desc: '一般问题、缺陷报告与功能请求都在 GitHub Discussions 中讨论。',
    href: 'https://github.com/PrimeIntellect-ai/prime-agent/discussions',
  },
  {
    label: 'LICENSE',
    title: 'MIT 许可证',
    desc: '完全开源，可自由使用、修改与分发。',
    href: 'https://github.com/PrimeIntellect-ai/prime-agent/blob/main/LICENSE',
  },
]

export function Reference() {
  return (
    <section className="section" id="reference">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">06</span>
            <span>资料</span>
          </div>
          <div>
            <h2 className="sec-title">继续深入的地方</h2>
            <p className="sec-lede">从一页说明到两篇论文，再到社区讨论，选择一个入口继续读下去。</p>
          </div>
        </header>

        <div className="ref-grid">
          {resources.map((item, index) => (
            <Reveal key={item.title} className="ref-cell" index={index % 3}>
              <a className="ref-card" href={item.href} target="_blank" rel="noopener noreferrer">
                <span className="ref-label">{item.label}</span>
                <span className="ref-title">{item.title}</span>
                <span className="ref-desc">{item.desc}</span>
                <span className="ref-rule" aria-hidden="true" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

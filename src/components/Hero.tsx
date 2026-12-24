import { useCopy } from '../lib/useCopy'
import { CheckIcon, CopyIcon, GitHubIcon } from './Mark'
import { KernelDemo } from './KernelDemo'

const installCommand = 'curl -fsSL https://app.primeintellect.ai/prime-agent/install.sh | sh'

export function Hero() {
  const { state, copy } = useCopy()

  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-tick" aria-hidden="true" />
            开源 · MIT · 自我改进的 RLM 框架
          </p>

          <h1 className="hero-title">
            <span className="hero-line">自我改进的</span>
            <span className="hero-line">
              <em>RLM</em> 智能体
            </span>
          </h1>

          <p className="hero-lede">
            面向通用与长期任务的开源编码与研究智能体。持久的 Python
            控制环境、内置的递归子智能体，以及能在会话里自我改进的持续框架。
          </p>

          <div className="install-line">
            <span className="install-tag" aria-hidden="true">
              $
            </span>
            <code>{installCommand}</code>
            <button
              type="button"
              className="copy-btn"
              data-state={state}
              onClick={() => copy(installCommand)}
              aria-label="复制安装命令"
            >
              {state === 'done' ? <CheckIcon /> : <CopyIcon />}
            </button>
            <span className="sr-only" aria-live="polite">
              {state === 'done'
                ? '安装命令已复制'
                : state === 'failed'
                  ? '复制失败，请手动选择命令'
                  : ''}
            </span>
          </div>

          <div className="hero-actions">
            <a className="btn btn-ink" href="#install">
              开始安装
            </a>
            <a
              className="link-plain"
              href="https://github.com/PrimeIntellect-ai/prime-agent"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon />
              在 GitHub 查看
            </a>
            <span className="hero-platform">macOS · Linux · Windows</span>
          </div>

          <dl className="hero-specs">
            <div>
              <dt>持久 Python</dt>
              <dd>文件、shell、工具与子智能体都经由代码完成</dd>
            </div>
            <div>
              <dt>内置子智能体</dt>
              <dd>rlm.spawn(...) 生成真实子智能体并返回结果</dd>
            </div>
            <div>
              <dt>守护进程</dt>
              <dd>断开终端，会话与内核状态继续运行</dd>
            </div>
          </dl>
        </div>

        <div className="hero-instrument">
          <div className="hero-hatch" aria-hidden="true" />
          <KernelDemo />
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { useCopy } from '../lib/useCopy'
import { CheckIcon, CopyIcon } from './Mark'
import { Reveal } from './Reveal'

const platforms = {
  unix: {
    label: 'macOS / Linux',
    command: 'curl -fsSL https://app.primeintellect.ai/prime-agent/install.sh | sh',
    note: '通过 install.sh 安装最新的稳定版本。',
  },
  windows: {
    label: 'Windows',
    command: 'irm https://app.primeintellect.ai/prime-agent/install.ps1 | iex',
    note: 'Windows 安装程序会下载最新的稳定版 x64 构建，并在安装前校验校验和。',
  },
} as const

type PlatformKey = keyof typeof platforms

export function Install() {
  const [platform, setPlatform] = useState<PlatformKey>('unix')
  const { state, copy } = useCopy()
  const current = platforms[platform]

  return (
    <section className="section" id="install">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">04</span>
            <span>安装</span>
          </div>
          <div>
            <h2 className="sec-title">三条命令，从安装到第一次会话</h2>
            <p className="sec-lede">
              一条命令安装
              CLI，在项目目录里启动，首次运行时选择提供商。之后的会话都从同一个入口开始。
            </p>
          </div>
        </header>

        <div className="install-grid">
          <Reveal className="install-panel">
            <div className="tabs" role="tablist" aria-label="安装平台">
              {(Object.keys(platforms) as PlatformKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  id={`tab-${key}`}
                  aria-selected={platform === key}
                  aria-controls="install-command"
                  tabIndex={platform === key ? 0 : -1}
                  className="tab"
                  onClick={() => setPlatform(key)}
                >
                  {platforms[key].label}
                </button>
              ))}
            </div>

            <div
              className="code-row"
              id="install-command"
              role="tabpanel"
              aria-labelledby={`tab-${platform}`}
            >
              <span className="code-prompt" aria-hidden="true">
                $
              </span>
              <code>{current.command}</code>
              <button
                type="button"
                className="copy-btn"
                data-state={state}
                onClick={() => copy(current.command)}
                aria-label={`复制 ${current.label} 安装命令`}
              >
                {state === 'done' ? <CheckIcon /> : <CopyIcon />}
              </button>
            </div>

            <p className="install-note">{current.note}</p>

            <div className="install-warn">
              <span className="warn-mark" aria-hidden="true">
                !
              </span>
              <p>
                Prime Agent 会以你的用户权限执行模型生成的 Python 与项目命令。worker
                与内核进程改善了生命周期隔离与恢复能力，但并非安全沙箱。请审查变更，只使用可信的项目、指令与技能；不受信任的代码请放进外部沙箱。
              </p>
            </div>
          </Reveal>

          <Reveal className="steps" index={1}>
            <ol>
              <li>
                <span className="step-num">01</span>
                <div>
                  <h3>安装 CLI</h3>
                  <p>用上面的命令安装最新的稳定版本；Windows 安装程序会先校验校验和。</p>
                </div>
              </li>
              <li>
                <span className="step-num">02</span>
                <div>
                  <h3>在项目目录中启动</h3>
                  <code className="step-code">cd /path/to/project</code>
                  <code className="step-code">prime-agent</code>
                  <p>
                    它会在这个目录里工作，可以运行命令、修改文件。请使用一次性克隆或干净的
                    worktree。
                  </p>
                </div>
              </li>
              <li>
                <span className="step-num">03</span>
                <div>
                  <h3>首次登录</h3>
                  <p>
                    运行 <code className="inline-code">/login</code> 选择订阅或 API
                    密钥提供商，然后就可以开始第一条任务。
                  </p>
                </div>
              </li>
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

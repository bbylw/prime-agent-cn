import { useState } from 'react'
import { Reveal } from './Reveal'

const phases = [
  {
    id: 'start',
    label: '任务开始',
    status: 'attached',
    lines: [
      '$ prime-agent',
      'goal · 跑完 300 条评估并输出报告',
      'kernel ready · skills loaded · cwd /lab',
    ],
  },
  {
    id: 'detach',
    label: '终端断开',
    status: 'detached',
    lines: [
      '[daemon] supervisor took over session 01',
      'worker alive · kernel alive · repl state kept',
      'terminal closed · 0 turns lost',
    ],
  },
  {
    id: 'wake',
    label: '心跳与子智能体',
    status: 'detached · working',
    lines: [
      '[heartbeat] wake · goal still active',
      '[s3] returned 3 findings · 12.4s',
      '[compact] 128k → 41k · progress kept',
    ],
  },
  {
    id: 'attach',
    label: '重新挂接',
    status: 'attached',
    lines: ['$ prime-agent attach 01', 'repl restored · 42 vars', 'goal 62% · budget left 2h'],
  },
]

const cards = [
  {
    title: '持续框架',
    body: '/refine 把经验持久化为补充提示词、记忆、技能描述与子智能体规范，并保留改进历史。',
  },
  {
    title: '智能体直连',
    body: '正在运行的智能体与保留的子智能体可以互相发现、交换消息并引导进行中的工作。',
  },
  {
    title: '守护进程连续性',
    body: '活动会话、Python 状态、定时调度与子智能体在终端断开后继续运行，之后可以重新挂接。',
  },
  {
    title: '心跳与定时',
    body: '/heartbeat、rlm_heartbeat 与 prime-agent schedule 可以按周期或指定时间重新进入会话。',
  },
  {
    title: '持久目标',
    body: '/goal 让一个目标及其进度在多轮对话中保持有效，直到完成、暂停或清除。',
  },
  {
    title: '有边界的自主',
    body: '/autonomous 在轮次、token 与时间预算内持续推进，并可执行用户定义的质量门。',
  },
]

export function LongRunning() {
  const [phase, setPhase] = useState(0)
  const current = phases[phase] ?? phases[0]

  if (!current) return null

  return (
    <section className="section dark-section" id="long-running">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">03</span>
            <span>长期任务</span>
          </div>
          <div>
            <h2 className="sec-title">为长期运行的工作而生</h2>
            <p className="sec-lede">
              评估、迁移、持续研究——这些任务的共同点是跑得比一次对话更久。Prime Agent
              把会话、内核与调度放在守护进程后面，让终端只是一个可以随时打开或关掉的窗口。
            </p>
          </div>
        </header>

        <div className="lr-grid">
          <div className="phase-list" role="group" aria-label="长期任务阶段">
            {phases.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className="phase"
                aria-pressed={phase === index}
                onClick={() => setPhase(index)}
              >
                <span className="phase-num">{String(index + 1).padStart(2, '0')}</span>
                <span>
                  <span className="phase-label">{item.label}</span>
                  <span className="phase-hint">
                    {
                      [
                        '启动会话与目标',
                        '关闭终端，守护进程接管',
                        '按时唤醒，子智能体回报',
                        '回到同一个会话',
                      ][index]
                    }
                  </span>
                </span>
              </button>
            ))}
            <p className="phase-foot">
              分离与重新挂接使用同一条会话，不复制上下文；预算耗尽只代表停下，不代表任务成功。
            </p>
          </div>

          <div className="term-wrap">
            <div className="term" data-detached={phase === 1 || phase === 2 ? 'true' : 'false'}>
              <div className="term-head">
                <span className="term-title">session 01</span>
                <span className="term-status">{current.status}</span>
              </div>

              <svg className="term-trace" viewBox="0 0 480 76" aria-hidden="true">
                <line x1="0" y1="38" x2="480" y2="38" className="trace-axis" />
                <path
                  className="trace-path"
                  data-beating={phase === 2 ? 'true' : 'false'}
                  d="M0 38 H64 l8 -16 l8 32 l8 -24 l8 8 H150 l8 -22 l8 44 l8 -30 l8 8 H260 l8 -16 l8 32 l8 -24 l8 8 H372 l8 -22 l8 44 l8 -30 l8 8 H480"
                />
              </svg>

              <div className="term-body" aria-live="polite">
                {current.lines.map((line, index) => (
                  <p
                    key={`${current.id}-${index}`}
                    className={index === 0 ? 'term-line term-prompt' : 'term-line'}
                  >
                    {line}
                  </p>
                ))}
              </div>

              <div className="term-foot">
                <span>daemon · supervisor</span>
                <span>{phase === 3 ? 'repl restored' : 'repl attached'}</span>
              </div>
            </div>
            <p className="term-note">终端可以关掉，会话不会</p>
          </div>
        </div>

        <div className="lr-cards">
          {cards.map((card, index) => (
            <Reveal key={card.title} className="lr-card" index={index % 3}>
              <span className="lr-index">{String(index + 1).padStart(2, '0')}</span>
              <h3>{card.title}</h3>
              <p>{card.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

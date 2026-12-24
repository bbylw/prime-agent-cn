import { useRef, useState } from 'react'
import { Reveal } from './Reveal'
import { Schematic } from './Schematic'

type Capability = {
  key: string
  title: string
  body: string
  meta: string
  figure: string
}

const capabilities: Capability[] = [
  {
    key: 'programmatic',
    title: '一切都是程序化的',
    body: '持久 Python REPL 是内置的模型工具。文件操作、shell 命令、工具调用、子智能体与上下文管理都通过代码完成，不需要在对话里拼接指令。',
    meta: 'python repl · bash · tools',
    figure: 'programmatic',
  },
  {
    key: 'subagents',
    title: '子智能体是内置的',
    body: 'rlm.spawn(...) 会为并行或后台工作生成真实的子智能体，并以程序化方式把结果返回到父级上下文。',
    meta: 'rlm.spawn · rlm.collect',
    figure: 'subagents',
  },
  {
    key: 'refine',
    title: '框架可以自我改进',
    body: '/refine 审查当前轨迹，对补充的框架状态应用小规模、有证据支撑的更新。它绝不重写不可变的基础系统提示词，记录的快照支持回滚。',
    meta: 'refine · snapshot · rollback',
    figure: 'refine',
  },
  {
    key: 'skills',
    title: '技能可以是可执行的',
    body: '用户配置中的 Python 技能会被导入内核，直接参与运行；项目内的技能只提供 Markdown 指令，不会自动执行代码。',
    meta: 'user skills · project skills',
    figure: 'skills',
  },
  {
    key: 'daemon',
    title: '会话在后台运行',
    body: '由守护进程支撑的智能体在终端断开后仍会继续运行。重新打开终端，挂接回同一个会话即可继续。',
    meta: 'daemon · attach · resume',
    figure: 'daemon',
  },
  {
    key: 'comms',
    title: '智能体之间直接通信',
    body: '正在运行的智能体可以互相发现、发送消息并引导彼此的工作，无需把所有信息都经由用户中转。',
    meta: 'message · steer · discover',
    figure: 'comms',
  },
  {
    key: 'long',
    title: '长期任务持续推进',
    body: '自动压缩、持久目标、心跳、定时调度、自主模式与保留的子智能体，让进度跨越轮次与终端会话继续累积。',
    meta: 'compact · goal · heartbeat',
    figure: 'long',
  },
]

export function Capabilities() {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const current = capabilities[active] ?? capabilities[0]

  if (!current) return null

  const move = (next: number) => {
    const index = (next + capabilities.length) % capabilities.length
    setActive(index)
    tabRefs.current[index]?.focus()
  }

  return (
    <section className="section" id="capabilities">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">02</span>
            <span>能力</span>
          </div>
          <div>
            <h2 className="sec-title">它更像一个运行时，而不是一个对话框</h2>
            <p className="sec-lede">
              七项能力都来自同一套设计：程序化的控制环境、真实的子进程、可持续的状态。逐条展开看它们如何互相支撑。
            </p>
          </div>
        </header>

        <div className="cap-grid">
          <div
            className="cap-list"
            role="tablist"
            aria-orientation="vertical"
            aria-label="能力列表"
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault()
                move(active + 1)
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                move(active - 1)
              } else if (event.key === 'Home') {
                event.preventDefault()
                move(0)
              } else if (event.key === 'End') {
                event.preventDefault()
                move(capabilities.length - 1)
              }
            }}
          >
            {capabilities.map((item, index) => (
              <button
                key={item.key}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`cap-tab-${item.key}`}
                aria-selected={active === index}
                aria-controls="cap-panel"
                tabIndex={active === index ? 0 : -1}
                className="cap-item"
                onClick={() => setActive(index)}
              >
                <span className="cap-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="cap-name">{item.title}</span>
              </button>
            ))}
          </div>

          <Reveal className="cap-detail">
            <div
              role="tabpanel"
              id="cap-panel"
              aria-labelledby={`cap-tab-${current.key}`}
              tabIndex={0}
              className="cap-panel"
              key={current.key}
            >
              <p className="mini-label">{current.meta}</p>
              <h3 className="cap-title">{current.title}</h3>
              <p className="cap-body">{current.body}</p>
              <div className="cap-figure">
                <Schematic name={current.figure} />
              </div>
              <div className="cap-foot">
                <span>
                  {String(active + 1).padStart(2, '0')} /{' '}
                  {String(capabilities.length).padStart(2, '0')}
                </span>
                <span>↑ ↓ 切换</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

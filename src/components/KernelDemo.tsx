import { useEffect, useMemo, useRef, useState } from 'react'
import { usePrefersReducedMotion } from '../lib/useInView'

type Child = {
  id: string
  ring: 1 | 2 | 3
  angle: number
}

type Line = {
  kind: 'in' | 'out' | 'ok' | 'dim'
  text: string
}

const presetChildren: Child[] = [
  { id: 's1', ring: 1, angle: -52 },
  { id: 's2', ring: 2, angle: 148 },
  { id: 's3', ring: 3, angle: -12 },
  { id: 's4', ring: 2, angle: -136 },
  { id: 's5', ring: 1, angle: 118 },
  { id: 's6', ring: 3, angle: 196 },
]

const rings: Record<1 | 2 | 3, number> = { 1: 48, 2: 80, 3: 112 }

const initialLines: Line[] = [
  { kind: 'dim', text: 'kernel ready · python · cwd /project' },
  { kind: 'in', text: 'ctx = rlm.context("research/")' },
  { kind: 'out', text: 'Context(vars=42, tokens=18.4k)' },
  { kind: 'in', text: 'rlm.status()' },
  { kind: 'ok', text: 'root · children=2 · kernel alive' },
]

const examples = [
  { label: 'rlm.spawn', command: 'rlm.spawn("audit deps")' },
  { label: 'rlm.status', command: 'rlm.status()' },
  { label: 'rlm.collect', command: 'rlm.collect()' },
  { label: '/refine', command: '/refine' },
  { label: '/goal', command: '/goal ship docs' },
]

type Script = {
  lines: Line[]
  spawn?: boolean
  collect?: boolean
}

function runCommand(raw: string, children: Child[]): Script | null {
  const command = raw.trim()
  if (!command) return null

  if (command.startsWith('rlm.spawn')) {
    if (children.length >= presetChildren.length) {
      return { lines: [{ kind: 'out', text: 'ChildLimit: 已达示例深度上限（6）' }] }
    }
    const next = presetChildren[children.length]
    if (!next) return null
    return {
      spawn: true,
      lines: [
        { kind: 'out', text: `→ child ${next.id} started · depth ${next.ring}` },
        { kind: 'dim', text: `[${next.id}] scanning workspace … 128 files` },
        { kind: 'ok', text: `← ${next.id} returned 3 findings (12.4s)` },
      ],
    }
  }

  if (command === 'rlm.status()') {
    return {
      lines: [
        {
          kind: 'out',
          text: `root · children=${children.length} · kernel alive · ctx 18.4k`,
        },
        { kind: 'dim', text: 'daemon attached · session 01 · 0 failed turns' },
      ],
    }
  }

  if (command === 'rlm.collect()') {
    if (children.length === 0) {
      return { lines: [{ kind: 'dim', text: 'no pending children' }] }
    }
    return {
      collect: true,
      lines: [
        { kind: 'out', text: `joined ${children.length} child · results merged` },
        { kind: 'ok', text: 'ctx["audit"] = 3 findings · 2 patches proposed' },
      ],
    }
  }

  if (command === '/refine') {
    return {
      lines: [
        { kind: 'out', text: 'reviewed 12 turns · evidence: 2 failed runs, 1 fix' },
        { kind: 'ok', text: 'applied 2 patches to session state · snapshot snap-03' },
        { kind: 'dim', text: 'base system prompt untouched · rollback available' },
      ],
    }
  }

  if (command.startsWith('/goal')) {
    const goal = command.replace('/goal', '').trim() || 'ship docs'
    return {
      lines: [
        { kind: 'out', text: `goal pinned · "${goal}"` },
        { kind: 'dim', text: 'kept active across turns until complete, paused, or cleared' },
      ],
    }
  }

  return {
    lines: [
      { kind: 'out', text: 'NameError: 未识别的示例命令' },
      {
        kind: 'dim',
        text: '可用：rlm.spawn("…") · rlm.status() · rlm.collect() · /refine · /goal …',
      },
    ],
  }
}

export function KernelDemo() {
  const reduced = usePrefersReducedMotion()
  const [children, setChildren] = useState<Child[]>(presetChildren.slice(0, 2))
  const [lines, setLines] = useState<Line[]>(initialLines)
  const [value, setValue] = useState('')
  const [running, setRunning] = useState(false)
  const timers = useRef<number[]>([])
  const logRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach((id) => window.clearTimeout(id))
    }
  }, [])

  useEffect(() => {
    const node = logRef.current
    if (node) node.scrollTop = node.scrollHeight
  }, [lines])

  const childCount = children.length

  const scope = useMemo(() => {
    const cx = 240
    const cy = 100
    return children.map((child) => {
      const radius = rings[child.ring]
      const rad = (child.angle * Math.PI) / 180
      return {
        ...child,
        x: cx + Math.cos(rad) * radius,
        y: cy + Math.sin(rad) * radius,
      }
    })
  }, [children])

  const execute = (raw: string) => {
    if (running) return
    const script = runCommand(raw, children)
    if (!script) return

    setValue('')
    setRunning(true)
    setLines((previous) => [...previous, { kind: 'in', text: raw.trim() }])

    const delay = reduced ? 0 : 380
    script.lines.forEach((line, index) => {
      const id = window.setTimeout(
        () => {
          setLines((previous) => [...previous, line])
          if (index === script.lines.length - 1) {
            if (script.spawn) {
              setChildren((previous) => {
                const next = presetChildren[previous.length]
                return next ? [...previous, next] : previous
              })
            }
            if (script.collect) setChildren([])
            setRunning(false)
          }
        },
        delay * (index + 1),
      )
      timers.current.push(id)
    })
  }

  return (
    <div className="kernel" aria-label="可交互的智能体内核示例">
      <span className="corner corner-tl" aria-hidden="true" />
      <span className="corner corner-tr" aria-hidden="true" />
      <span className="corner corner-bl" aria-hidden="true" />
      <span className="corner corner-br" aria-hidden="true" />

      <div className="kernel-head">
        <span className="kernel-dot" aria-hidden="true" />
        <span className="kernel-title">kernel</span>
        <span className="kernel-sep" aria-hidden="true">
          /
        </span>
        <span className="kernel-meta">python</span>
        <span className="kernel-grow" />
        <span className="kernel-meta">
          children <strong>{childCount}</strong>
        </span>
      </div>

      <svg
        className="kernel-scope"
        viewBox="0 0 480 200"
        role="img"
        aria-label={`根节点与 ${childCount} 个子智能体的递归关系示意`}
      >
        <line x1="240" y1="10" x2="240" y2="190" className="scope-axis" />
        <line x1="40" y1="100" x2="440" y2="100" className="scope-axis" />
        <g className="scope-marks" aria-hidden="true">
          <path d="M18 10v12M12 16h12" />
          <path d="M462 10v12M456 16h12" />
          <path d="M18 178v12M12 184h12" />
          <path d="M462 178v12M456 184h12" />
        </g>
        {[1, 2, 3].map((ring) => (
          <circle
            key={ring}
            cx="240"
            cy="100"
            r={rings[ring as 1 | 2 | 3]}
            className="scope-ring"
            data-active={children.some((child) => child.ring === ring) ? 'true' : 'false'}
          />
        ))}
        {scope.map((child) => (
          <g key={child.id} className="scope-node" transform={`translate(${child.x} ${child.y})`}>
            <rect x="-4.5" y="-4.5" width="9" height="9" />
            <text x="8" y="3.5">
              {child.id}
            </text>
          </g>
        ))}
        <g className="scope-root" transform="translate(240 100)">
          <rect x="-9" y="-9" width="18" height="18" />
          <text x="0" y="26">
            root
          </text>
        </g>
        <text x="40" y="192" className="scope-label">
          depth 3
        </text>
        <text x="404" y="192" className="scope-label">
          rlm.spawn
        </text>
      </svg>

      <div className="kernel-log" role="log" aria-live="polite">
        <div ref={logRef} className="kernel-log-inner">
          {lines.map((line, index) => (
            <p key={`${index}-${line.text}`} className={`kernel-line line-${line.kind}`}>
              {line.kind === 'in' ? <span className="prompt">&gt;&gt;&gt;</span> : null}
              {line.text}
            </p>
          ))}
          {running ? <p className="kernel-line line-dim caret-line">▍</p> : null}
        </div>
      </div>

      <div className="kernel-chips">
        {examples.map((example) => (
          <button
            key={example.label}
            type="button"
            className="chip"
            disabled={running}
            title={example.command}
            onClick={() => execute(example.command)}
          >
            {example.label}
          </button>
        ))}
      </div>

      <form
        className="kernel-input"
        onSubmit={(event) => {
          event.preventDefault()
          execute(value)
        }}
      >
        <span className="prompt" aria-hidden="true">
          &gt;&gt;&gt;
        </span>
        <label className="sr-only" htmlFor="kernel-command">
          输入示例命令
        </label>
        <input
          id="kernel-command"
          value={value}
          autoComplete="off"
          spellCheck={false}
          placeholder='试试 rlm.spawn("audit deps")'
          onChange={(event) => setValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setValue('')
          }}
        />
        <button type="submit" className="kernel-run" disabled={running || !value.trim()}>
          运行
        </button>
      </form>

      <div className="kernel-foot">
        <span>daemon · attached</span>
        <span>session 01</span>
        <span>MIT</span>
      </div>
    </div>
  )
}

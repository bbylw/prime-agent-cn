import { useState } from 'react'
import { CheckIcon, LockIcon } from './Mark'

type Patch = {
  id: string
  path: string
  kind: string
  diff: string
}

const patches: Patch[] = [
  {
    id: 'p1',
    path: 'supplement.md',
    kind: '补充提示词',
    diff: '+ 评审前先跑 make check，再读 diff',
  },
  {
    id: 'p2',
    path: 'memory/014',
    kind: '记忆',
    diff: '+ 该项目的测试入口是 pnpm test --filter core',
  },
  {
    id: 'p3',
    path: 'subagents/reviewer',
    kind: '子智能体规范',
    diff: '+ 只读取改动的三个文件，返回 checklist',
  },
]

export function RefineDemo() {
  const [selected, setSelected] = useState<string[]>(patches.map((patch) => patch.id))
  const [applied, setApplied] = useState<string[]>([])

  const toggle = (id: string) => {
    setSelected((previous) =>
      previous.includes(id) ? previous.filter((item) => item !== id) : [...previous, id],
    )
  }

  const canApply = selected.length > 0 && selected.join() !== applied.join()

  return (
    <div className="refine" aria-label="持续框架的改进示例">
      <div className="refine-head">
        <span className="refine-title">refine · trajectory 014</span>
        <span className="refine-snap">
          snap-{String(Math.max(2, applied.length + 2)).padStart(2, '0')}
        </span>
      </div>

      <ul className="patch-list">
        {patches.map((patch) => {
          const isSelected = selected.includes(patch.id)
          const isApplied = applied.includes(patch.id)
          return (
            <li key={patch.id}>
              <button
                type="button"
                className="patch"
                aria-pressed={isSelected}
                data-applied={isApplied ? 'true' : 'false'}
                onClick={() => toggle(patch.id)}
              >
                <span className="patch-box" aria-hidden="true">
                  {isSelected ? <CheckIcon size={10} /> : null}
                </span>
                <span className="patch-body">
                  <span className="patch-meta">
                    <span className="patch-path">{patch.path}</span>
                    <span className="patch-kind">{patch.kind}</span>
                  </span>
                  <span className="patch-diff">{patch.diff}</span>
                </span>
                {isApplied ? <span className="patch-state">已写入</span> : null}
              </button>
            </li>
          )
        })}
      </ul>

      <div className="refine-base">
        <LockIcon />
        <span>基础系统提示词</span>
        <span className="refine-base-note">不可变，任何改进都不会重写它</span>
      </div>

      <div className="refine-actions">
        <button
          type="button"
          className="btn btn-pine"
          onClick={() => setApplied([...selected])}
          disabled={!canApply}
        >
          应用更新
        </button>
        <button
          type="button"
          className="btn btn-ghost"
          onClick={() => setApplied([])}
          disabled={applied.length === 0}
        >
          回滚快照
        </button>
        <p className="refine-status" aria-live="polite">
          {applied.length > 0
            ? `已写入 ${applied.length} 条更新 · 仅在当前会话生效`
            : '选择要写入的更新，再应用'}
        </p>
      </div>
    </div>
  )
}

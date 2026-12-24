import type { ReactNode } from 'react'
import { RefineDemo } from './RefineDemo'
import { Reveal } from './Reveal'

const codeLines: ReactNode[] = [
  <>
    <span className="code-key">ctx</span> = rlm.context(
    <span className="code-str">&quot;research/&quot;</span>)
  </>,
  <>
    <span className="code-key">note</span> = ctx.summarize()
  </>,
  <> </>,
  <span className="code-com"># 子智能体就是一次函数调用</span>,
  <>
    <span className="code-key">kids</span> = rlm.spawn_many([
  </>,
  <>
    {'    '}
    <span className="code-str">&quot;audit deps&quot;</span>,{' '}
    <span className="code-str">&quot;scan flaky tests&quot;</span>,
  </>,
  <>])</>,
  <>
    <span className="code-key">report</span> = compose(note, kids)
  </>,
]

export function Abstractions() {
  return (
    <section className="section" id="abstractions">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">01</span>
            <span>核心抽象</span>
          </div>
          <div>
            <h2 className="sec-title">两个抽象，撑起整套运行时</h2>
            <p className="sec-lede">
              一个把上下文变成可编程的变量，一个把工作方式变成可积累的状态。它们共同解释 Prime Agent
              为什么能在长时间运行里保持连贯。
            </p>
          </div>
        </header>

        <article className="abstract">
          <Reveal className="abstract-copy">
            <p className="mini-label">AB-01 · 递归语言模型</p>
            <h3 className="abstract-title">上下文是变量，子智能体是函数</h3>
            <p className="abstract-body">
              Prime Agent 把提示词当作变量写进持久的 Python
              环境，把子智能体当作可调用的函数。文件、shell、工具与上下文压缩都在同一段程序里完成，结果直接回到调用它的代码。
            </p>
            <ul className="tick-list">
              <li>提示词即变量，不必反复粘贴同一段上下文</li>
              <li>rlm.spawn_many(...) 并行派生子智能体，结果按程序返回</li>
              <li>同一个内核跨轮次保留变量，压缩也由代码触发</li>
            </ul>
          </Reveal>

          <Reveal className="code-panel" index={1}>
            <div className="code-head">
              <span>kernel · python</span>
              <span className="code-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
            <pre>
              <code>
                {codeLines.map((line, index) => (
                  <span className="code-line" key={index}>
                    <span className="ln">{index + 1}</span>
                    {line}
                  </span>
                ))}
              </code>
            </pre>
          </Reveal>
        </article>

        <article className="abstract abstract-flip">
          <Reveal className="abstract-visual">
            <RefineDemo />
          </Reveal>

          <Reveal className="abstract-copy" index={1}>
            <p className="mini-label">AB-02 · 持续框架</p>
            <h3 className="abstract-title">框架在会话里变好一点点</h3>
            <p className="abstract-body">
              /refine
              会审查当前轨迹，把聚焦、可审查的经验写成补充提示词、记忆、技能描述或子智能体规范。每次只做小规模、有证据支撑的更新，并留下可回滚的快照；不可变的基础系统提示词始终不被动到。
            </p>
            <ul className="tick-list">
              <li>改进来自真实轨迹中的证据，而不是一次性重写</li>
              <li>记录快照，随时回到上一个可用的状态</li>
              <li>默认只在当前会话生效，范围清晰可控</li>
            </ul>
          </Reveal>
        </article>
      </div>
    </section>
  )
}

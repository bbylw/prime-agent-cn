import { Reveal } from './Reveal'

const commands = [
  { command: 'prime-agent agents', desc: '浏览正在运行、空闲和已保存的会话', tag: '会话' },
  { command: 'prime-agent attach <agent>', desc: '重新挂接到正在运行的会话', tag: '会话' },
  { command: 'prime-agent --resume [path|id]', desc: '浏览会话，或直接恢复其中一个', tag: '会话' },
  { command: 'prime-agent status', desc: '检查后台服务的状态', tag: '服务' },
  { command: 'prime-agent doctor [--fix]', desc: '检查或修复后台服务', tag: '服务' },
  {
    command: 'prime-agent shutdown [--force]',
    desc: '停止所有智能体、worker 和后台服务',
    tag: '服务',
  },
  { command: 'prime-agent update [--force]', desc: '更新 Prime Agent', tag: '维护' },
  { command: 'prime-agent schedule', desc: '按周期或在指定时间重新进入会话', tag: '自动化' },
]

export function Commands() {
  return (
    <section className="section" id="commands">
      <div className="container">
        <header className="section-head">
          <div className="sec-rail">
            <span className="idx">05</span>
            <span>命令</span>
          </div>
          <div>
            <h2 className="sec-title">留在终端里的控制面</h2>
            <p className="sec-lede">
              会话发现、挂接、诊断、更新与关停都在同一个命令行完成。TUI 之外，也可以用 JSON 与 RPC
              模式做无头自动化。
            </p>
          </div>
        </header>

        <div className="cmd-list">
          {commands.map((item, index) => (
            <Reveal key={item.command} className="cmd" index={index % 4}>
              <code>{item.command}</code>
              <span className="cmd-desc">{item.desc}</span>
              <span className="cmd-tag">{item.tag}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

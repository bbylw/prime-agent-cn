const facts = [
  { label: 'RLM', text: '提示词即变量，工具即函数调用' },
  { label: 'Harness', text: '有证据支撑的自我改进' },
  { label: 'Daemon', text: '会话在后台持续运行' },
  { label: 'Skills', text: '用户配置中的 Python 技能导入内核' },
  { label: 'Providers', text: '订阅或 API 密钥皆可接入' },
]

export function SpecRail() {
  return (
    <section className="spec-rail" aria-label="技术要点">
      <div className="container">
        <ul className="spec-grid">
          {facts.map((fact) => (
            <li className="spec-item" key={fact.label}>
              <span className="spec-label">{fact.label}</span>
              <span className="spec-text">{fact.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

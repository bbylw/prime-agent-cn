type SchematicProps = {
  name: string
}

export function Schematic({ name }: SchematicProps) {
  switch (name) {
    case 'programmatic':
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="REPL 驱动文件、shell 与工具"
        >
          <rect x="16" y="26" width="132" height="104" className="fig-box" />
          <text x="26" y="44" className="fig-text">
            python repl
          </text>
          <line x1="26" y1="58" x2="132" y2="58" className="fig-line" />
          <text x="26" y="74" className="fig-text fig-accent-text">
            ctx = rlm.context()
          </text>
          <text x="26" y="90" className="fig-text">
            bash(&quot;make check&quot;)
          </text>
          <text x="26" y="106" className="fig-text">
            rlm.spawn(...)
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path
                d={`M148 ${56 + i * 28} H 200`}
                className="fig-line fig-accent"
                markerEnd="url(#arrow-a)"
              />
              <rect x="204" y={44 + i * 28} width="76" height="24" className="fig-box" />
              <text x="214" y={60 + i * 28} className="fig-text">
                {['files', 'shell', 'tools'][i]}
              </text>
            </g>
          ))}
          <path d="M280 96 H 320 V 150 H 84 V 132" className="fig-line fig-dash" />
          <text x="262" y="166" className="fig-text">
            return values
          </text>
          <defs>
            <marker
              id="arrow-a"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8z" className="fig-arrow" />
            </marker>
          </defs>
        </svg>
      )

    case 'subagents':
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="根智能体派生子智能体并收回结果"
        >
          <rect x="20" y="72" width="64" height="40" className="fig-box fig-box-accent" />
          <text x="34" y="96" className="fig-text fig-accent-text">
            root
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path
                d={`M88 92 C 130 92, 130 ${44 + i * 48}, 176 ${44 + i * 48}`}
                className="fig-line fig-accent"
                markerEnd="url(#arrow-b)"
              />
              <rect x="180" y={32 + i * 48} width="96" height="24" className="fig-box" />
              <text x="192" y={48 + i * 48} className="fig-text">
                child · {i + 1}
              </text>
              <path
                d={`M180 ${56 + i * 48} C 150 ${56 + i * 48}, 140 116, 90 112`}
                className="fig-line fig-dash"
              />
            </g>
          ))}
          <text x="196" y="178" className="fig-text">
            results return as values
          </text>
          <defs>
            <marker
              id="arrow-b"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8z" className="fig-arrow" />
            </marker>
          </defs>
        </svg>
      )

    case 'refine':
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="从轨迹中提取证据并写入框架状态"
        >
          <line x1="20" y1="40" x2="150" y2="40" className="fig-line" />
          {[24, 64, 104, 138].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy="40"
              r={i === 2 ? 4 : 2.5}
              className={i === 2 ? 'fig-dot-bad' : 'fig-dot'}
            />
          ))}
          <text x="20" y="26" className="fig-text">
            trajectory
          </text>
          <text x="92" y="62" className="fig-text fig-accent-text">
            evidence
          </text>
          <path d="M108 46 V 84" className="fig-line fig-dash" />
          <rect x="20" y="88" width="150" height="26" className="fig-box" />
          <text x="30" y="105" className="fig-text">
            supplement prompt +1
          </text>
          <rect x="20" y="122" width="150" height="26" className="fig-box" />
          <text x="30" y="139" className="fig-text">
            memory +1
          </text>
          <rect x="196" y="88" width="144" height="60" className="fig-box fig-box-lock" />
          <text x="208" y="108" className="fig-text">
            base system prompt
          </text>
          <text x="208" y="126" className="fig-text fig-accent-text">
            immutable
          </text>
          <path d="M170 101 H 194" className="fig-line" />
          <path d="M196 150 H 118 V 118" className="fig-line fig-dash" />
          <text x="212" y="168" className="fig-text">
            snapshot · rollback
          </text>
        </svg>
      )

    case 'skills':
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="Python 技能导入内核，Markdown 技能不自动执行"
        >
          <rect x="18" y="30" width="112" height="52" className="fig-box" />
          <text x="30" y="50" className="fig-text">
            user skills
          </text>
          <text x="30" y="68" className="fig-text fig-accent-text">
            .py package
          </text>
          <rect x="18" y="112" width="112" height="52" className="fig-box" />
          <text x="30" y="132" className="fig-text">
            project skills
          </text>
          <text x="30" y="150" className="fig-text">
            markdown
          </text>
          <rect x="216" y="66" width="118" height="58" className="fig-box fig-box-accent" />
          <text x="236" y="90" className="fig-text fig-accent-text">
            kernel
          </text>
          <text x="236" y="108" className="fig-text">
            import
          </text>
          <path d="M134 56 H 212" className="fig-line fig-accent" markerEnd="url(#arrow-c)" />
          <path d="M134 138 H 212" className="fig-line fig-dash" />
          <text x="146" y="158" className="fig-text">
            instructions only
          </text>
          <defs>
            <marker
              id="arrow-c"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8z" className="fig-arrow" />
            </marker>
          </defs>
        </svg>
      )

    case 'daemon':
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="终端断开后守护进程维持会话"
        >
          <rect x="16" y="40" width="86" height="56" className="fig-box" />
          <text x="28" y="62" className="fig-text">
            terminal
          </text>
          <text x="28" y="80" className="fig-text fig-accent-text">
            tty
          </text>
          <path d="M104 68 H 148" className="fig-line fig-dash" />
          <text x="104" y="58" className="fig-text">
            detach
          </text>
          <circle cx="184" cy="68" r="24" className="fig-box fig-box-accent" />
          <text x="172" y="72" className="fig-text fig-accent-text">
            daemon
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path d={`M210 68 H 248`} className="fig-line fig-accent" />
              <rect x="252" y={30 + i * 34} width="88" height="24" className="fig-box" />
              <text x="262" y={46 + i * 34} className="fig-text">
                session {i + 1}
              </text>
            </g>
          ))}
          <path d="M184 92 V 138 H 84" className="fig-line fig-dash" />
          <text x="96" y="156" className="fig-text">
            attach again
          </text>
        </svg>
      )

    case 'comms':
      return (
        <svg viewBox="0 0 360 190" className="fig" role="img" aria-label="智能体之间直接交换消息">
          <rect x="18" y="62" width="92" height="48" className="fig-box fig-box-accent" />
          <text x="36" y="90" className="fig-text fig-accent-text">
            agent a
          </text>
          <rect x="250" y="62" width="92" height="48" className="fig-box" />
          <text x="268" y="90" className="fig-text">
            agent b
          </text>
          <path d="M114 76 H 246" className="fig-line fig-accent" markerEnd="url(#arrow-d)" />
          <path d="M246 100 H 114" className="fig-line" markerEnd="url(#arrow-e)" />
          <text x="150" y="68" className="fig-text">
            message
          </text>
          <text x="150" y="118" className="fig-text">
            steer
          </text>
          <rect x="132" y="132" width="96" height="26" className="fig-box" />
          <text x="146" y="149" className="fig-text">
            no user relay
          </text>
          <defs>
            <marker
              id="arrow-d"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8z" className="fig-arrow" />
            </marker>
            <marker
              id="arrow-e"
              viewBox="0 0 8 8"
              refX="1"
              refY="4"
              markerWidth="5"
              markerHeight="5"
              orient="auto"
            >
              <path d="M8 0 L0 4 L8 8z" className="fig-arrow" />
            </marker>
          </defs>
        </svg>
      )

    default:
      return (
        <svg
          viewBox="0 0 360 190"
          className="fig"
          role="img"
          aria-label="长期任务中的压缩、目标与心跳"
        >
          <line x1="20" y1="96" x2="340" y2="96" className="fig-line" />
          <rect x="34" y="86" width="52" height="20" className="fig-box" />
          <text x="40" y="100" className="fig-text">
            compact
          </text>
          <rect x="128" y="86" width="52" height="20" className="fig-box" />
          <text x="134" y="100" className="fig-text">
            compact
          </text>
          <circle cx="220" cy="96" r="6" className="fig-dot-accent" />
          <text x="204" y="78" className="fig-text fig-accent-text">
            goal
          </text>
          <path d="M220 96 V 64" className="fig-line fig-accent" />
          {[250, 272, 294, 316].map((x) => (
            <path key={x} d={`M${x} 104 V 88`} className="fig-line fig-accent" />
          ))}
          <text x="250" y="124" className="fig-text">
            heartbeat
          </text>
          <path d="M20 150 H 340" className="fig-line fig-dash" />
          <text x="20" y="170" className="fig-text">
            turn · session · terminal
          </text>
        </svg>
      )
  }
}

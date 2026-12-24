<p align="center">
  <a href="https://primeintellect.ai">
    <picture>
      <source media="(prefers-color-scheme: light)" srcset="https://github.com/user-attachments/assets/40c36e38-c5bd-4c5a-9cb3-f7b902cd155d">
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/user-attachments/assets/6414bc9b-126b-41ca-9307-9e982430cde8">
      <img alt="Prime Intellect" src="https://github.com/user-attachments/assets/6414bc9b-126b-41ca-9307-9e982430cde8" width="312" style="max-width: 100%;">
    </picture>
  </a>
</p>

<h3 align="center">
Prime Agent：一个自我改进的 RLM 智能体
</h3>

<p align="center">
  <a href="#安装">文档</a> &bull;
  <a href="https://github.com/PrimeIntellect-ai/verifiers">Verifiers</a> &bull;
  <a href="https://github.com/PrimeIntellect-ai/prime-rl">PRIME-RL</a>
</p>

<p align="center">
  <a href="https://github.com/PrimeIntellect-ai/prime-agent/actions/workflows/ci.yml">
    <img src="https://github.com/PrimeIntellect-ai/prime-agent/actions/workflows/ci.yml/badge.svg" alt="CI" />
  </a>
  <a href="https://arxiv.org/abs/2608.23552">
    <img src="https://img.shields.io/badge/arXiv-2608.23552-b31b1b.svg" alt="arXiv" />
  </a>
</p>

<p align="center">
  <a href="https://trendshift.io/repositories/104249?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-104249" target="_blank" rel="noopener noreferrer">
    <img src="https://trendshift.io/api/badge/repositories/104249" alt="PrimeIntellect-ai%2Fprime-agent | Trendshift" width="250" height="55" />
  </a>
</p>

Prime Agent 是一个面向通用与长期任务的开源编码与研究智能体。它围绕两个核心抽象设计：

- **[递归语言模型（Recursive Language Model，RLM）](https://www.primeintellect.ai/blog/rlm)** 把上下文当作变量（_提示词即变量_），把递归子智能体这样的工具当作函数调用（_程序化工具／子智能体调用_），它们都运行在一个持久的 REPL 中。
- **[持续框架（Continual Harness）](https://arxiv.org/abs/2605.09998)** 把补充提示词、记忆、技能描述和可复用的子智能体规范存储为持久状态，Prime Agent 可以通过小规模、有证据支撑的更新来改进它们，默认只在当前会话内生效。

## 安装

使用一条命令安装最新的稳定版本：

```bash
curl -fsSL https://app.primeintellect.ai/prime-agent/install.sh | sh
```

在 Windows 上，通过 PowerShell 安装：

```powershell
irm https://app.primeintellect.ai/prime-agent/install.ps1 | iex
```

Windows 安装程序会下载最新的稳定版 Windows x64 构建，并在安装前校验其校验和。

## 为什么选择 Prime Agent

Prime Agent 把持久的 Python 控制环境与持久的框架状态结合起来，让有用的工作上下文和可复用的操作模式能够超越单个聊天窗口而存在。

- **一切都是程序化的：** 持久 Python REPL 是内置的模型工具；文件操作、shell 命令、工具调用、子智能体和上下文管理都通过代码完成。
- **子智能体是内置的：** `rlm.spawn(...)` 会为并行或后台工作生成真实的子智能体，并以程序化方式返回结果。
- **框架可以自我改进：** `/refine` 审查当前轨迹，并能对补充的框架状态应用小规模、有证据支撑的更新。它绝不重写不可变的基础系统提示词，记录的快照支持回滚。
- **技能可以是可执行的：** 用户配置中的 Python 技能会被导入内核；项目内的技能提供 Markdown 指令，不会自动执行代码。
- **会话在后台运行：** 由守护进程支撑的智能体在终端断开后仍会继续运行，之后可以重新挂接。
- **智能体之间直接通信：** 正在运行的智能体可以互相发送消息、彼此编排，无需把所有信息都经由用户中转。
- **长期任务持续推进：** 自动压缩、持久目标、心跳、定时调度、自主模式和保留的子智能体，让进度跨越轮次与终端会话延续。

## 快速开始

在你希望 Prime Agent 工作的项目或目录中启动它：

```bash
cd /path/to/project
prime-agent
```

首次启动时，运行 `/login` 选择一个订阅或 API 密钥提供商。Prime Agent 会在当前目录中工作，并可以在其中运行命令、修改文件。请使用一次性克隆、干净的 worktree，或其他你可以检查和还原的检查点。

> [!WARNING]
> Prime Agent 会以你的用户权限执行模型生成的 Python 和项目命令。它的 worker 与内核进程改善了生命周期隔离与恢复能力，但它们**并非**安全沙箱。请审查变更，并且只使用可信的项目、指令与技能。请在外部沙箱或受限环境中运行不受信任的代码或指令。

常用命令：

```bash
prime-agent agents                   # 浏览正在运行、空闲和已保存的会话
prime-agent attach <agent>           # 重新挂接到正在运行的会话
prime-agent --resume [path|id]       # 浏览会话或直接恢复其中一个
prime-agent status                   # 检查后台服务状态
prime-agent doctor [--fix]           # 检查或修复后台服务
prime-agent update [--force]         # 更新 Prime Agent
prime-agent shutdown [--force]       # 停止所有智能体、worker 和后台服务
```

## 为长期运行的工作而生

Prime Agent 为长期运行的工作而生，尤其适用于研究中的评估。这些能力在 TUI 中可用，在自主运行时同样可用。

- **持续框架：** `/refine` 可以把聚焦、可审查的经验持久化为补充提示词、记忆、可复用的技能描述或子智能体规范，并保留改进历史。它不会取代对新可执行技能的打包与审查。
- **智能体之间的直接通信：** 正在运行的智能体与保留的子智能体可以互相发现、交换消息，并引导进行中的工作。
- **基于守护进程的连续性：** 活动会话、Python REPL 状态、定时调度和子智能体在终端断开后继续运行，之后可以重新挂接。
- **心跳与定时调度：** `/heartbeat`、`rlm_heartbeat` 和 `prime-agent schedule` 可以按周期或在指定时间重新进入会话。
- **持久目标：** `/goal` 让一个目标及其进度在多轮对话中保持有效，直到完成、暂停或清除。
- **有边界的自主模式：** `/autonomous` 在配置好的轮次、token 与时间预算内继续运行，并可执行用户定义的质量门。通过质量门只表示该门所验证的内容通过；达到限制并不代表任务成功。

## 参与贡献

从 GitHub Discussion 开始：[一般问题](https://github.com/PrimeIntellect-ai/prime-agent/discussions/categories/general)、[缺陷报告](https://github.com/PrimeIntellect-ai/prime-agent/discussions/categories/bug-reports)和[功能请求](https://github.com/PrimeIntellect-ai/prime-agent/discussions/categories/feature-requests)。维护者会把已接受的工作提升为 Issue，pull request 由维护者与受信任的贡献者评审。

## 许可证

Prime Agent 完全开源，基于 [MIT 许可证](LICENSE) 发布。

## 引用

如果你在研究中使用这套代码库，请引用 Prime Agent：

```bibtex
@article{karten2026prime,
  title={Prime Agent: A Self-Improving RLM Harness},
  author={Karten, Seth and Zhang, Alex L. and Thomas, Kevin and Müller, Sebastian and Bakouch, Elie and Auras, Daniel and Senghaas, Mika and Obeid, Fares and Dunas, Konstantin and Hagemann, Johannes and Jaghouar, Sami},
  journal={arXiv preprint arXiv:2608.23552},
  year={2026}
}
```

见 [https://arxiv.org/abs/2608.23552](https://arxiv.org/abs/2608.23552)。

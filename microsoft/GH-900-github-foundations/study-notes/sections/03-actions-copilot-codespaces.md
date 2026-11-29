# 03. Apply Modern Development Practices

**Exam Weight:** Domain 4 (10–15%)

---

## 1. GitHub Actions (CI/CD & Workflow Automation)

Workflows are YAML files stored in **`.github/workflows/<name>.yml`**.

| Concept | Definition |
| :--- | :--- |
| **Event (`on:`)** | Trigger that starts the workflow (`push`, `pull_request`, `workflow_dispatch` for manual runs, `schedule` cron, `issues`) |
| **Workflow** | Automated process defined in YAML containing one or more jobs |
| **Job** | Set of steps executing on the same **runner** (jobs run in parallel by default unless `needs:` is set) |
| **Step** | Individual task inside a job: either a shell command (`run:`) or a reusable action (`uses: actions/checkout@v4`) |
| **Runner** | Server executing the job: **GitHub-hosted** (Ubuntu, Windows, macOS) or **Self-hosted** (custom hardware/network) |
| **Secrets & Vars** | Encrypted values stored at Repo, Environment, or Org level (`${{ secrets.API_KEY }}`); masked in logs |

---

## 2. GitHub Copilot

AI pair programmer providing inline code completions, chat, pull request summaries, CLI assistance, and autonomous coding agents.

### Copilot Features (2026 Syllabus)
- **Inline Completions & Next Edit Suggestions**: Context-aware code generation in VS Code, Visual Studio, JetBrains, Neovim, and GitHub.com.
- **Copilot Chat & Agent Mode**: Multi-file editing, terminal command execution, test iteration, and error self-healing inside the IDE or via **Copilot Coding Agent** on GitHub Issues/PRs.
- **Multi-Model Support**: Switch between supported foundation models (OpenAI GPT, Anthropic Claude, Google Gemini) depending on task needs.

### Copilot Plan Comparison
| Plan | Target Audience | Key Capabilities & Governance |
| :--- | :--- | :--- |
| **Copilot Free / Pro (Individual)** | Solo developers | IDE completions, chat, Agent Mode, monthly usage limits (Free) or unlimited (Pro) |
| **Copilot Business** | Organizations & teams | Org-wide seat management, **IP indemnity**, **no training on your code**, content exclusions (`.copilotignore`-style policies), public code filter |
| **Copilot Enterprise** | Large enterprises (GHE Cloud) | Everything in Business + **custom knowledge bases** indexed from private org repos, PR diff summaries on GitHub.com, Copilot in GitHub.com chat |

---

## 3. GitHub Codespaces vs `github.dev`

| Feature | GitHub Codespaces | `github.dev` (Web Editor) |
| :--- | :--- | :--- |
| **What It Is** | Full cloud-hosted VM + Docker dev environment | Lightweight in-browser VS Code editor (press `.` on any GitHub repo) |
| **Compute & Terminal** | **Full Linux VM** with integrated terminal, debugging, port forwarding, and test execution | **No compute / no terminal** — runs purely in your browser |
| **Customization** | Configured via **`.devcontainer/devcontainer.json`** (Docker image, VS Code extensions, `postCreateCommand`) | Basic VS Code web extensions only |
| **Cost** | Free monthly core-hours quota, then billed per vCPU-hour + storage | **Always free** |
| **Best Use Case** | Full-stack development, running builds/tests, standardized onboarding | Quick markdown/docs edits, browsing code, small single-file fixes |

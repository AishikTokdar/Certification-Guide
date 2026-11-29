# 01. Understand Git and GitHub Basics

**Exam Weight:** Domain 1 (25–30%)

---

## 1. Version Control, Git vs GitHub

- **Distributed Version Control (DVCS)**: Every developer's local clone contains the **full repository history**, enabling offline commits, branching, and fast local diffs.
- **Git**: The open-source distributed version control CLI tool created by Linus Torvalds (runs locally).
- **GitHub**: The cloud-hosted collaboration platform built around Git, adding Pull Requests, Issues, Actions, Projects, Codespaces, Copilot, and security scanning.

### Essential Git Workflow & Commands
Adapted from [mkennten/GH-900-Files](https://github.com/mkennten/GH-900-Files) (MIT License):

| Command | Purpose |
| :--- | :--- |
| `git config --global user.name "..."` | Set global author name for commits |
| `git init` / `git clone <url>` | Initialize local repo or clone remote repo with full history |
| `git status` | Inspect working tree and staging area state |
| `git add <file>` / `git add .` | Stage changes for the next commit |
| `git commit -m "message"` | Record staged snapshot to local repository history |
| `git switch -c <branch>` / `git checkout -b <branch>` | Create and switch to a new branch |
| `git fetch` vs `git pull` | `fetch` downloads remote refs without merging; `pull` = `fetch` + `merge` |
| `git push -u origin <branch>` | Push local branch commits to remote and set upstream tracking |
| `git stash` / `git stash pop` | Temporarily shelve uncommitted changes |
| `git revert <sha>` vs `git reset` | `revert` creates a new safe undo commit (use on shared branches); `reset` rewrites history |

---

## 2. GitHub Flow

1. **Create a branch** from `main` (keep `main` always deployable).
2. **Make commits** on the feature branch.
3. **Open a Pull Request (PR)** early to invite feedback, run CI checks, and review diffs.
4. **Discuss and review** code; push follow-up commits.
5. **Merge** into `main` (and delete the feature branch).
6. **Deploy** (often automated via GitHub Actions).

---

## 3. Accounts, Plans, and Clients

| Tier | Key Characteristics |
| :--- | :--- |
| **Personal Account (Free / Pro)** | Individual identity; unlimited public/private repos; Pro adds advanced insights, protected branches on private repos, more Codespaces/Actions minutes |
| **GitHub Team** | Shared organization workspace, team permissions, `CODEOWNERS`, required reviewers on private repos |
| **GitHub Enterprise (Cloud / Server)** | SAML SSO, **Enterprise Managed Users (EMUs)**, audit log streaming, GitHub Advanced Security, **Internal** repository visibility |

- **GitHub Desktop**: GUI client for Windows/macOS for visual diffs, commits, branching, and PR creation without CLI.
- **GitHub Mobile**: iOS/Android app for triaging notifications, reviewing/merging PRs, managing issues, and approving Actions deployments on the go.

---

## 4. Markdown on GitHub (GFM)

- Headings (`#`, `##`), bold (`**text**`), italic (`*text*`), inline code (`` `code` ``), fenced code blocks (```` ```python ````).
- **Task lists** in Issues/PRs: `- [ ] Task` and `- [x] Done` (tracks completion progress automatically).
- **Mentions & References**: `@username`, `@org/team`, `#123` (auto-links Issue/PR), `Fixes #123` / `Closes #123` (auto-closes issue when PR merges to default branch).
- **Relative links** inside repos (linking to repo files like `docs/guide.md`) and **Alerts** (`> [!NOTE]`, `> [!WARNING]`).

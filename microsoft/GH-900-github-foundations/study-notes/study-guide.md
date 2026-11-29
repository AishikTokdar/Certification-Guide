# Exam GH-900: GitHub Foundations — Complete Study Guide

A consolidated single-file reference covering all 7 GH-900 exam domains, Git commands, GitHub Flow, Copilot, Codespaces, Security/Admin, and top exam traps. For modular deep dives, see [`sections/`](README.md).

---

## Exam Domains Summary

| Domain | Weight | Core Topics |
| :--- | :---: | :--- |
| **1. Understand Git and GitHub basics** | 25–30% | DVCS, Git CLI, GitHub Flow, Markdown, Accounts/Orgs/Enterprise, Desktop & Mobile |
| **2. Work with GitHub repositories** | 10–15% | `README`, `LICENSE`, `CONTRIBUTING`, `CODEOWNERS`, Templates, Branches, Insights |
| **3. Collaborate using GitHub** | 10–15% | Issues, Pull Requests, Discussions, Linking (`Fixes #`), Notifications, Gists, Wikis, Pages |
| **4. Apply modern development practices** | 10–15% | GitHub Actions, Copilot (Plans & Agent Mode), Codespaces (`.devcontainer`) vs `github.dev` |
| **5. Manage projects with GitHub** | 5–10% | Projects (Table, Board, Roadmap), Labels, Milestones, Saved Replies, Project Insights |
| **6. Understand privacy, security, and admin** | 10–15% | 2FA/Passkeys, Repo Roles (`Read`–`Admin`), EMUs, Branch Protection, Dependabot, Secret/Code Scanning |
| **7. Explore the GitHub community** | 5–10% | Open Source, InnerSource, GitHub Sponsors, Marketplace, Forks vs Templates |

---

## Quick-Fire Decision Matrix

| Scenario Requirement | Best GitHub Feature |
| :--- | :--- |
| Contribute to a public repo where you lack write access | **Fork** -> branch -> Pull Request |
| Start a new project from a clean boilerplate without commit history | **Repository Template** ("Use this template") |
| Open-ended Q&A, ideas, or RFCs (not actionable bugs/tasks) | **GitHub Discussions** |
| Automatically close Issue #55 when PR merges to `main` | Add **`Closes #55`** or **`Fixes #55`** in PR description |
| Automatically assign specific reviewers when `docs/` files change | **`CODEOWNERS`** file + Branch Protection rule |
| Share a quick single-file code snippet (public or unlisted URL) | **GitHub Gist** |
| Edit a typo in a Markdown file directly in browser with zero VM | **`github.dev`** (press `.` on repo) |
| Full cloud Linux dev environment with terminal, Docker, and tests | **GitHub Codespaces** (`.devcontainer/devcontainer.json`) |
| Prevent engineers from pushing API keys to GitHub | **Secret Scanning with Push Protection** |
| Automatically open PRs to update vulnerable npm/pip dependencies | **Dependabot Security Updates** |
| Restrict enterprise users from contributing to external public repos | **Enterprise Managed Users (EMUs)** |
| Allow non-coding PMs to label/close issues without pushing code | **`Triage`** repository role |
| Apply open-source workflows privately inside a company | **InnerSource** + **Internal** repository visibility |

---

## Top GH-900 Exam Traps

1. **Secret Gists are NOT private**: Anyone who has the Secret Gist URL can view it (it is only hidden from public search/profile).
2. **`github.dev` has NO terminal/compute**: You cannot run builds, servers, or unit tests in `github.dev` — use **GitHub Codespaces** for that.
3. **Fork vs Template**: A **Fork** keeps full commit history and links upstream; a **Template** creates a fresh repo with a single initial commit.
4. **Stars vs Watching**: **Starring** bookmarks a repo; **Watching** controls whether you receive notifications.
5. **Triage vs Maintain**: **`Triage`** manages issues/PRs without code write access; **`Maintain`** manages repo settings/branches without destructive delete/admin rights.
6. **Git `fetch` vs `pull`**: `git fetch` downloads remote changes *without* modifying your local working branch; `git pull` runs `fetch` + `merge`.

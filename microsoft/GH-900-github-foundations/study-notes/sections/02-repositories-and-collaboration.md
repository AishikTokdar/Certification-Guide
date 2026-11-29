# 02. Work with GitHub Repositories and Collaborate Using GitHub

**Exam Weight:** Domain 2 (10–15%) + Domain 3 (10–15%)

---

## 1. Key Repository & Community Health Files

| File | Purpose |
| :--- | :--- |
| `README.md` | Project overview, setup instructions, usage examples (rendered on repo home page) |
| `LICENSE` | Open-source license (MIT, Apache 2.0, GPLv3) defining reuse/distribution rights |
| `CONTRIBUTING.md` | Guidelines for reporting bugs, branch naming, and submitting PRs |
| `CODE_OF_CONDUCT.md` | Community behavior standards and enforcement contact |
| `CODEOWNERS` | Automatically assigns required reviewers for specific file paths/directories |
| `SECURITY.md` | Instructions for privately reporting security vulnerabilities |
| `.gitignore` | Specifies untracked files/directories Git should ignore (e.g., `node_modules/`, `.env`) |
| `.github/ISSUE_TEMPLATE/` | YAML/Markdown forms standardizing bug reports and feature requests |
| `.github/PULL_REQUEST_TEMPLATE.md` | Checklist pre-populated in every new PR description |

- **`.github` repository** (organization-level): Place default community health files (`CONTRIBUTING.md`, `SECURITY.md`, issue templates) here to apply across all repositories in the organization that lack their own.

---

## 2. Repository Templates, Branches, and Insights

- **Repository Template**: Check "Template repository" in settings to let users click **"Use this template"** — creates a **new repository with a clean single-commit history** (unlike **Forking**, which preserves full commit history and links upstream for PRs).
- **Repository Insights**:
  - **Pulse**: Recent PRs, issues, and commit activity.
  - **Contributors / Commits / Code frequency**: Activity trends over time.
  - **Dependency Graph**: Inspects manifest/lockfiles (`package.json`, `requirements.txt`) to list dependencies and dependents.
  - **Community Standards**: Checklist verifying `README`, `LICENSE`, `CONTRIBUTING`, `CODE_OF_CONDUCT`, `SECURITY`, and templates.
  - **Traffic**: Views, clones, and referring sites (14-day window).
- **Stars**: Bookmark repositories and signal popularity/discovery (watching controls notifications, starring does not).

---

## 3. Issues, Pull Requests, and Discussions

| Tool | Best Used For |
| :--- | :--- |
| **GitHub Issues** | Actionable work items: bugs, feature requests, tasks with assignees, labels, milestones |
| **Pull Requests (PRs)** | Proposing, reviewing, testing, and merging code changes (`Draft PR` = work in progress, cannot be merged yet; `Ready for review` unlocks merge) |
| **GitHub Discussions** | Open-ended Q&A, brainstorming, RFCs, and announcements that are **not** actionable tasks (keeps Issues clean; answers can be marked as accepted) |

- **PR Merge Methods**:
  - **Create a merge commit**: Preserves all branch commits + creates a merge commit.
  - **Squash and merge**: Combines all PR commits into a single clean commit on `main`.
  - **Rebase and merge**: Replays PR commits linearly on top of `main` without a merge commit.
- **Linking PRs to Issues**: Use keywords **`Fixes #42`**, **`Closes #42`**, or **`Resolves #42`** in the PR description/commit to automatically close Issue `#42` upon merge into the default branch.

---

## 4. Notifications, Gists, Wikis, and GitHub Pages

- **Notifications**: Configure via **Participating** (mentioned/assigned) vs **Watching** (all activity, custom events like Releases only). Filter in inbox with `is:unread`, `reason:mention`, `repo:owner/name`.
- **GitHub Gists**: Lightweight Git repositories for sharing single code snippets, logs, or config files (**Public** or **Secret** — note: Secret Gists are unlisted, *not* private; anyone with the URL can view).
- **GitHub Wikis**: Multi-page documentation attached to a repository (editable via web UI or cloned as `<repo>.wiki.git`).
- **GitHub Pages**: Free static website hosting directly from a repository branch or GitHub Actions workflow (`https://<user>.github.io/<repo>`), supporting HTML/CSS/JS and Jekyll.

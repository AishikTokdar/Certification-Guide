# 05. Understand Privacy, Security, and Administration

**Exam Weight:** Domain 6 (10–15%)

---

## 1. Account Security & Authentication

- **Two-Factor Authentication (2FA)**: Mandatory for active contributors on GitHub.com. Supports **Passkeys** (WebAuthn/biometric, phishing-resistant), **Security Keys** (FIDO2/YubiKey), **TOTP Authenticator Apps**, and **GitHub Mobile**; SMS is discouraged/deprecated in favor of stronger methods.
- **Personal Access Tokens (PATs)**:
  - **Fine-grained PATs** (recommended): Scoped to specific repositories, minimal permissions, mandatory expiration.
  - **Classic PATs**: Broad account-wide scopes (`repo`, `workflow`).
- **SSH Keys**: Public/private key pairs for passwordless Git CLI push/pull.

---

## 2. Repository Visibility & Roles

### Repository Visibility
- **Public**: Visible to everyone on the internet.
- **Private**: Accessible only to explicitly invited users/teams.
- **Internal** *(GitHub Enterprise only)*: Visible to all enterprise members (enables **InnerSource**), hidden from the public.

### Repository Permission Roles (Least Privilege)
| Role | Capabilities |
| :--- | :--- |
| **Read** | View code, clone, open issues/discussions |
| **Triage** | Manage issues and PRs (labels, milestones, close) **without** write access to code |
| **Write** | Push branches, merge PRs, create tags/releases |
| **Maintain** | Manage repo settings, branch rules, and Insights **without** destructive actions (cannot delete repo) |
| **Admin** | Full control: delete/transfer repo, manage collaborators, webhooks, and security settings |

---

## 3. Organization Governance, EMUs, and Branch Protection

- **Organization Roles**: **Owner** (full admin/billing), **Member** (standard user; can belong to nested **Teams**), **Outside Collaborator** (access only to specific repos), **Moderator**, **Billing Manager**.
- **Teams**: Group members for `@org/team-name` mentions, `CODEOWNERS` reviews, and bulk repository permission assignment.
- **Enterprise Managed Users (EMUs)**: Enterprise accounts provisioned and authenticated **exclusively** via the company's Identity Provider (Okta, Microsoft Entra ID) via SCIM/OIDC. EMUs cannot contribute to public repositories outside the enterprise, preventing data exfiltration.
- **Organization-Wide Copilot Policy Management**: Org owners/enterprise admins enforce whether Copilot is enabled per team/repo, block suggestions matching public code, and configure content exclusions.
- **Branch Protection Rules / Rulesets**:
  - Require a **Pull Request** before merging to `main`.
  - Require **N approvals** and/or **`CODEOWNERS`** review.
  - Require **status checks** (CI/Actions) to pass before merging.
  - Block force pushes (`git push --force`) and branch deletion; optionally **include administrators**.

---

## 4. Supply Chain & Code Security Features

- **Dependabot Alerts**: Notifies when a dependency in your Dependency Graph has a known CVE.
- **Dependabot Security Updates / Version Updates**: Automatically opens PRs to bump vulnerable or outdated packages.
- **Secret Scanning & Push Protection**: Scans repos for leaked tokens/API keys and **Push Protection** blocks `git push` before a secret ever reaches the remote repository.
- **Code Scanning (CodeQL)**: Semantic static analysis (SAST) via GitHub Actions to detect vulnerabilities (SQLi, XSS) in PRs.
- **Security Overview**: Org-level dashboard summarizing Dependabot, Secret Scanning, and Code Scanning alerts across all repos.

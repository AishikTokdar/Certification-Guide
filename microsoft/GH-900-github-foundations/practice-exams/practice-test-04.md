# GH-900 Practice Exam 4

Source: Structured from [`03_MS_GH-900_Practice_Question_Bank.pdf`](../pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (293-question GH-900 bank).

1. **[Single choice]** What should a developer check to understand charges for Copilot model and agent usage?
    - A.   The current Copilot plan and AI credit usage details
    - B.   Repository star count
    - C.   Git LFS bandwidth only
    - D.   The number of open issues

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Copilot usage-based billing and model costs depend on the plan; consult the current AI credit documentation rather than memorizing older premium-request allowances.
    </details>

2. **[Single choice]** An org wants to limit codespace machine sizes and idle time. Where?
    - A.   Dependabot
    - B.   Organisation Codespaces policies
    - C.   Repo wiki
    - D.   User dotfiles

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Admins set machine types, idle timeout and retention.
    </details>

3. **[Single choice]** Who is billed for a codespace by default when created from an org repo with org billing enabled?
    - A.   The organisation
    - B.   GitHub
    - C.   The user
    - D.   The repo

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Owners choose who pays.
    </details>

4. **[Single choice]** Evaluate: (1) Copilot Enterprise requires Enterprise Cloud. (2) Copilot is available on Enterprise Server. (3) Business and Enterprise do not train on your data. Which are TRUE?
    - A.   All three
    - B.   1 and 3
    - C.   1 and 2
    - D.   2 and 3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Copilot Enterprise requires Enterprise Cloud; Copilot Business/Enterprise data is not used for model training under the applicable terms.
    </details>

5. **[Single choice]** Evaluate: (1) Fork PR workflows get repository secrets by default. (2) Workflows from forks run with a read-only token and no secrets by default. (3) First-time contributor runs may need approval. Which are TRUE?
    - A.   1 and 3
    - B.   All three
    - C.   2 and 3
    - D.   1 only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: This protects secrets from untrusted code.
    </details>

6. **[Ordering / matching]** Order for a safe production deploy using environments: (a) job waits for reviewer approval (b) workflow triggered by push to main (c) deployment job targets the production environment (d) deployment runs

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: b, c, a, d
      <br>Explanation: Trigger, reference environment, protection rule pauses for approval, then run.
    </details>

7. **[Ordering / matching]** Match: (1) github.dev (2) Codespaces (3) GitHub Desktop with (a) browser editor with no terminal (b) full cloud dev environment (c) local GUI Git client

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: 1-a, 2-b, 3-c
      <br>Explanation: Frequent matching item.
    </details>

8. **[Single choice]** An enterprise wants Copilot to block suggestions matching public code. Where should administrators configure this?
    - A.   Organisation or enterprise Copilot policies
    - B.   Branch protection
    - C.   Repo Pages settings
    - D.   Dependabot settings

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Admins set the public-code matching policy centrally.
    </details>

9. **[Single choice]** A student club uses personal Free accounts to create Codespaces. How is usage covered?
    - A.   Never available on Free
    - B.   A monthly free quota for personal accounts, then billing or a stop if limits apply
    - C.   Unlimited free
    - D.   Only Enterprise

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Personal accounts get a free monthly allowance.
    </details>

10. **[Single choice]** How do jobs in a workflow run by default?
    - A.   Only on self-hosted runners
    - B.   Only manually
    - C.   In sequence
    - D.   In parallel

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Use needs: for ordering.
    </details>

11. **[Single choice]** A team stores a Codespaces secret for a repository. How does a compatible codespace access the secret?
    - A.   As a public README entry
    - B.   As a tracked file in every commit
    - C.   As an injected environment variable
    - D.   As a Git tag

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Codespaces secrets are provided to the environment without committing the values to source control.
    </details>

12. **[Single choice]** A project needs to preserve a test report produced by a workflow after the runner finishes. What should the workflow upload?
    - A.   A dependency cache only
    - B.   An artifact
    - C.   A secret
    - D.   A repository topic

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Artifacts retain workflow outputs; caches are intended to speed future jobs.
    </details>

13. **[Single choice]** A developer asks Copilot to produce a database query. What should happen before merging it?
    - A.   Disable the test suite
    - B.   Automatically grant Copilot admin access
    - C.   Review and test the query, including correctness and security
    - D.   Assume generated code is always correct

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Copilot output requires human validation and testing.
    </details>

14. **[Single choice]** A workflow needs to run several shell commands on one runner as a unit. What contains the ordered steps?
    - A.   An organization team
    - B.   A job
    - C.   An issue label
    - D.   A repository topic

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: A job executes steps on a runner; a workflow may contain multiple jobs. Domain 5: Project Management 5-10%
    </details>

15. **[Single choice]** Which three layouts exist in GitHub Projects?
    - A.   Table, Board, Roadmap
    - B.   Backlog, Sprint, Release
    - C.   List, Grid, Map
    - D.   Kanban, Gantt, Scrum

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Table, Board (Kanban) and Roadmap (timeline).
    </details>

16. **[Single choice]** Which layout shows items on a timeline?
    - A.   Roadmap
    - B.   Board
    - C.   None
    - D.   Table

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Roadmap uses date or iteration fields.
    </details>

17. **[Single choice]** Which field type models sprints?
    - A.   Assignee
    - B.   Milestone
    - C.   Iteration
    - D.   Label

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Iteration fields define repeating time boxes.
    </details>

18. **[Single choice]** How do Projects and milestones differ?
    - A.   Both per repo
    - B.   Milestones span repos
    - C.   Projects can span multiple repos; milestones are per repo
    - D.   Both span orgs

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Common exam contrast.
    </details>

19. **[Single choice]** Which feature automatically sets Status to Done when an item is closed?
    - A.   Stars
    - B.   Dependabot
    - C.   Built-in project workflows
    - D.   CODEOWNERS

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Workflows automate status, adding and archiving.
    </details>

20. **[Single choice]** Where can you see burn-up and status charts?
    - A.   Repo Insights, Traffic
    - B.   Pulse
    - C.   Actions
    - D.   Project Insights

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Insights charts are in Projects.
    </details>

21. **[Single choice]** What are draft items?
    - A.   Ideas added to a project without creating an issue
    - B.   Draft wikis
    - C.   Draft PRs
    - D.   Draft releases

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Drafts can later be converted into issues.
    </details>

22. **[Single choice]** Which items can a project contain?
    - A.   Only repos
    - B.   Only issues
    - C.   Only PRs
    - D.   Issues, pull requests and drafts

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: All three.
    </details>

23. **[Single choice]** What do labels do?
    - A.   Store files
    - B.   Assign people
    - C.   Schedule work
    - D.   Categorise issues and PRs for filtering

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Labels classify; milestones set goals.
    </details>

24. **[Single choice]** Who can own a project?
    - A.   Only repos
    - B.   Only teams
    - C.   A user or an organisation
    - D.   Only enterprises

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Projects belong to users or orgs and can link repos.
    </details>

25. **[Single choice]** Which feature breaks a large issue into smaller linked issues?
    - A.   Sub-issues
    - B.   Forks
    - C.   Releases
    - D.   Tags

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Sub-issues build a hierarchy.
    </details>

26. **[Single choice]** A project should automatically add new issues labelled "bug" from one repo. Which feature?
    - A.   CODEOWNERS
    - B.   Milestone
    - C.   Dependabot
    - D.   Built-in auto-add workflow with a filter

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Project workflows support filters.
    </details>

27. **[Single choice]** A private project contains issues from a private repo. Who can see those items' details?
    - A.   All GitHub users
    - B.   Everyone in the org
    - C.   Only users who also have access to that repo
    - D.   Anyone with link

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Item content respects repo permissions.
    </details>

28. **[Single choice]** Which Projects role lets someone edit items but not change settings or delete the project?
    - A.   Owner
    - B.   Read
    - C.   Write
    - D.   Admin

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Roles: Read, Write, Admin.
    </details>

29. **[Single choice]** Evaluate: (1) Milestones span repos. (2) Projects span repos. (3) Labels are defined per repository. Which are TRUE?
    - A.   2 and 3
    - B.   1 and 2
    - C.   1 only
    - D.   All three

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Milestones are per repo; org-level default labels can be defined.
    </details>

30. **[Ordering / matching]** Match: (1) Issue types (2) Labels (3) Milestones with (a) goal or due date (b) free-form many-per-issue tags (c) org-defined classification such as Bug or Task

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: 1-c, 2-b, 3-a
      <br>Explanation: Three different organising tools.
    </details>

31. **[Single choice]** A team planning software releases: Best planning tool for sprints with board and timeline views?
    - A.   Gists
    - B.   Wiki
    - C.   Pages
    - D.   GitHub Projects with an iteration field

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Projects supports Board, Table, Roadmap and iterations.
    </details>

32. **[Single choice]** A project manager wants the same project data displayed as separate views for frontend and backend work. Which feature helps?
    - A.   Saved project views with filters
    - B.   Repository archive
    - C.   Separate Git histories
    - D.   Branch protection

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Views can filter and arrange the same underlying project items without duplicating them.
    </details>

33. **[Single choice]** A sprint manager wants to record an estimated effort value on each project item. Which field fits?
    - A.   Release tag
    - B.   Repository visibility
    - C.   Branch name
    - D.   Number custom field

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: A number field records estimates that can be sorted and summarized.
    </details>

34. **[Single choice]** A project board should display cards in columns based on work progress. Which configuration fits?
    - A.   Board layout grouped by Status
    - B.   Roadmap with no dates
    - C.   Repository traffic chart
    - D.   Git blame

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Board grouping by a single-select Status field creates workflow columns.
    </details>

35. **[Single choice]** A team wants to remove completed items from the active project view while retaining their issue history. Which action fits?
    - A.   Delete the repository
    - B.   Archive project items
    - C.   Remove the license
    - D.   Delete all source issues

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Archiving items removes them from active views without deleting the source issue. Domain 6: Privacy, Security and Administration 10-15%
    </details>

36. **[Single choice]** Which is the strongest, phishing-resistant sign-in method?
    - A.   Authenticator code
    - B.   SMS code
    - C.   Password only
    - D.   Passkey or security key

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: FIDO2 credentials resist phishing; SMS is weakest.
    </details>

37. **[Single choice]** What should you do with 2FA recovery codes?
    - A.   Store them safely offline
    - B.   Post in README
    - C.   Email them
    - D.   Delete them

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: They restore access if you lose your device.
    </details>

38. **[Single choice]** Which token can be limited to chosen repos with specific permissions?
    - A.   Fine-grained PAT
    - B.   GITHUB_TOKEN only
    - C.   Classic PAT
    - D.   SSH key

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Fine-grained PATs are preferred and must expire.
    </details>

39. **[Single choice]** Which credential gives read-only (default) SSH access to ONE repository for a server?
    - A.   PAT
    - B.   Passkey
    - C.   SAML
    - D.   Deploy key

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Deploy keys are repo-scoped; write is optional.
    </details>

40. **[Single choice]** Which repository role can manage issues and PRs but cannot push code?
    - A.   Read
    - B.   Write
    - C.   Triage
    - D.   Maintain

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Order: Read, Triage, Write, Maintain, Admin.
    </details>

41. **[Single choice]** Which role manages a repo without sensitive or destructive actions?
    - A.   Admin
    - B.   Maintain
    - C.   Triage
    - D.   Write

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Admin can delete/transfer; Maintain cannot.
    </details>

42. **[Single choice]** Which org role has full administrative rights?
    - A.   Owner
    - B.   Billing manager
    - C.   Member
    - D.   Moderator

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Keep at least two owners.
    </details>

43. **[Single choice]** Contractor needs access to one repo but is not in the org. Role?
    - A.   Outside collaborator
    - B.   Member
    - C.   Billing manager
    - D.   Owner

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Outside collaborators are not org members.
    </details>

44. **[Single choice]** Which setting prevents force pushes and requires reviews on main?
    - A.   Topics
    - B.   Wiki
    - C.   Archive
    - D.   Branch protection rule or ruleset

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Protection can also require checks, signed commits, linear history.
    </details>

45. **[Single choice]** What advantage do rulesets have?
    - A.   Layered, support tags, org-wide, Evaluate mode
    - B.   Are cheaper
    - C.   Replace Git
    - D.   Only for public repos

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Rulesets can be tested before enforcing.
    </details>

46. **[Single choice]** How do you force review by code owners?
    - A.   Pages
    - B.   Branch protection: require review from Code Owners
    - C.   Milestone
    - D.   Labels

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Combine CODEOWNERS with protection.
    </details>

47. **[Single choice]** Which Dependabot feature opens PRs to fix vulnerable dependencies?
    - A.   Security updates
    - B.   Code scanning
    - C.   Alerts
    - D.   Version updates only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Alerts notify; security updates fix; version updates keep current.
    </details>

48. **[Single choice]** Which file configures Dependabot version updates?
    - A.   dependabot.json
    - B.   package.yml
    - C.   .github/dependabot.yml
    - D.   .dependabot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: It lists ecosystems, directories and schedules.
    </details>

49. **[Single choice]** What does secret scanning do?
    - A.   Blocks pushes automatically always
    - B.   Encrypts the repo
    - C.   Scans PRs for style
    - D.   Detects committed credentials and alerts

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Push protection is the part that blocks.
    </details>

50. **[Single choice]** Which feature stops a push containing a detected secret?
    - A.   Secret alert
    - B.   Dependabot
    - C.   CodeQL
    - D.   Push protection

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Prevention vs detection.
    </details>

51. **[Single choice]** Which tool runs static analysis to find code vulnerabilities?
    - A.   Wiki
    - B.   Code scanning (CodeQL)
    - C.   Dependabot
    - D.   Secret scanning

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: CodeQL runs via Actions.
    </details>

52. **[Single choice]** Where do maintainers privately discuss and fix a vulnerability?
    - A.   Public issue
    - B.   Wiki
    - C.   Repository security advisory
    - D.   Discussion

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Advisories can request a CVE.
    </details>

53. **[Single choice]** Which feature lets researchers report issues privately?
    - A.   Private vulnerability reporting
    - B.   Pages
    - C.   Gists
    - D.   Public issues

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Pair it with SECURITY.md.
    </details>

54. **[Single choice]** Which enables sign-in through a company identity provider for an org?
    - A.   Free plan 2FA
    - B.   Deploy key
    - C.   SAML SSO (Enterprise Cloud)
    - D.   Pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: SAML SSO needs Enterprise Cloud.
    </details>

55. **[Single choice]** After enabling SAML SSO, what must users do with existing PATs and SSH keys to access org resources?
    - A.   Delete them
    - B.   Authorise them for SSO
    - C.   Rotate daily
    - D.   Nothing

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Credentials must be authorised for the org.
    </details>

56. **[Single choice]** Which feature records org administration and security events?
    - A.   Traffic
    - B.   Pulse
    - C.   Audit log
    - D.   Stars

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Used for compliance.
    </details>

57. **[Single choice]** Which Enterprise Cloud feature restricts access to approved IP ranges?
    - A.   IP allow list
    - B.   Gists
    - C.   Pages
    - D.   Dependabot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Enterprise Cloud feature.
    </details>

58. **[Single choice]** A secret was pushed to a public repo. First action?
    - A.   Delete the file only
    - B.   Archive repo
    - C.   Wait
    - D.   Revoke and rotate the secret

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: History still holds the secret.
    </details>

59. **[Single choice]** Which organization role manages security alerts and security settings across repositories without requiring organization ownership?
    - A.   Billing manager
    - B.   Maintain
    - C.   Triage
    - D.   Security manager

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Security managers can manage security settings and alerts and have read access to organization repositories.
    </details>

60. **[Multiple response]** Which security features are free for PUBLIC repositories? (choose two)
    - A.   Secret scanning
    - B.   EMU
    - C.   SAML SSO
    - D.   Dependabot alerts

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, D
      <br>Explanation: Many security features are free on public repos; SSO and EMU are Enterprise.
    </details>

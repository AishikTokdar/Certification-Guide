# GH-900 Practice Exam 3

Source: Structured from [`03_MS_GH-900_Practice_Question_Bank.pdf`](../pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (293-question GH-900 bank).

1. **[Single choice]** What is the difference between Done and Save in the notifications inbox?
    - A.   Save deletes it
    - B.   Done dismisses a notification; Save keeps it for later
    - C.   Done mutes the repo
    - D.   They are identical

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Saved items stay until you remove them.
    </details>

2. **[Single choice]** A user wants alerts only for releases and security alerts on a repo. Which Watch option?
    - A.   Custom
    - B.   All activity
    - C.   Ignore
    - D.   Participating only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Custom lets you choose event types.
    </details>

3. **[Single choice]** Which is required for a Pages custom domain?
    - A.   Self-hosted runner
    - B.   A paid Copilot plan
    - C.   Configure the domain in Pages settings and the appropriate DNS records
    - D.   Dependabot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Subdomains typically use CNAME; apex domains use supported A/AAAA or ALIAS/ANAME records. A CNAME file is not required for custom Actions publishing.
    </details>

4. **[Single choice]** Evaluate: (1) Pages can serve a PHP backend. (2) Pages can publish from /docs. (3) Pages supports custom domains. Which are TRUE?
    - A.   All three
    - B.   1 and 2
    - C.   1 only
    - D.   2 and 3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Pages is static only.
    </details>

5. **[Single choice]** Evaluate: (1) A draft PR can be merged once checks pass. (2) A draft PR cannot be merged until marked ready. (3) Code owners are requested on draft PRs immediately. Which are TRUE?
    - A.   1 and 3
    - B.   2 only
    - C.   1 only
    - D.   2 and 3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Drafts block merging and defer code-owner requests.
    </details>

6. **[Single choice]** Evaluate: (1) Squash merge keeps all commits. (2) Rebase merge gives linear history. (3) Merge commit preserves branch topology. Which are TRUE?
    - A.   2 and 3
    - B.   1 only
    - C.   All three
    - D.   1 and 2

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Squash condenses commits.
    </details>

7. **[Single choice]** An open-source library wants community voting on a proposed feature. Which tool supports a poll?
    - A.   A tag
    - B.   A Discussions poll
    - C.   A milestone
    - D.   A wiki page

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Discussions supports polls.
    </details>

8. **[Single choice]** GitHub Pages can host which kind of site?
    - A.   Databases
    - B.   Static only
    - C.   Any server-side app
    - D.   Docker services

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Static content only.
    </details>

9. **[Single choice]** Which search finds open issues with nobody assigned?
    - A.   is:open no:assignee
    - B.   open:true -owner
    - C.   state:new assignee:none
    - D.   is:draft

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: no:assignee qualifier.
    </details>

10. **[Single choice]** A support team receives a duplicate bug report. It wants to close the duplicate while pointing readers to the existing issue. What should it do?
    - A.   Reference the original issue and close the duplicate
    - B.   Delete the repository
    - C.   Publish a release
    - D.   Create a new organization

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Linking the canonical issue preserves the context and consolidates discussion.
    </details>

11. **[Single choice]** A repository has a protected default branch that requires pull requests. A developer edits a file in the web interface. Which next step follows the policy?
    - A.   Edit the license only
    - B.   Disable protection
    - C.   Create a secret gist
    - D.   Commit to a new branch and open a pull request

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: A separate branch and pull request let required checks and reviews run before merge.
    </details>

12. **[Single choice]** A contributor wants to find issues labeled help wanted that are still open. Which search qualifier combination is appropriate?
    - A.   is:issue is:open label:"help wanted"
    - B.   type:repository
    - C.   no:label is:closed
    - D.   is:pr is:closed

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Search qualifiers combine issue type, state and label. Domain 4: Modern Development Practices 10-15%
    </details>

13. **[Single choice]** What is GitHub Actions?
    - A.   A hosting plan
    - B.   A code editor
    - C.   A package manager
    - D.   A workflow automation and CI/CD platform built into GitHub

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Event-driven automation defined in YAML.
    </details>

14. **[Single choice]** Where must workflow files be stored?
    - A.   .git/actions/
    - B.   /workflows/
    - C.   /actions.yml
    - D.   .github/workflows/

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Only YAML files in .github/workflows/ are workflows.
    </details>

15. **[Single choice]** Based on this workflow, when does it run? on: [push, pull_request] jobs: build: runs-on: ubuntu-latest steps: - uses: actions/checkout@v4 - run: npm test
    - A.   Only on main
    - B.   Every night
    - C.   Only manually
    - D.   Pushes and default pull request activity types

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: The push event and default pull_request activity types (opened, synchronize, reopened) trigger the workflow unless filtered.
    </details>

16. **[Single choice]** What does cron "0 0 * * *" in schedule mean?
    - A.   Weekly on Sunday
    - B.   Daily at 00:00 UTC
    - C.   Every minute
    - D.   Monthly

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Fields are minute hour day month weekday; schedule uses UTC.
    </details>

17. **[Single choice]** How do you pass an API key to a workflow securely?
    - A.   Hard-code in YAML
    - B.   Put it in README
    - C.   Store as an encrypted secret and use ${{ secrets.NAME }}
    - D.   Commit .env

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Secrets are encrypted and masked in logs.
    </details>

18. **[Multiple response]** Which are valid runner types? (choose two)
    - A.   Self-hosted
    - B.   GitHub-hosted
    - C.   Branch-hosted
    - D.   Marketplace-hosted

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, B
      <br>Explanation: Hosted VMs (Ubuntu, Windows, macOS) or your own machines.
    </details>

19. **[Single choice]** Jobs need access to an internal network and special hardware. Use:
    - A.   Self-hosted runner
    - B.   Gists
    - C.   GitHub-hosted Ubuntu
    - D.   Pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Self-hosted runners run on your infrastructure.
    </details>

20. **[Single choice]** Which key runs one job across many OS/version combinations?
    - A.   needs
    - B.   env
    - C.   strategy.matrix
    - D.   permissions

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Matrix expands a job into multiple runs.
    </details>

21. **[Single choice]** Which workflow feature pauses a deployment until a reviewer approves?
    - A.   Environment protection rules
    - B.   Stars
    - C.   Labels
    - D.   Wikis

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Environments can require reviewers and wait timers. Required reviewers on private/internal repositories require Enterprise; public repositories support the feature on current plans.
    </details>

22. **[Single choice]** What is GITHUB_TOKEN?
    - A.   An automatically issued, repository-scoped token for each job
    - B.   An SSH key
    - C.   A personal access token
    - D.   A deploy key

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: GitHub creates a GITHUB_TOKEN for each job; permissions can be restricted in the workflow.
    </details>

23. **[Single choice]** How does a step use a Marketplace action?
    - A.   uses: owner/action@version
    - B.   import action
    - C.   run: owner/action
    - D.   include: action

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: "uses" references an action; "run" executes shell commands.
    </details>

24. **[Single choice]** Which trigger lets a user start a workflow manually from the UI?
    - A.   workflow_dispatch
    - B.   push
    - C.   schedule
    - D.   release

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: workflow_dispatch adds a Run workflow button.
    </details>

25. **[Single choice]** Where do you read logs of a workflow run?
    - A.   Insights, Traffic
    - B.   Actions tab, open the run, job and step
    - C.   Settings, Pages
    - D.   Wiki

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Each run lists jobs and steps with logs.
    </details>

26. **[Single choice]** Where would a team host a Docker image on GitHub?
    - A.   GitHub Packages container registry (ghcr.io)
    - B.   Gists
    - C.   Wiki
    - D.   Pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Packages supports container images and npm, Maven, NuGet, RubyGems.
    </details>

27. **[Single choice]** Which pair is CI and CD?
    - A.   Build and test every change / automatically deliver validated builds
    - B.   Commit and diff
    - C.   Cost and delivery
    - D.   Code and documentation

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: CI integrates often with automated checks; CD delivers.
    </details>

28. **[Single choice]** Which Copilot plan gives an organisation central policy control and content exclusion?
    - A.   Personal Pro only
    - B.   Copilot Free
    - C.   Copilot Business
    - D.   None

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Business and Enterprise add org management.
    </details>

29. **[Single choice]** Which Copilot plan requires GitHub Enterprise Cloud?
    - A.   Copilot Free
    - B.   Copilot Enterprise
    - C.   Copilot Pro
    - D.   Copilot Business

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Enterprise adds org-specific customisation.
    </details>

30. **[Single choice]** Which Copilot feature takes an assigned issue and opens a PR autonomously?
    - A.   Inline completion
    - B.   Public code filter
    - C.   Slash command /fix
    - D.   Coding agent

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Agent mode works in the IDE; the coding agent works asynchronously on issues.
    </details>

31. **[Single choice]** Which Copilot Chat command generates unit tests for selected code?
    - A.   /tests
    - B.   /explain
    - C.   /doc
    - D.   /fix

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: /explain explains, /fix repairs, /doc documents, /tests writes tests.
    </details>

32. **[Single choice]** Are prompts and code from Copilot Business used to train models?
    - A.   Yes always
    - B.   Only for Free
    - C.   Only for private repos
    - D.   No

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Business and Enterprise data is not used for training.
    </details>

33. **[Single choice]** Admins want to keep certain files out of Copilot context. Use:
    - A.   CODEOWNERS
    - B.   Content exclusion
    - C.   Dependabot
    - D.   Branch protection

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Content exclusion is a Business/Enterprise policy.
    </details>

34. **[Single choice]** Which Copilot Pro-style benefit applies to verified students and teachers?
    - A.   Only Enterprise
    - B.   No access
    - C.   Free access
    - D.   Only Business

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Eligible verified education users may receive a Copilot benefit; eligibility and plan terms change. Check GitHub Education and current Copilot plans.
    </details>

35. **[Single choice]** You need to run and debug code in the browser with a terminal. Use:
    - A.   GitHub Mobile
    - B.   Codespaces
    - C.   Gists
    - D.   github.dev

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: github.dev has no terminal or compute.
    </details>

36. **[Single choice]** Pressing "." on a repo page opens:
    - A.   Codespaces
    - B.   Discussions
    - C.   github.dev web editor
    - D.   Projects

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Same as changing github.com to github.dev.
    </details>

37. **[Single choice]** Which file configures a Codespace?
    - A.   codespace.yml
    - B.   package.json only
    - C.   .devcontainer/devcontainer.json
    - D.   .github/codespaces

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: It defines image, features, extensions, ports, commands.
    </details>

38. **[Single choice]** Which is billed for Codespaces?
    - A.   Only storage
    - B.   Compute (core hours) and storage
    - C.   Only stars
    - D.   Nothing ever

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Personal accounts get a monthly free quota; org usage is billed.
    </details>

39. **[Single choice]** What do prebuilds do?
    - A.   Create pre-built codespaces so they start faster
    - B.   Scan secrets
    - C.   Create releases
    - D.   Delete codespaces

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Prebuilds prepare per branch.
    </details>

40. **[Single choice]** How can developers apply personal shell/editor config to every codespace?
    - A.   Wiki
    - B.   Gist only
    - C.   Dotfiles repository
    - D.   Marketplace

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Dotfiles personalise codespaces.
    </details>

41. **[Single choice]** Which Copilot capability lets users pick between several AI models?
    - A.   Prebuilds
    - B.   Merge queue
    - C.   Multi-model support
    - D.   Dotfiles

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Chat and agent modes support model choice.
    </details>

42. **[Single choice]** Which Copilot capability performs autonomous multi-step edits inside the IDE?
    - A.   Agent mode
    - B.   Gists
    - C.   Wiki
    - D.   Pull request template

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Agent mode iterates, runs tools and terminal commands.
    </details>

43. **[Single choice]** An org owner wants to control who gets Copilot seats and which features are on. Where?
    - A.   Billing manager only
    - B.   Organisation settings, Copilot
    - C.   Repo wiki
    - D.   Dependabot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Seat assignment and policies live there.
    </details>

44. **[Single choice]** An organization needs mandatory human approval before Actions deployments to a private repository. Which plan supports required environment reviewers?
    - A.   GitHub Enterprise
    - B.   GitHub Free
    - C.   GitHub Pro
    - D.   GitHub Team

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Private repository environments are available on paid plans, but required reviewers and wait timers on private repositories require Enterprise.
    </details>

45. **[Single choice]** A first-time contributor's PR workflow does not run automatically. Why?
    - A.   Repository or organization policy may require first-time contributor workflow approval
    - B.   The PR is draft
    - C.   Forks never run workflows
    - D.   Actions is down

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Approval requirements depend on configured fork workflow policies.
    </details>

46. **[Single choice]** This workflow only runs when a push changes files under docs/. Which key does that? on: push: paths: - "docs/**"
    - A.   needs
    - B.   on.schedule
    - C.   on.push.paths
    - D.   on.push.branches

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Path filters limit triggers.
    </details>

47. **[Single choice]** What does this step do? - run: ./deploy.sh if: github.ref == 'refs/heads/main'
    - A.   Runs on every tag
    - B.   Never runs
    - C.   Runs only on the main branch
    - D.   Runs on every branch

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: "if" conditions control step or job execution.
    </details>

48. **[Single choice]** Job "package" must run only after both "build" and "test" succeed. Which key?
    - A.   after: all
    - B.   runs-on: build
    - C.   depends: build,test
    - D.   needs: [build, test]

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Use needs with a list.
    </details>

49. **[Single choice]** This matrix creates how many job runs? strategy: matrix: os: [ubuntu-latest, windows-latest] node: [18, 20]
    - A.   1
    - B.   4
    - C.   6
    - D.   2

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: 2 OS x 2 Node versions = 4.
    </details>

50. **[Single choice]** A secret named DB_PASS exists at repo, environment and org levels with different values. Which does a job using that environment receive?
    - A.   The repo secret
    - B.   The environment secret
    - C.   An error
    - D.   The org secret

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Environment overrides repo, which overrides org.
    </details>

51. **[Single choice]** A workflow only needs to read repo contents. How do you apply least privilege to GITHUB_TOKEN?
    - A.   secrets: none
    - B.   permissions: write-all
    - C.   Use an admin PAT
    - D.   permissions: contents: read

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Declare minimal permissions.
    </details>

52. **[Single choice]** A company wants cloud deployments from Actions without storing long-lived cloud credentials. Best approach?
    - A.   Use a deploy key
    - B.   Store a password secret
    - C.   Make the repo public
    - D.   OIDC to obtain short-lived tokens

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: OpenID Connect issues short-lived credentials.
    </details>

53. **[Single choice]** Which trigger runs a workflow after another workflow completes?
    - A.   workflow_call
    - B.   release
    - C.   schedule
    - D.   workflow_run

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: workflow_call is for reusable workflows.
    </details>

54. **[Single choice]** Several teams want to share one build workflow. Best approach?
    - A.   Copy and paste YAML
    - B.   Reusable workflow called with workflow_call
    - C.   Use Wiki
    - D.   Use Gists

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Maintainability and consistency.
    </details>

55. **[Single choice]** How long are workflow artifacts kept by default?
    - A.   1 day
    - B.   7 days
    - C.   Forever
    - D.   90 days

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Retention is configurable.
    </details>

56. **[Single choice]** Why is a self-hosted runner risky on a public repo?
    - A.   Forked PRs could run untrusted code on your machine
    - B.   They cannot run Linux
    - C.   They cost nothing
    - D.   They block secrets

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Prefer GitHub-hosted for public repos.
    </details>

57. **[Single choice]** An org wants only actions from GitHub and verified creators plus a short allow list. Where?
    - A.   Organisation Settings, Actions policies
    - B.   User profile
    - C.   Repo wiki
    - D.   Dependabot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Org-level Actions permissions.
    </details>

58. **[Single choice]** Which is billed even for public repos because it is not a standard runner?
    - A.   Larger runners
    - B.   Ubuntu standard runner
    - C.   Self-hosted never
    - D.   macOS free tier

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Larger runners are always billed.
    </details>

59. **[Single choice]** You need to cancel an in-progress run when a newer commit arrives on the same branch. Which feature?
    - A.   matrix
    - B.   needs
    - C.   permissions
    - D.   concurrency

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Concurrency groups manage overlapping runs.
    </details>

60. **[Single choice]** A team wants Copilot to follow repo coding conventions. Which file?
    - A.   .github/copilot-instructions.md
    - B.   COPILOT.yml
    - C.   CONTRIBUTING.md only
    - D.   .copilot

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Repository custom instructions.
    </details>

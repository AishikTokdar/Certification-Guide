# GH-900 Practice Exam 5

Source: Structured from [`03_MS_GH-900_Practice_Question_Bank.pdf`](../pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (293-question GH-900 bank).

1. **[Single choice]** Commits show "Verified" when they are:
    - A.   Large
    - B.   Merged
    - C.   Pushed
    - D.   Signed and successfully verified by GitHub

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Verified signatures can use supported GPG, SSH or S/MIME signing methods.
    </details>

2. **[Single choice]** Which org setting controls default permission members get on repos?
    - A.   Pages
    - B.   Base permissions
    - C.   Topics
    - D.   Labels

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Teams can add higher access.
    </details>

3. **[Multiple response]** Which two are repository roles? (choose two)
    - A.   Billing manager
    - B.   Maintain
    - C.   Security manager
    - D.   Triage

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, D
      <br>Explanation: Billing and Security manager are org roles.
    </details>

4. **[Single choice]** Which email setting hides your address in commits?
    - A.   Delete email
    - B.   Use SSO
    - C.   Disable 2FA
    - D.   Keep my email private and use noreply

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: GitHub provides a noreply address.
    </details>

5. **[Single choice]** Enterprise owners want one policy to apply across ALL organisations. Where is it set?
    - A.   Per-user settings
    - B.   Enterprise policies
    - C.   Marketplace
    - D.   Each repo wiki

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Enterprise policies override or constrain org settings.
    </details>

6. **[Single choice]** Which organisation setting stops members from forking the organisation's private repositories?
    - A.   Dependabot
    - B.   Labels
    - C.   Pages
    - D.   Member privileges, forking policy

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Fork control is a member-privilege setting.
    </details>

7. **[Single choice]** The org base permission is set to Read. A team grants Write on one repo. A member of that team has what on that repo?
    - A.   Read
    - B.   Write
    - C.   Admin
    - D.   None

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Teams can raise access above the base permission.
    </details>

8. **[Single choice]** A moderator role in an organisation lets someone:
    - A.   Manage comments and block users in the org's repos
    - B.   Change billing
    - C.   Delete repositories
    - D.   Manage SSO

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Moderators handle community conduct.
    </details>

9. **[Single choice]** A startup on GitHub Team wants secret scanning with push protection on its PRIVATE repos. What is required?
    - A.   Purchase GitHub Secret Protection
    - B.   Upgrade to Enterprise only
    - C.   Enable Dependabot
    - D.   Nothing, it is free for all repos

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Secret scanning on private/internal repos needs Secret Protection (available on Team and Enterprise Cloud).
    </details>

10. **[Single choice]** Which security capability is free for every plan and repo type?
    - A.   Push protection on private repos
    - B.   Dependabot alerts, security updates and version updates
    - C.   CodeQL on private repos
    - D.   Copilot Autofix

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Dependabot is free everywhere; private-repo code and secret scanning are paid add-ons.
    </details>

11. **[Single choice]** Which product includes CodeQL code scanning and Copilot Autofix for private repos?
    - A.   GitHub Secret Protection
    - B.   Dependabot
    - C.   GitHub Pages
    - D.   GitHub Code Security

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Code Security covers code scanning, Autofix, security campaigns and dependency review.
    </details>

12. **[Single choice]** A developer pushes a test token and push protection blocks it. What can they do if the policy allows?
    - A.   Bypass with a stated reason, which creates an alert
    - B.   Delete the org
    - C.   Disable the repo
    - D.   Nothing, it is permanent

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Bypass is possible only when allowed, and it is recorded.
    </details>

13. **[Single choice]** Which feature shows vulnerable or non-compliant dependency changes in a PR before merge?
    - A.   Pulse
    - B.   Traffic
    - C.   Dependency review
    - D.   Wiki

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Dependency review annotates PR dependency diffs.
    </details>

14. **[Single choice]** A company has an internal API key format. How can secret scanning detect it?
    - A.   Define a custom pattern (regex)
    - B.   Use Dependabot
    - C.   It cannot
    - D.   Rename the key

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Custom patterns extend partner patterns.
    </details>

15. **[Single choice]** Which statement distinguishes code scanning default setup from advanced setup?
    - A.   They are identical
    - B.   Default needs Enterprise
    - C.   Advanced is free only
    - D.   Default is automatic CodeQL configuration; advanced uses a workflow you edit

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Default setup is one-click; advanced gives full control.
    </details>

16. **[Single choice]** Which tool helps remediate many code scanning alerts across repos in a coordinated effort?
    - A.   Security campaigns
    - B.   Pulse
    - C.   Discussions
    - D.   Milestones

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: A Code Security feature.
    </details>

17. **[Single choice]** A leaked secret in a public repo was already revoked. How do you mark the alert?
    - A.   Resolve it as revoked
    - B.   Rotate Dependabot
    - C.   Ignore it forever
    - D.   Delete the repo

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Resolution reasons include revoked, false positive, used in tests, won't fix.
    </details>

18. **[Single choice]** Where do you see alert coverage across all repos in an organisation?
    - A.   Security overview
    - B.   Wiki
    - C.   Actions
    - D.   Repo Insights

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Security overview is the org dashboard.
    </details>

19. **[Single choice]** A vulnerable dependency is reported. Which sequence best describes Dependabot features?
    - A.   All three are identical
    - B.   Alert fixes code; update notifies
    - C.   Only version updates exist
    - D.   Alert notifies; security update opens a fix PR; version updates keep packages current

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Know the three separate functions.
    </details>

20. **[Single choice]** An organisation requires all members to have 2FA. A member without 2FA is:
    - A.   Keeps unrestricted access
    - B.   Receives read-only access
    - C.   Loses access to organization resources until 2FA is enabled
    - D.   Automatically becomes an outside collaborator

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Members and billing managers lose access until compliant; outside collaborators without 2FA are removed.
    </details>

21. **[Single choice]** An org wants to review fine-grained PAT requests before they can access org resources. What can owners do?
    - A.   Ban Git
    - B.   Disable 2FA
    - C.   Require approval of fine-grained PATs
    - D.   Archive repos

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Org policy can require approval.
    </details>

22. **[Single choice]** Two rulesets target main: one requires 2 approvals, the other requires 1 approval plus signed commits. What applies?
    - A.   Neither
    - B.   Only the newer
    - C.   The most restrictive combination (2 approvals and signed commits)
    - D.   Only the older

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Rulesets layer; all rules apply.
    </details>

23. **[Single choice]** A release engineer must occasionally push directly to a protected branch. Which design is best?
    - A.   Disable all rules
    - B.   Add them to the ruleset bypass list
    - C.   Make repo public
    - D.   Give everyone admin

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Bypass lists grant narrow exceptions.
    </details>

24. **[Single choice]** Which setting makes branch protection apply to repository administrators too?
    - A.   Include administrators
    - B.   Require signed commits only
    - C.   Archive
    - D.   Allow force pushes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Otherwise admins can bypass.
    </details>

25. **[Single choice]** "Require branches to be up to date before merging" means:
    - A.   The PR branch must include latest base changes before merging
    - B.   The branch must be deleted
    - C.   Reviews are optional
    - D.   Commits must be signed

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: It prevents merging stale branches that passed checks earlier.
    </details>

26. **[Single choice]** Which statement about CODEOWNERS is TRUE?
    - A.   Any reader can be an owner
    - B.   CODEOWNERS replaces branch protection
    - C.   Owners need write access to be effective
    - D.   Owners must be org owners

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Enforce with the "require code owner review" rule.
    </details>

27. **[Single choice]** Which export helps supply-chain visibility by listing a repo's dependencies?
    - A.   Pages build
    - B.   SBOM from the dependency graph
    - C.   Wiki export
    - D.   Traffic CSV

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: The dependency graph can export an SBOM.
    </details>

28. **[Single choice]** Evaluate: (1) Dependabot needs a paid add-on on private repos. (2) Secret scanning on private repos needs Secret Protection. (3) CodeQL on private repos needs Code Security. Which are TRUE?
    - A.   All three
    - B.   1 only
    - C.   2 and 3
    - D.   1 and 3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Dependabot is free on every plan; private-repo secret and code scanning are paid add-ons.
    </details>

29. **[Single choice]** Evaluate: (1) Rulesets can target tags. (2) Branch protection can target tags. (3) Multiple rulesets can apply at once. Which are TRUE?
    - A.   All three
    - B.   2 only
    - C.   1 and 3
    - D.   1 and 2

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Branch protection rules target branches only; rulesets cover branches and tags and layer.
    </details>

30. **[Single choice]** Evaluate: (1) EMU users can star public repos outside the enterprise. (2) EMU accounts are provisioned by SCIM. (3) SAML SSO alone creates user accounts. Which are TRUE?
    - A.   1 and 3
    - B.   2 only
    - C.   1 only
    - D.   2 and 3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: EMU users are restricted from contributing outside; SSO authenticates but does not create accounts.
    </details>

31. **[Single choice]** Evaluate: (1) Deploy keys are scoped to one repo. (2) Classic PATs can be limited per repo. (3) Fine-grained PATs can be limited per repo. Which are TRUE?
    - A.   1 and 3
    - B.   2 and 3
    - C.   1 and 2
    - D.   All three

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Classic PATs have broad scopes, not per-repo limits.
    </details>

32. **[Ordering / matching]** Order the Dependabot flow for a newly disclosed CVE: (a) maintainer merges fix PR (b) advisory published (c) Dependabot opens security update PR (d) Dependabot alert appears

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: b, d, c, a
      <br>Explanation: Advisory first, alert, fix PR, merge.
    </details>

33. **[Ordering / matching]** Match tool to need: (1) Secret Protection (2) Code Security (3) Dependabot version updates with (a) keep packages current (b) block pushes containing keys (c) CodeQL and Autofix on private repos

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: 1-b, 2-c, 3-a
      <br>Explanation: Know which product delivers which capability.
    </details>

34. **[Multiple response]** An organization requires secure 2FA methods. Which pair meets that policy? Select TWO.
    - A.   Security keys
    - B.   Shared recovery code in a README
    - C.   Account password alone
    - D.   Passkeys
    - E.   SMS-only codes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, D
      <br>Explanation: Passkeys and security keys are supported secure methods; passwords alone are not 2FA. Domain 7: GitHub Community 5-10%
    </details>

35. **[Single choice]** Which licence requires derivative works to stay under the same licence?
    - A.   GPL
    - B.   BSD
    - C.   Apache 2.0
    - D.   MIT

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Copyleft vs permissive.
    </details>

36. **[Single choice]** What is InnerSource?
    - A.   Open-source practices applied inside a company
    - B.   A GitHub plan
    - C.   A private fork
    - D.   A licence

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Often used with internal repos.
    </details>

37. **[Single choice]** How can people financially support maintainers on GitHub?
    - A.   Forks
    - B.   Stars
    - C.   Marketplace subscriptions
    - D.   GitHub Sponsors

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Sponsors supports one-time and monthly payments.
    </details>

38. **[Single choice]** Which is TRUE about Marketplace?
    - A.   It hosts websites
    - B.   It lists Actions and Apps that extend GitHub
    - C.   It is Git
    - D.   It stores secrets

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Apps and Actions, free or paid.
    </details>

39. **[Single choice]** Which integration type is preferred and acts with fine-grained permissions as its own identity?
    - A.   Classic PAT
    - B.   SSH key
    - C.   GitHub App
    - D.   OAuth App

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: GitHub Apps are the modern model.
    </details>

40. **[Single choice]** How do you see another user's public activity in your feed?
    - A.   Star them
    - B.   Watch the org
    - C.   Fork them
    - D.   Follow them

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Follow people and orgs.
    </details>

41. **[Single choice]** What does starring a repo do?
    - A.   Subscribes to all notifications
    - B.   Deploys it
    - C.   Bookmarks it and signals appreciation
    - D.   Forks it

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Watch controls notifications.
    </details>

42. **[Single choice]** A profile README requires a repository named:
    - A.   Exactly your username
    - B.   readme
    - C.   .github
    - D.   profile

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Special repo shown on your profile.
    </details>

43. **[Multiple response]** Which two items help others find your project? (choose two)
    - A.   Private visibility
    - B.   Large commits
    - C.   Topics
    - D.   Clear README and description

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
      <br>Explanation: Discoverability = topics, README, description, licence.
    </details>

44. **[Single choice]** Which programme gives students and teachers free developer tools?
    - A.   Enterprise
    - B.   Sponsors
    - C.   GitHub Education
    - D.   Marketplace

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Student Developer Pack and Campus Program.
    </details>

45. **[Single choice]** Which file sets expected behaviour in a community?
    - A.   CODE_OF_CONDUCT.md
    - B.   .gitignore
    - C.   LICENSE
    - D.   CODEOWNERS

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: CoC documents standards.
    </details>

46. **[Single choice]** Which label flags beginner-friendly issues?
    - A.   good first issue
    - B.   bug
    - C.   duplicate
    - D.   wontfix

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: It appears in Explore and contribute pages.
    </details>

47. **[Single choice]** Which is a benefit of open source?
    - A.   Peer review, reuse, community contributions
    - B.   Zero maintenance
    - C.   Guaranteed security
    - D.   No licence needed

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Open does not mean unmaintained or risk-free.
    </details>

48. **[Single choice]** A project wants unrestricted use including commercial, plus an explicit patent grant. Which licence?
    - A.   Apache 2.0
    - B.   MIT only
    - C.   GPL
    - D.   No licence

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Apache 2.0 is permissive with a patent licence.
    </details>

49. **[Single choice]** Which statement about GitHub Sponsors is TRUE?
    - A.   It requires Enterprise
    - B.   It replaces licences
    - C.   Only organisations can be sponsored
    - D.   Personal-account sponsorships carry no GitHub fee

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Sponsors supports individuals and orgs.
    </details>

50. **[Ordering / matching]** Order these for contributing to an open-source project: (a) open a pull request to upstream (b) fork the repository (c) push the branch to your fork (d) create a branch and commit (e) clone your fork

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: b, e, d, c, a
      <br>Explanation: Fork, clone, branch and commit, push to fork, then open the PR.
    </details>

51. **[Single choice]** A newcomer wants hands-on exercises inside GitHub repositories rather than only reading articles. Which learning resource is designed for this?
    - A.   Git LFS
    - B.   GitHub Skills
    - C.   Security overview
    - D.   GitHub Sponsors

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: GitHub Skills offers interactive learning exercises.
    </details>

52. **[Single choice]** A maintainer wants contributors to understand how to submit changes, run tests and follow review requirements. Which file should explain that?
    - A.   CONTRIBUTING.md
    - B.   A GitHub Actions cache
    - C.   FUNDING.yml
    - D.   A release tag

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: CONTRIBUTING.md documents the process for contributing.
    </details>

53. **[Single choice]** An open-source project wants to explain how users can obtain help outside its bug tracker. Which community health file is appropriate?
    - A.   CODEOWNERS
    - B.   A Git tag
    - C.   SUPPORT.md
    - D.   A lockfile

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: SUPPORT.md describes support channels and helps distinguish support requests from bug reports. Official references and verification scope GH-900 exam guide GitHub documentation Deployment environments Organization 2FA Copilot plans Rulesets Targeted online checks: deployment approval entitlements, organization 2FA consequences, Copilot billing terminology and layered rules. Other answers were reviewed against supplied material and general product knowledge; not all claims were independently checked online. Repeated recall drills and redundant mock items were omitted; distinct scenario and statement-set questions are retained.
    </details>

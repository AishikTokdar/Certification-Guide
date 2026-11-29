# GH-900 Practice Exam 2

Source: Structured from [`03_MS_GH-900_Practice_Question_Bank.pdf`](../pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (293-question GH-900 bank).

1. **[Single choice]** How do you show a Sponsor button on a repository?
    - A.   Add SPONSORS.md
    - B.   Edit the wiki
    - C.   Enable Pages
    - D.   Add FUNDING.yml in .github

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: FUNDING.yml configures sponsor links.
    </details>

2. **[Single choice]** A public repo has no LICENSE. Which is true?
    - A.   It is automatically private
    - B.   Anyone may reuse the code freely
    - C.   All rights reserved by the author, so reuse is not permitted
    - D.   It defaults to MIT

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Copyright normally reserves reuse rights absent a license; GitHub terms still permit viewing and forking public repositories.
    </details>

3. **[Single choice]** You want a new repo with the same files and structure but no history and no link to the original. Use:
    - A.   Clone
    - B.   Fork
    - C.   Template repository
    - D.   Archive

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Templates start a fresh history; forks keep the link.
    </details>

4. **[Single choice]** Where do default community health files for all repos in an org live?
    - A.   A public repository named .github in the org
    - B.   The org wiki
    - C.   A gist
    - D.   Organisation billing

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Repos lacking their own files inherit them.
    </details>

5. **[Single choice]** Where should vulnerability-reporting instructions be documented?
    - A.   LICENSE
    - B.   SECURITY.md
    - C.   Wiki sidebar
    - D.   README footer only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: SECURITY.md is the security policy file.
    </details>

6. **[Single choice]** Which visibility lets all enterprise members see a repo but not the public?
    - A.   Internal
    - B.   Private
    - C.   Public
    - D.   Archived

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Internal is Enterprise-only.
    </details>

7. **[Single choice]** A project is finished and should stay readable but accept no changes. Best action?
    - A.   Make internal
    - B.   Transfer
    - C.   Archive
    - D.   Delete

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Archived repos are read-only.
    </details>

8. **[Single choice]** Which Insights page shows page views, clones and referring sites?
    - A.   Network
    - B.   Pulse
    - C.   Traffic
    - D.   Contributors

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Traffic needs push access.
    </details>

9. **[Single choice]** Which Insights page shows who contributed the most commits?
    - A.   Forks
    - B.   Traffic
    - C.   Contributors
    - D.   Dependency graph

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Contributors lists commit counts by person.
    </details>

10. **[Single choice]** A release is created from which Git reference?
    - A.   A remote
    - B.   A stash
    - C.   HEAD only
    - D.   A tag

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Releases package a tag with notes and assets.
    </details>

11. **[Single choice]** Version 2.3.4 needs only a backward-compatible bug fix. New version under semantic versioning?
    - A.   2.3.4-final
    - B.   2.4.0
    - C.   3.0.0
    - D.   2.3.5

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: MAJOR.MINOR.PATCH: bug fix = patch.
    </details>

12. **[Single choice]** Which licence lets others reuse code, including in closed-source products, with few conditions?
    - A.   MIT
    - B.   GPL
    - C.   AGPL
    - D.   No licence

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: MIT is permissive; GPL is copyleft.
    </details>

13. **[Single choice]** You already committed a log file. Adding it to .gitignore will:
    - A.   Not affect an already-tracked file; run git rm --cached
    - B.   Delete it from history
    - C.   Encrypt it
    - D.   Stop Git tracking it automatically

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: gitignore only affects untracked files.
    </details>

14. **[Single choice]** Which feature helps others discover your repo by subject?
    - A.   Tags
    - B.   Stash
    - C.   Milestones
    - D.   Topics

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Topics, description and README aid discovery.
    </details>

15. **[Single choice]** Which page checklist shows missing README, licence, Code of Conduct and templates?
    - A.   Community standards
    - B.   Billing
    - C.   Audit log
    - D.   Packages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: It is under Insights.
    </details>

16. **[Single choice]** Who can see a private repository?
    - A.   All GitHub users
    - B.   Only the owner
    - C.   People and teams with access granted
    - D.   Anyone

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Access is explicit.
    </details>

17. **[Single choice]** You need to move a repo to another organisation. Option?
    - A.   Pin it
    - B.   Fork it
    - C.   Transfer ownership in settings
    - D.   Archive it

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Issues, stars and watchers move with a transfer.
    </details>

18. **[Single choice]** Which repository action removes the repository rather than making it read-only?
    - A.   Archive
    - B.   Make private
    - C.   Transfer
    - D.   Delete

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Deletion removes the repository; some deleted repositories can be restored within GitHub’s recovery period. Archiving is read-only.
    </details>

19. **[Single choice]** Which feature restricts which features (Issues, Wiki, Discussions, Projects) a repo shows?
    - A.   Marketplace
    - B.   Dependabot
    - C.   Rulesets
    - D.   Repository settings, Features section

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Toggle features per repo.
    </details>

20. **[Single choice]** Which graph shows how forks and branches relate over time?
    - A.   Traffic
    - B.   Contributors
    - C.   Pulse
    - D.   Network graph

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Network is the branch/fork graph.
    </details>

21. **[Single choice]** A project uses a README in its root and a SECURITY.md in the organization default .github repository. What happens if it lacks its own security policy?
    - A.   The repository becomes internal
    - B.   The README is automatically deleted
    - C.   The organization default can supply the policy
    - D.   The default security policy overrides every local policy

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Default community health files apply when the repository does not provide its own supported file.
    </details>

22. **[Single choice]** A maintainer needs to compare two branches before creating a pull request. Which GitHub feature displays commits and file differences between refs?
    - A.   Security overview
    - B.   Sponsors dashboard
    - C.   Traffic graph
    - D.   Compare view

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Compare view compares two refs and can lead to opening a pull request.
    </details>

23. **[Single choice]** A maintainer has a release candidate that should not be presented as a stable release. Which option is appropriate?
    - A.   Make the tag private
    - B.   Mark the release as a pre-release
    - C.   Delete the default branch
    - D.   Archive the repository

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Pre-release marks a release as not production-ready. Domain 3: Collaboration Using GitHub 10-15%
    </details>

24. **[Single choice]** Which phrase in a PR description does NOT close an issue when merged to the default branch?
    - A.   Resolves #12
    - B.   Fixes #12
    - C.   Related to #12
    - D.   Closes #12

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Only closing keywords (close/closes/closed, fix/fixes/fixed, resolve/resolves/resolved) close issues.
    </details>

25. **[Single choice]** Where should an open-ended question or idea go?
    - A.   Discussions
    - B.   Release notes
    - C.   Wiki
    - D.   Issues

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Discussions = conversation; Issues = tracked work.
    </details>

26. **[Single choice]** Which categories type allows an answer to be marked in Discussions?
    - A.   Announcements
    - B.   Ideas
    - C.   Polls
    - D.   Q&A

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Only Q&A supports marking an answer.
    </details>

27. **[Single choice]** Max assignees on an issue or PR?
    - A.   Unlimited
    - B.   1
    - C.   10
    - D.   3

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Up to 10.
    </details>

28. **[Single choice]** Which are the three PR review outcomes?
    - A.   Open, Close, Lock
    - B.   Pass, Fail, Skip
    - C.   Merge, Squash, Rebase
    - D.   Comment, Approve, Request changes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Reviews are comment, approve or request changes.
    </details>

29. **[Single choice]** A PR is not ready and must not be merged. Use:
    - A.   Close
    - B.   Lock
    - C.   Label only
    - D.   Draft PR

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Draft PRs cannot be merged until ready.
    </details>

30. **[Single choice]** You want one commit on main for the whole PR. Merge method?
    - A.   Rebase and merge
    - B.   Merge commit
    - C.   Cherry-pick
    - D.   Squash and merge

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Squash combines all PR commits.
    </details>

31. **[Single choice]** You want linear history while keeping each commit. Method?
    - A.   Revert
    - B.   Squash
    - C.   Merge commit
    - D.   Rebase and merge

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Rebase replays commits without a merge commit.
    </details>

32. **[Single choice]** A merged PR broke production. What does the PR page's Revert button do?
    - A.   Deletes the PR
    - B.   Reopens the PR
    - C.   Resets main
    - D.   Opens a new PR that undoes the changes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: It creates a revert PR, preserving history.
    </details>

33. **[Single choice]** A reviewer wants to propose an exact code change the author can accept in one click.
    - A.   Force push
    - B.   Suggested changes
    - C.   Cherry-pick
    - D.   Stash

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Suggestions appear in the review comment box.
    </details>

34. **[Single choice]** Where does a PR from a fork target?
    - A.   A gist
    - B.   The upstream repository base branch
    - C.   A new org
    - D.   Your fork only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Base is upstream, compare is fork branch.
    </details>

35. **[Single choice]** Where is the pull request template stored?
    - A.   wiki
    - B.   .github/pull_request_template.md
    - C.   /pr.yml
    - D.   .git/PR

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Also allowed in root or docs.
    </details>

36. **[Single choice]** A PR says "Fixes #9" but is merged into a non-default branch. Issue #9:
    - A.   Stays open
    - B.   Becomes a discussion
    - C.   Closes
    - D.   Is deleted

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Auto-close only happens when merging to the default branch.
    </details>

37. **[Single choice]** What is the default Watch setting for a repo?
    - A.   All activity
    - B.   Participating and @mentions
    - C.   Releases only
    - D.   Ignore

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Default is participating and @mentions.
    </details>

38. **[Single choice]** You were asked for a review. What notification reason?
    - A.   author
    - B.   review requested
    - C.   subscribed
    - D.   assign

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Reasons include assign, mention, review_requested, subscribed.
    </details>

39. **[Single choice]** Which statement about secret gists is TRUE?
    - A.   They cannot be cloned
    - B.   Only you can view
    - C.   Anyone with the URL can view
    - D.   Only org members

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Secret = unlisted, not private.
    </details>

40. **[Single choice]** Wiki pages are stored in:
    - A.   The main branch
    - B.   Projects
    - C.   Releases
    - D.   A separate Git repository

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Each wiki is its own Git repo.
    </details>

41. **[Single choice]** GitHub Pages can publish from:
    - A.   A branch/folder or GitHub Actions
    - B.   Only Releases
    - C.   Only Codespaces
    - D.   Only gh-pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Both are supported sources.
    </details>

42. **[Single choice]** A user site (username.github.io) requires a repo named:
    - A.   username.github.io
    - B.   site
    - C.   username-site
    - D.   pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: The repo name must match.
    </details>

43. **[Single choice]** Pages from a PRIVATE repo is available on:
    - A.   No plan
    - B.   Free personal accounts
    - C.   Paid plans (Pro, Team, Enterprise)
    - D.   Only Server

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Free supports Pages only for public repos.
    </details>

44. **[Single choice]** Simple text conflict in a PR. What can you use?
    - A.   Resolve conflicts button in the web editor
    - B.   Delete branch
    - C.   Archive
    - D.   Close PR

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Complex conflicts need local resolution.
    </details>

45. **[Single choice]** Which search shows PRs waiting for your review?
    - A.   assignee:none
    - B.   label:review
    - C.   review-requested:@me
    - D.   is:draft

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: review-requested qualifier.
    </details>

46. **[Single choice]** Two approvals must be required before merge. Who configures it?
    - A.   Dependabot
    - B.   A label
    - C.   Admin via branch protection or rulesets
    - D.   Any reader

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Required approvals live in protection rules.
    </details>

47. **[Single choice]** Milestones are used to:
    - A.   Store files
    - B.   Group issues/PRs toward a goal or date
    - C.   Assign licences
    - D.   Run workflows

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: They show progress with a bar.
    </details>

48. **[Single choice]** An issue is better as a discussion. What can you do?
    - A.   Delete
    - B.   Archive
    - C.   Convert it to a Discussion
    - D.   Lock

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Issues can be converted to Discussions.
    </details>

49. **[Single choice]** Which merge method keeps every commit AND adds a merge commit?
    - A.   Squash
    - B.   Rebase
    - C.   Merge commit
    - D.   Revert

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Preserves full history.
    </details>

50. **[Single choice]** Which tool is used to share a code snippet quickly with version history?
    - A.   Wiki
    - B.   Project
    - C.   Gist
    - D.   Release

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Gists are Git repos.
    </details>

51. **[Single choice]** How do you stop notifications from one noisy thread?
    - A.   Disable Actions
    - B.   Delete repo
    - C.   Block org
    - D.   Unsubscribe from the thread

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Thread-level unsubscribe.
    </details>

52. **[Multiple response]** Which two can be set in issue templates config? (choose two)
    - A.   Change default branch
    - B.   Add contact links
    - C.   Disable blank issues
    - D.   Assign licences

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
      <br>Explanation: config.yml supports blank_issues_enabled and contact_links.
    </details>

53. **[Single choice]** Reusable canned comments are:
    - A.   Templates
    - B.   Saved replies
    - C.   Labels
    - D.   Gists

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Personal setting for common responses.
    </details>

54. **[Single choice]** A PR contains "Fixes octo-org/api#7" but the PR is in another repo. What happens when it merges into the default branch?
    - A.   The PR closes
    - B.   Issue 7 in octo-org/api closes if the author has write access
    - C.   Nothing ever
    - D.   Issue 7 is deleted

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Cross-repo references work with owner/repo#n and sufficient permission.
    </details>

55. **[Single choice]** How does an issue type differ from a label?
    - A.   They are identical
    - B.   Issue types are org-defined classifications (Bug, Task, Feature) and an issue has one; labels are many and per repo
    - C.   Labels are org-wide only
    - D.   Types are only for PRs

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Do not confuse structured types with free-form labels.
    </details>

56. **[Single choice]** A maintainer wants every new bug report to include a required "Steps to reproduce" field. Best tool?
    - A.   Issue form with a required field
    - B.   Markdown template only
    - C.   Label
    - D.   Milestone

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: YAML issue forms can validate required inputs.
    </details>

57. **[Single choice]** How many issues can be pinned to a repository's Issues tab?
    - A.   1
    - B.   Unlimited
    - C.   3
    - D.   10

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Up to three.
    </details>

58. **[Single choice]** Auto-merge on a PR requires:
    - A.   No rules
    - B.   A draft PR
    - C.   Enterprise only
    - D.   Required checks or reviews to be configured in protection

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Auto-merge waits for requirements to pass.
    </details>

59. **[Single choice]** A team merges many PRs a day and main keeps breaking because PRs pass alone but fail combined. Best fix?
    - A.   Use tags
    - B.   Disable checks
    - C.   Merge queue
    - D.   Squash only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: The queue tests each PR with the latest base plus queued PRs.
    </details>

60. **[Single choice]** An external contributor opens a PR from a fork. Which setting lets maintainers push small fixes to the PR branch?
    - A.   Allow edits by maintainers
    - B.   Archive
    - C.   Draft
    - D.   Lock

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Contributor opt-in on the PR.
    </details>

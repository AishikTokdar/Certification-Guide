# GH-900 Practice Exam 1

Source: Structured from [`03_MS_GH-900_Practice_Question_Bank.pdf`](../pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (293-question GH-900 bank).

1. **[Single choice]** A developer commits and creates branches on a flight with no internet, then pushes later. Which Git property allows this?
    - A.   It depends on GitHub Actions
    - B.   It is a distributed VCS; normal full clones contain history
    - C.   It runs inside Codespaces
    - D.   It stores history only on GitHub

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Git works locally for commits and branches. A full clone has history; shallow clones may omit older history.
    </details>

2. **[Single choice]** Which statement about Git is FALSE?
    - A.   Git requires a GitHub account to work
    - B.   Commits are identified by hashes
    - C.   Git was created by Linus Torvalds
    - D.   Every clone contains the full history

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Git is independent of GitHub; GitLab, Bitbucket or a plain server also work. "FALSE/NOT" questions: test each option.
    </details>

3. **[Single choice]** What is the purpose of the staging area (index)?
    - A.   Choose which changes go into the next commit
    - B.   Resolve merge conflicts
    - C.   Back up the repository
    - D.   Publish changes to GitHub

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: You stage with git add, then commit exactly what is staged.
    </details>

4. **[Ordering / matching]** Put these in order: (1) git push (2) git commit -m "msg" (3) git add file

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: 3, 2, 1
      <br>Explanation: Stage, commit locally, then push to the remote. Ordering questions follow the data flow: working directory, staging, local repo, remote.
    </details>

5. **[Single choice]** Which command shows changes that are staged but not yet committed?
    - A.   git remote -v
    - B.   git stash list
    - C.   git diff --staged
    - D.   git fetch

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Plain git diff shows unstaged changes; --staged shows staged ones.
    </details>

6. **[Single choice]** Which command creates a branch and switches to it in one step?
    - A.   git tag new
    - B.   git branch new
    - C.   git switch -c new
    - D.   git merge new

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: git switch -c (or git checkout -b) creates and switches. git branch only creates.
    </details>

7. **[Single choice]** What does the name "origin" usually refer to?
    - A.   The staging area
    - B.   The main branch
    - C.   The default remote you cloned from
    - D.   The first commit

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Origin is the default remote name created by git clone.
    </details>

8. **[Single choice]** What is HEAD?
    - A.   A pointer to the commit or branch you currently have checked out
    - B.   The default branch on GitHub
    - C.   The newest tag
    - D.   The remote repository

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: HEAD tells Git where you are right now.
    </details>

9. **[Single choice]** A merge conflict happens when:
    - A.   A PR is a draft
    - B.   You forgot to stage a file
    - C.   The branch name is too long
    - D.   Two branches changed the same lines differently

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Git cannot decide automatically, so you edit the file, stage and commit the resolution.
    </details>

10. **[Single choice]** A bad commit is already pushed to a shared branch. Safest way to undo it?
    - A.   git stash
    - B.   Delete the repository
    - C.   git reset --hard then force push
    - D.   git revert

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Revert adds a new commit that undoes the change without rewriting shared history.
    </details>

11. **[Single choice]** How does git pull differ from git fetch?
    - A.   They are identical
    - B.   Pull fetches and then integrates changes; fetch downloads without integrating
    - C.   Fetch uploads commits
    - D.   Pull only downloads

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Pull fetches and integrates using merge or rebase depending on configuration; fetch alone does not integrate into the checked-out branch.
    </details>

12. **[Single choice]** You must switch tasks but have half-finished, uncommitted work. Which command shelves it?
    - A.   git stash
    - B.   git clone
    - C.   git revert
    - D.   git tag

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: git stash saves changes temporarily; git stash pop restores them.
    </details>

13. **[Single choice]** Which statement about Git tags is TRUE?
    - A.   They delete old commits
    - B.   They only exist on GitHub
    - C.   They create a new branch
    - D.   They mark a specific commit, commonly a release

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Tags name commits; GitHub releases are built on tags.
    </details>

14. **[Single choice]** Which is NOT a type of GitHub account?
    - A.   Personal
    - B.   Repository
    - C.   Organization
    - D.   Enterprise

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Repositories belong to accounts; they are not accounts.
    </details>

15. **[Multiple response]** Which TWO are personal-account plans? (choose two)
    - A.   GitHub Team
    - B.   GitHub Enterprise
    - C.   GitHub Pro
    - D.   GitHub Free

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
      <br>Explanation: Free and Pro are personal; Team and Enterprise are organisation/enterprise plans. Many candidates forget Pro exists.
    </details>

16. **[Single choice]** A bank must host GitHub inside its own data centre behind its firewall.
    - A.   Enterprise Server
    - B.   Enterprise Cloud
    - C.   GitHub Pro
    - D.   GitHub Free

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Enterprise Server is self-hosted; Enterprise Cloud is hosted by GitHub.
    </details>

17. **[Single choice]** A company runs both Enterprise Server and Enterprise Cloud and wants to share some features between them. Which feature?
    - A.   Dependabot
    - B.   Codespaces
    - C.   GitHub Connect
    - D.   GitHub Pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: GitHub Connect links Server and Cloud.
    </details>

18. **[Single choice]** Which Enterprise Cloud option lets a company store its data in a chosen region on its own subdomain?
    - A.   Git LFS
    - B.   Data residency
    - C.   Marketplace
    - D.   GitHub Pages

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Data residency is an Enterprise Cloud feature.
    </details>

19. **[Ordering / matching]** Match each plan to its included monthly Actions minutes for private repos: Free, Team, Enterprise; minutes 50,000 / 2,000 / 3,000.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: Free = 2,000; Team = 3,000; Enterprise = 50,000
      <br>Explanation: Numbers come from GitHub plan docs; confirm on github.com/pricing before the exam. Public repos on standard runners are free.
    </details>

20. **[Single choice]** What do GitHub-hosted runners cost for public repositories (standard runners)?
    - A.   Free
    - B.   Billed only for Windows
    - C.   Enterprise only
    - D.   Always billed

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Public repos get free Actions minutes on standard runners.
    </details>

21. **[Single choice]** Which is the FIRST step of GitHub Flow?
    - A.   Create a branch
    - B.   Delete the branch
    - C.   Merge to main
    - D.   Open a PR

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Flow: branch, commit, PR, review, merge, delete.
    </details>

22. **[Single choice]** In GitHub Flow, what must be true of main?
    - A.   It is rebuilt monthly
    - B.   It is locked
    - C.   It holds only release tags
    - D.   It is always deployable

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Short-lived branches are merged only when safe to deploy.
    </details>

23. **[Single choice]** Which Markdown renders a clickable link?
    - A.   {GitHub}(url)
    - B.   <link GitHub>
    - C.   [GitHub](https://github.com)
    - D.   GitHub:url

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Link syntax uses square brackets for the label followed by parentheses for the URL.
    </details>

24. **[Single choice]** How do you mention a team in a comment?
    - A.   !team-name
    - B.   @org/team-name
    - C.   team:name
    - D.   #team-name

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: @user notifies a person; @org/team notifies a team.
    </details>

25. **[Single choice]** Which tool lets you review and merge pull requests from a phone?
    - A.   GitHub Mobile
    - B.   github.dev
    - C.   Git LFS
    - D.   GitHub Desktop

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Mobile supports triage, review, merge and approvals.
    </details>

26. **[Single choice]** A designer prefers a GUI on macOS to commit, branch and sync. Best tool?
    - A.   GitHub Desktop
    - B.   GitHub CLI
    - C.   Actions
    - D.   Codespaces

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Desktop is the GUI Git client for macOS and Windows.
    </details>

27. **[Single choice]** Which command creates a pull request from the terminal with GitHub CLI?
    - A.   gh pr create
    - B.   git push --pr
    - C.   gh issue open
    - D.   git pr new

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: GitHub CLI is gh; Git itself has no PR command.
    </details>

28. **[Single choice]** Which credential is used for Git over HTTPS?
    - A.   Personal access token
    - B.   Account password
    - C.   OAuth app secret
    - D.   Deploy key only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Passwords are not accepted for Git operations; use a PAT, SSH or a credential manager.
    </details>

29. **[Single choice]** Which is a valid SSH clone URL?
    - A.   https://owner@github.com
    - B.   github://owner/repo
    - C.   git@github.com:owner/repo.git
    - D.   ssh://owner.github.io/repo

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: SSH URLs use git@github.com:owner/repo.git.
    </details>

30. **[Single choice]** After forking and cloning, a remote often named "upstream" points to:
    - A.   Your Codespace
    - B.   A gist
    - C.   The original repository
    - D.   Your fork

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Origin = your fork; upstream = the original project.
    </details>

31. **[Single choice]** Which statement about forks is TRUE?
    - A.   You cannot open PRs from a fork
    - B.   A fork has no history
    - C.   A fork lives under your account and stays linked to the upstream repo
    - D.   A fork is a Git command

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Forking is a GitHub feature; PRs from forks target upstream.
    </details>

32. **[Single choice]** You push a 120 MiB file. What happens?
    - A.   Auto-compressed
    - B.   Accepted
    - C.   Blocked, use Git LFS
    - D.   Accepted with a warning

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Warning at 50 MiB; block above 100 MiB.
    </details>

33. **[Single choice]** You try to upload a 30 MB file through the browser. Result?
    - A.   Fails; the browser limit is 25 MB, use Git
    - B.   Works

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Browser upload max is 25 MB per file (Git push allows up to 100 MiB).
    </details>

34. **[Single choice]** Which hierarchy is correct?
    - A.   Repositories contain enterprises
    - B.   Users contain organisations
    - C.   Teams contain organisations
    - D.   Enterprise account contains organisations; organisations contain teams and repositories

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Enterprise > organisations > teams/repos.
    </details>

35. **[Single choice]** Can one personal account belong to several organisations?
    - A.   Only on Enterprise
    - B.   No
    - C.   Yes
    - D.   Only on Free

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: You keep one personal account and join many orgs.
    </details>

36. **[Single choice]** Which statement about pull requests is TRUE?
    - A.   They only work between forks
    - B.   They are a GitHub feature for proposing and reviewing changes
    - C.   They cannot be drafts
    - D.   They are a Git command

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: PRs, Issues, Actions are GitHub features.
    </details>

37. **[Single choice]** Which Markdown creates an unchecked task item?
    - A.   * (x) task
    - B.   - [ ] task
    - C.   # [ ] task
    - D.   [ ] task only

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Task list syntax is "- [ ]".
    </details>

38. **[Single choice]** Which is the best commit message?
    - A.   "Fix crash when profile photo is empty"
    - B.   "stuff done"
    - C.   "changes"
    - D.   "fix"

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Clear, specific, imperative messages make history useful.
    </details>

39. **[Single choice]** Why avoid rebasing commits already pushed to a shared branch?
    - A.   It needs Enterprise
    - B.   It rewrites history and disrupts collaborators
    - C.   It deletes the repo
    - D.   It disables PRs

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Rebase creates new commits; others' copies diverge.
    </details>

40. **[Single choice]** Which tool checks who last changed each line of a file?
    - A.   git tag
    - B.   git remote
    - C.   git stash
    - D.   git blame / GitHub blame view

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Blame annotates each line with commit and author.
    </details>

41. **[Single choice]** Which command lists configured remotes with URLs?
    - A.   git merge
    - B.   git remote -v
    - C.   git status
    - D.   git log

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: -v shows fetch and push URLs.
    </details>

42. **[Single choice]** A team lead buys GitHub Pro on her personal account. Her 10 colleagues work in an organisation on the Free plan. They need required reviewers and protected branches on the organisation's PRIVATE repos. What is the correct conclusion?
    - A.   The organisation itself must move to a paid plan such as Team
    - B.   Protected branches work on private repos for all Free accounts
    - C.   Only Enterprise supports this
    - D.   Her Pro plan extends to the whole organisation

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Plans attach to the account that owns the repo. A personal Pro plan does not cover an organisation. Trap: assuming one paid person upgrades the team.
    </details>

43. **[Single choice]** A company must prevent its developers from creating issues, PRs or comments in public repositories outside the company, while the IdP controls usernames and lifecycle. Which solution fits?
    - A.   Enterprise Managed Users
    - B.   Organisation 2FA requirement
    - C.   Outside collaborators
    - D.   SAML SSO on a normal organisation

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: EMU accounts are provisioned and controlled by the IdP and cannot contribute outside the enterprise. SSO only authenticates normal accounts.
    </details>

44. **[Single choice]** An organisation on the Free plan exhausts its included Actions minutes for private repos. What happens next?
    - A.   Extra usage is billed if a budget/spending limit allows it, otherwise runs are blocked
    - B.   GitHub deletes workflows
    - C.   Jobs run free forever
    - D.   Repos become public

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Metered usage beyond the included quota is billed against the configured limit.
    </details>

45. **[Multiple response]** Which TWO statements about GitHub Free organisations are correct? (choose two)
    - A.   They can use internal repos
    - B.   They include SAML SSO
    - C.   They include team access controls
    - D.   They have included Actions minutes for private repos

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
      <br>Explanation: SSO and internal visibility need Enterprise. Free orgs get team controls and a minutes quota.
    </details>

46. **[Single choice]** An enterprise owner wants different Copilot plans for different organisations. Is it allowed?
    - A.   Only with EMU
    - B.   No, one plan enterprise-wide
    - C.   Only with Server
    - D.   Yes, Business or Enterprise can be assigned per organisation

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: Assignment is per organisation.
    </details>

47. **[Single choice]** Which statement about GitHub Enterprise Server is TRUE?
    - A.   It is hosted by GitHub
    - B.   It requires Codespaces
    - C.   It is self-hosted and does not support Copilot
    - D.   It is cheaper than Free

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Server is self-managed; Copilot is not available on it.
    </details>

48. **[Single choice]** A bug fix commit on branch X must also go onto release branch Y without merging all of X. Which command?
    - A.   git cherry-pick
    - B.   git tag
    - C.   git merge
    - D.   git clone

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Cherry-pick copies selected commits.
    </details>

49. **[Single choice]** You amended a commit that was already pushed to a shared branch. Result?
    - A.   Nothing changes
    - B.   The commit is deleted remotely automatically
    - C.   History is rewritten; collaborators must reconcile
    - D.   GitHub blocks all pushes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: Amend creates a new commit hash.
    </details>

50. **[Single choice]** You checked out a commit hash instead of a branch. What state are you in?
    - A.   Merge conflict
    - B.   Detached HEAD
    - C.   Fork
    - D.   Stash

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: New commits there are not on any branch unless you create one.
    </details>

51. **[Multiple response]** Which TWO are true about annotated tags vs lightweight tags? (choose two)
    - A.   Lightweight are plain pointers
    - B.   Annotated store tagger, date and message
    - C.   Lightweight store messages
    - D.   Annotated are only on GitHub

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, B
      <br>Explanation: Both mark commits; annotated hold metadata.
    </details>

52. **[Single choice]** Which command updates your branch by replaying your local commits on top of remote changes?
    - A.   git fetch
    - B.   git pull --rebase
    - C.   git revert
    - D.   git stash drop

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: Alternative to merge-based pull.
    </details>

53. **[Single choice]** Evaluate: (1) git fetch updates your working files. (2) git clone copies history and sets up origin. (3) A PR within the same repo requires a fork. Which are TRUE?
    - A.   Only 2
    - B.   All three
    - C.   2 and 3
    - D.   1 and 2

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
      <br>Explanation: Fetch does not touch working files; PRs between branches in one repo need no fork.
    </details>

54. **[Single choice]** Which workflow uses long-lived develop, release and hotfix branches?
    - A.   Trunk only
    - B.   GitHub Flow
    - C.   Fork flow
    - D.   Git Flow

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: That is Git Flow.
    </details>

55. **[Multiple response]** Which TWO are benefits of version control?
    - A.   Working in parallel on branches
    - B.   Removing the need for review
    - C.   Never having merge conflicts
    - D.   Automatic code correctness
    - E.   Tracking history

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, E
      <br>Explanation: History and parallel work are core benefits.
    </details>

56. **[Single choice]** A contributor wants to inspect edits in their working tree without staging anything. Which command compares unstaged changes with the index?
    - A.   git log
    - B.   git diff
    - C.   git tag
    - D.   git push

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: git diff shows unstaged differences by default; git diff --staged compares the index with HEAD.
    </details>

57. **[Single choice]** A repository contains a README with a code example. How can the author enable language-specific syntax highlighting in a fenced Markdown block?
    - A.   Use an HTML heading
    - B.   Put the language name after the opening triple backticks
    - C.   Add a repository topic
    - D.   Use a task list

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
      <br>Explanation: A language identifier on the opening fence enables syntax highlighting.
    </details>

58. **[Single choice]** A developer wants to undo edits to a tracked file that have not been staged or committed. Which command targets the working-tree file?
    - A.   git push
    - B.   git branch file
    - C.   git revert HEAD
    - D.   git restore file

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: git restore can restore the working-tree file from the index; it discards those unstaged edits.
    </details>

59. **[Single choice]** A developer needs to see the commit history and messages, rather than line-by-line authorship. Which command is appropriate?
    - A.   git blame
    - B.   git status
    - C.   git remote -v
    - D.   git log

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
      <br>Explanation: git log displays commit history; blame identifies the last change to lines. Domain 2: GitHub Repositories 10-15%
    </details>

60. **[Single choice]** Which file automatically requests reviewers for changes under specific paths?
    - A.   CONTRIBUTING.md
    - B.   SECURITY.md
    - C.   CODEOWNERS
    - D.   .gitattributes

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
      <br>Explanation: CODEOWNERS can live in .github/, root or docs/.
    </details>

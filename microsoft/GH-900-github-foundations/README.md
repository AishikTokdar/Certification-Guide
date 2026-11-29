# GitHub Foundations (GH-900) Study Guide

A structured repository of preparation materials, official Microsoft Learn syllabus objectives, modular markdown notes, Git/GitHub cheat sheets, and a 293-question practice bank for the **GitHub Foundations (GH-900)** certification exam.

---

## Source Attribution and Credits

This guide consolidates and structures materials derived from the following primary authors and official sources:

1. **Microsoft Learn & GitHub Official Study Guide**:
   - Study Guide: [Study guide for Exam GH-900: GitHub Foundations](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-900)
   - Learning Paths: [GitHub Foundations Part 1](https://learn.microsoft.com/en-us/training/paths/github-foundations/) | [Part 2](https://learn.microsoft.com/en-us/training/paths/github-foundations-2/)
   - Content: Authoritative 7-domain skills measured breakdown (effective January 2026), exam policies, and audience profile.

2. **Michael Kenntenich (`mkennten`) — GH-900 Course Files**:
   - Repository: [mkennten/GH-900-Files](https://github.com/mkennten/GH-900-Files)
   - License: MIT License (Copyright (c) 2025 Michael Kenntenich)
   - Content: Git basics & GitHub essentials command cheat sheets, `.gitignore`/README/Issue/PR templates, GitHub Actions workflow examples, and Microsoft Learn hands-on exercise links.

3. **Curated GH-900 PDF Study Suite**:
   - [`pdfs/01_MS_GH-900_Comprehensive_Study_Notes.pdf`](pdfs/01_MS_GH-900_Comprehensive_Study_Notes.pdf) (39 pages): Concise exam notes, triggers, comparisons, and rapid revision across all 7 domains.
   - [`pdfs/02_MS_GH-900_Detailed_Study_Guide.pdf`](pdfs/02_MS_GH-900_Detailed_Study_Guide.pdf) (60 pages): Detailed study guide covering concepts, practical workflows, and exam reasoning.
   - [`pdfs/03_MS_GH-900_Practice_Question_Bank.pdf`](pdfs/03_MS_GH-900_Practice_Question_Bank.pdf) (78 pages): 293 practice questions with answers and short explanations across single-choice, multiple-response, ordering, and matching formats.

---

## Exam Specifications

| Parameter | Specification |
| :--- | :--- |
| Exam Code | GH-900 |
| Level | Foundational |
| Duration | 100 minutes |
| Questions | 40–60 questions |
| Question Formats | Single choice, multiple response, ordering, matching |
| Passing Score | 700 / 1000 |
| Target Audience | Developers, non-developers, and technical collaborators validating foundational Git and GitHub proficiency. |

---

## Exam Domains and Weightings (Effective January 2026)

| Domain | Focus Area | Exam Weight | Official Spec Link |
| :---: | :--- | :---: | :--- |
| **Domain 1** | Understand Git and GitHub basics | 25–30% | [domain-1-git-and-github-basics.md](official-guide/domains/domain-1-git-and-github-basics.md) |
| **Domain 2** | Work with GitHub repositories | 10–15% | [domain-2-work-with-github-repositories.md](official-guide/domains/domain-2-work-with-github-repositories.md) |
| **Domain 3** | Collaborate using GitHub | 10–15% | [domain-3-collaborate-using-github.md](official-guide/domains/domain-3-collaborate-using-github.md) |
| **Domain 4** | Apply modern development practices | 10–15% | [domain-4-modern-development-practices.md](official-guide/domains/domain-4-modern-development-practices.md) |
| **Domain 5** | Manage projects with GitHub | 5–10% | [domain-5-manage-projects-with-github.md](official-guide/domains/domain-5-manage-projects-with-github.md) |
| **Domain 6** | Understand privacy, security, and administration | 10–15% | [domain-6-privacy-security-and-administration.md](official-guide/domains/domain-6-privacy-security-and-administration.md) |
| **Domain 7** | Explore the GitHub community | 5–10% | [domain-7-explore-the-github-community.md](official-guide/domains/domain-7-explore-the-github-community.md) |

---

## Curated PDF Library

| File Name | Pages | What It Covers | When and How to Use It |
| :--- | :---: | :--- | :--- |
| **[`01_MS_GH-900_Comprehensive_Study_Notes.pdf`](pdfs/01_MS_GH-900_Comprehensive_Study_Notes.pdf)** | 39 | Concise domain-by-domain exam notes, comparison tables, exam triggers, and rapid revision checklists. | **Step 1 — Core Revision**: Read cover-to-cover to lock in GitHub Flow, roles, Actions, Copilot, and security concepts. |
| **[`02_MS_GH-900_Detailed_Study_Guide.pdf`](pdfs/02_MS_GH-900_Detailed_Study_Guide.pdf)** | 60 | In-depth walkthroughs, practical workflows, and exam reasoning across all 7 official domains. | **Step 2 — Deep Study**: Pair with the markdown guides in `study-notes/` for detailed workflow mechanics. |
| **[`03_MS_GH-900_Practice_Question_Bank.pdf`](pdfs/03_MS_GH-900_Practice_Question_Bank.pdf)** | 78 | 293 practice questions with answers and explanations organized by the 7 official domains. | **Step 3 — Exam Simulation**: Drill all 293 questions in PDF or via the 5 markdown sets in `practice-exams/`. |

---

## Directory Organization

```
microsoft/GH-900-github-foundations/
├── README.md                                  # Certification hub, domain weights, and PDF guide
├── resources.md                               # Microsoft Learn, mkennten/GH-900-Files, and GitHub Docs
├── pdfs/                                      # Curated offline PDFs (01 through 03)
│   ├── 01_MS_GH-900_Comprehensive_Study_Notes.pdf
│   ├── 02_MS_GH-900_Detailed_Study_Guide.pdf
│   └── 03_MS_GH-900_Practice_Question_Bank.pdf
├── official-guide/                            # Microsoft Learn GH-900 syllabus & 7 domain specs
├── study-notes/                               # Single-file study guide + 6 modular domain guides
└── practice-exams/                            # 5 markdown practice tests (293 questions) + overview
```

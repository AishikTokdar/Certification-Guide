# Microsoft Certification Track

This section of the repository contains preparation materials, study notes, cheat sheets, official syllabi, and practice questions for Microsoft and GitHub foundational certifications.

---

## Microsoft Certification Roadmap

```
+-------------------------------------------------------------+
|                        FOUNDATIONS                          |
|  • GH-900: GitHub Foundations                               |
|  • AI-900: Microsoft Azure AI Fundamentals                  |
|  • AZ-900: Microsoft Azure Fundamentals                     |
+-------------------------------------------------------------+
```

---

## Certifications Directory

| Exam Code | Certification Title | Solution Area | Status | Planned Directory |
| :---: | :--- | :---: | :---: | :--- |
| **GH-900** | GitHub Foundations | Developer Tools & Collaboration | Ready | [GH-900-github-foundations/](GH-900-github-foundations/) |
| **AI-900** | Microsoft Azure AI Fundamentals | AI & Machine Learning | Upcoming | `AI-900-azure-ai-fundamentals/` |
| **AZ-900** | Microsoft Azure Fundamentals | Cloud Infrastructure | Upcoming | `AZ-900-azure-fundamentals/` |

---

## Active Guide 1: GitHub Foundations (GH-900)

The complete study package for GH-900 is available in [**GH-900-github-foundations/**](GH-900-github-foundations/):

- **Curated PDF Collection**: 3 standardized PDFs (`01_MS_GH-900_Comprehensive_Study_Notes.pdf`, `02_MS_GH-900_Detailed_Study_Guide.pdf`, `03_MS_GH-900_Practice_Question_Bank.pdf`) covering all 7 official domains and 293 practice questions.
- **Official Exam Blueprint**: Microsoft Learn GH-900 skills measured across all 7 domains (effective January 2026).
- **Modular Study Notes**: Single-file study guide plus 6 modular domain guides (`study-notes/sections/`) incorporating command cheat sheets from [mkennten/GH-900-Files](https://github.com/mkennten/GH-900-Files) (MIT License).
- **Practice Test Suite**: 5 markdown practice exam sets (`practice-exams/`) containing 293 questions with answers and explanations.

---

## Standardized Certification Blueprint

When adding a new Microsoft certification to this directory, follow this standard layout:

```
microsoft/<EXAM-CODE>-<slug>/
├── README.md                                  # Certification hub, skills measured, domain weights
├── resources.md                               # Microsoft Learn paths, documentation, hands-on labs
├── pdfs/                                      # Ordered and standardized PDF collection
│   ├── 00_MS_<EXAM-CODE>_Official_Study_Guide.pdf
│   ├── 01_MS_<EXAM-CODE>_Comprehensive_Notes.pdf
│   ├── 02_MS_<EXAM-CODE>_Exam_Cheat_Sheet.pdf
│   └── 03_MS_<EXAM-CODE>_Practice_Question_Bank.pdf
├── official-guide/                            # Official Microsoft Learn syllabus and objectives
├── study-notes/                               # Modular topic breakdown in markdown
└── practice-exams/                            # Scenario questions with detailed solutions
```

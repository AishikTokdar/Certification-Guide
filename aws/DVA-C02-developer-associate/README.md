# AWS Certified Developer - Associate (DVA-C02) Study Guide

A structured repository of preparation materials, official blueprints, modular developer study notes, scenario question banks, and open-source practice exams for the AWS Certified Developer - Associate (DVA-C02) certification exam.

---

## Source Attribution and Credits

This guide consolidates and structures materials derived from the following primary authors and official sources:

1. **Official AWS Certification Documentation**:
   - Portal: [AWS Certified Developer - Associate Exam](https://aws.amazon.com/certification/certified-developer-associate/)
   - Exam Guide: [AWS DVA-C02 Official Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html)
   - Official PDF: [Download Official Exam Guide PDF](https://docs.aws.amazon.com/pdfs/aws-certification/latest/developer-associate-02/developer-associate-02.pdf)
   - Content: Authoritative domain breakdown, task statements across all 13 task areas, technologies and concepts, in-scope/out-of-scope service catalogs, and official exam guide PDF.

2. **Ditectrev Open-Source DVA-C02 Practice Tests**:
   - Repository: [Ditectrev/Amazon-Web-Services-AWS-Developer-Associate-DVA-C02-Practice-Tests-Exams-Questions-Answers](https://github.com/Ditectrev/Amazon-Web-Services-AWS-Developer-Associate-DVA-C02-Practice-Tests-Exams-Questions-Answers)
   - Content: 387 unique DVA-C02 practice questions adapted into 6 full-length markdown practice exam sets (`practice-exams/practice-test-01.md` through `practice-test-06.md`).

3. **Curated DVA-C02 PDF Study Suite**:
   - [`pdfs/01_AWS_DVA-C02_Comprehensive_Study_Notes.pdf`](pdfs/01_AWS_DVA-C02_Comprehensive_Study_Notes.pdf): Concise 37-page domain notes, exam triggers, and last-minute cheat sheets.
   - [`pdfs/02_AWS_DVA-C02_Detailed_Study_Guide.pdf`](pdfs/02_AWS_DVA-C02_Detailed_Study_Guide.pdf): 70-page detailed developer guide with implementation patterns and worked examples across all 13 task areas.
   - [`pdfs/03_AWS_DVA-C02_Practice_Question_Bank.pdf`](pdfs/03_AWS_DVA-C02_Practice_Question_Bank.pdf): 119-page bank of 360 scenario-based questions with answers and explanations organized by domain.

---

## Exam Specifications

| Parameter | Specification |
| :--- | :--- |
| Exam Code | DVA-C02 |
| Level | Associate |
| Duration | 130 minutes |
| Questions | 65 questions (50 scored, 15 unscored) |
| Question Formats | Multiple choice (1 correct of 4) and multiple response (2 or more correct of 5+) |
| Passing Score | 720 / 1000 (scaled score range: 100 to 1000) |
| Target Audience | Developers with 1+ years of hands-on experience developing, deploying, and debugging cloud-based applications on AWS. |

---

## Exam Domains and Weightings

| Domain | Focus Area | Exam Weight | Official Spec Link |
| :---: | :--- | :---: | :--- |
| **Domain 1** | Development with AWS Services | 32% | [domain-1-development-with-aws-services.md](official-guide/domains/domain-1-development-with-aws-services.md) |
| **Domain 2** | Security | 26% | [domain-2-security.md](official-guide/domains/domain-2-security.md) |
| **Domain 3** | Deployment | 24% | [domain-3-deployment.md](official-guide/domains/domain-3-deployment.md) |
| **Domain 4** | Troubleshooting and Optimization | 18% | [domain-4-troubleshooting-and-optimization.md](official-guide/domains/domain-4-troubleshooting-and-optimization.md) |
| **Scope** | In-Scope Services, Out-of-Scope Services, Concepts & Mentions | - | [in-scope-services.md](official-guide/services/in-scope-services.md) \| [out-of-scope-services.md](official-guide/services/out-of-scope-services.md) \| [technologies-and-concepts.md](official-guide/technologies-and-concepts.md) |

---

## Curated PDF Library and Usage Guide

All PDF materials are stored in [`pdfs/`](./pdfs/) with standardized numerical prefixes:

| File Name | Pages | What It Covers | When and How to Use It |
| :--- | :---: | :--- | :--- |
| **[`00_AWS_DVA-C02_Official_Exam_Guide.pdf`](pdfs/00_AWS_DVA-C02_Official_Exam_Guide.pdf)** | 24 | Official AWS syllabus, task statements across Domains 1–4, technologies and concepts, and in-scope/out-of-scope service lists. | **Step 0 — Scope Calibration**: Read first to anchor syllabus boundaries and verify in-scope AWS developer services. |
| **[`01_AWS_DVA-C02_Comprehensive_Study_Notes.pdf`](pdfs/01_AWS_DVA-C02_Comprehensive_Study_Notes.pdf)** | 37 | Concise domain-by-domain notes, exam triggers, comparison tables, and last-minute cheat sheets across all 4 official domains. | **Step 1 — Rapid Core Review**: Read to build fast recall of developer triggers, numeric limits, and service boundaries. |
| **[`02_AWS_DVA-C02_Detailed_Study_Guide.pdf`](pdfs/02_AWS_DVA-C02_Detailed_Study_Guide.pdf)** | 70 | Deep-dive concepts, implementation mechanics, worked examples, and exam reasoning aligned with all 13 DVA-C02 task areas. | **Step 2 — Deep Implementation Study**: Use alongside the markdown guides in `study-notes/` to master serverless, IAM, DynamoDB, and CI/CD internals. |
| **[`03_AWS_DVA-C02_Practice_Question_Bank.pdf`](pdfs/03_AWS_DVA-C02_Practice_Question_Bank.pdf)** | 119 | 360 scenario-based practice questions with answers and short explanations organized by official domain (Q1–Q360). | **Step 3 — Scenario Question Bank**: Drill domain by domain, then combine with the 387 markdown questions in `practice-exams/`. |

---

## Directory Organization

```
aws/DVA-C02-developer-associate/
├── README.md                                  # Certification hub, PDF roles, and study workflow
├── resources.md                               # External links inventory (AWS docs, SDKs, SAM, X-Ray)
├── pdfs/                                      # Curated offline PDFs (00 through 03)
│   ├── 00_AWS_DVA-C02_Official_Exam_Guide.pdf
│   ├── 01_AWS_DVA-C02_Comprehensive_Study_Notes.pdf
│   ├── 02_AWS_DVA-C02_Detailed_Study_Guide.pdf
│   └── 03_AWS_DVA-C02_Practice_Question_Bank.pdf
├── official-guide/                            # Official AWS Exam Guide specifications
│   ├── AWS-DVA-C02-Official-Exam-Guide.pdf
│   ├── exam-guide-overview.md
│   ├── technologies-and-concepts.md
│   ├── revisions.md
│   ├── domains/                               # Domains 1 to 4 task statements
│   └── services/                              # In-scope, out-of-scope, and service mentions
├── study-notes/                               # Structured developer markdown notes
│   ├── README.md
│   ├── study-guide.md                         # Single-file developer reference & cheat sheet
│   └── sections/                              # 7 modular domain/service guides
└── practice-exams/                            # 6 markdown practice tests (387 questions) + overview
    ├── README.md
    ├── tests-overview.md
    └── practice-test-01.md ... practice-test-06.md
```

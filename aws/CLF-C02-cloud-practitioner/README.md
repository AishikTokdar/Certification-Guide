# AWS Certified Cloud Practitioner (CLF-C02) Study Guide

A structured repository of preparation materials, official blueprints, modular section notes, course slide decks, and 23 practice exam sets for the AWS Certified Cloud Practitioner (CLF-C02) certification exam.

---

## Source Attribution and Credits

This guide consolidates and structures materials derived from the following primary authors and official sources:

1. **Official AWS Certification Documentation**:
   - Portal: [AWS Certified Cloud Practitioner Exam](https://aws.amazon.com/certification/certified-cloud-practitioner/)
   - Exam Guide: [AWS CLF-C02 Official Exam Guide](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html)
   - Official PDF: [Download Official Exam Guide PDF](https://docs.aws.amazon.com/pdfs/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.pdf)
   - Content: Authoritative domain breakdown, task statements (1.1–4.4), technologies and concepts, and in-scope/out-of-scope service catalogs.

2. **Mohammed Abdullah Khan Complete Exam Notes**:
   - Author: Mohammed Abdullah Khan (3x AWS Certified)
   - Resource Portal: [https://www.mohammedabdullahkhan.com/resources](https://www.mohammedabdullahkhan.com/resources)
   - Material: AWS Certified Cloud Practitioner (CLF-C02) Complete Exam Notes ([`pdfs/01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf`](pdfs/01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf)), providing domain-by-domain breakdowns, exam-trigger tables, a master quick-fire contrast table, Feynman self-tests, and per-domain cheatsheets.

3. **Nirav Kanani Open-Source Study Notes Repository**:
   - Repository: [kananinirav/AWS-Certified-Cloud-Practitioner-Notes](https://github.com/kananinirav/AWS-Certified-Cloud-Practitioner-Notes)
   - Content: 19 modular section notes, single-file study outline, architecture diagrams, and 23 practice exam sets (licensed under MIT).

4. **Christian Greciano Notion Study Notes**:
   - Author: Christian Greciano
   - Notion Page: [AWS Cloud Practitioner (CLF-C02) Notion Notes](https://psychedelic-cuticle-e74.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb86c7395e78094a7cfff1bcec54c81)
   - Content: Structured Notion study notes covering Cloud Concepts, Security & Compliance, Core AWS Services, and Billing, Pricing & Support.

5. **Stéphane Maarek AWS Cloud Practitioner Course Slides**:
   - Author: Stéphane Maarek ([DataCumulus](https://www.datacumulus.com/))
   - Material: Full 493-page course slide deck ([`pdfs/02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf`](pdfs/02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf)) covering core AWS services, IAM, EC2, S3, databases, networking, security, and billing.

6. **Tutorials Dojo Video Course Slides**:
   - Author: Jon Bonso ([Tutorials Dojo](https://portal.tutorialsdojo.com/))
   - Material: 1,113-slide visual course deck split across three parts ([`Part 1`](pdfs/03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part1.pdf), [`Part 2`](pdfs/04_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part2.pdf), [`Part 3`](pdfs/05_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part3.pdf)) for rapid visual review and service comparisons.

---

## Exam Specifications

| Parameter | Specification |
| :--- | :--- |
| Exam Code | CLF-C02 |
| Level | Foundational |
| Duration | 90 minutes |
| Questions | 65 questions (50 scored, 15 unscored) |
| Question Formats | Multiple choice (1 correct of 4) and multiple response (2 or more correct of 5+) |
| Passing Score | 700 / 1000 (scaled score range: 100 to 1000, compensatory scoring) |
| Target Audience | Individuals with up to 6 months of exposure to AWS Cloud design, implementation, or operations, seeking to validate overall AWS Cloud fluency. |

---

## Exam Domains and Weightings

The exam tests competencies across four domains:

| Domain | Focus Area | Exam Weight | Official Spec Link |
| :---: | :--- | :---: | :--- |
| **Domain 1** | Cloud Concepts | 24% | [domain-1-cloud-concepts.md](official-guide/domains/domain-1-cloud-concepts.md) |
| **Domain 2** | Security and Compliance | 30% | [domain-2-security-and-compliance.md](official-guide/domains/domain-2-security-and-compliance.md) |
| **Domain 3** | Cloud Technology and Services | 34% | [domain-3-cloud-technology-and-services.md](official-guide/domains/domain-3-cloud-technology-and-services.md) |
| **Domain 4** | Billing, Pricing, and Support | 12% | [domain-4-billing-pricing-and-support.md](official-guide/domains/domain-4-billing-pricing-and-support.md) |
| **Scope** | Complete In-Scope and Out-of-Scope Service Lists | - | [in-scope-services.md](official-guide/services/in-scope-services.md) \| [out-of-scope-services.md](official-guide/services/out-of-scope-services.md) \| [technologies-and-concepts.md](official-guide/technologies-and-concepts.md) |

---

## Curated PDF Library and Usage Guide

All PDF materials are stored in [`pdfs/`](./pdfs/) with standardized numerical prefixes indicating their intended order of use:

| File Name | Pages | What It Covers | When and How to Use It |
| :--- | :---: | :--- | :--- |
| **[`00_AWS_CLF-C02_Official_Exam_Guide.pdf`](pdfs/00_AWS_CLF-C02_Official_Exam_Guide.pdf)** | 32 | Official curriculum, task statements 1.1 through 4.4, technologies and concepts, in-scope and out-of-scope service lists, and scoring rules published by AWS. | **Step 0 — Scope Calibration (Day 1)**: Review first to anchor syllabus boundaries and verify which AWS services are tested at a foundational level. |
| **[`01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf`](pdfs/01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf)** | 28 | Complete exam notes by Mohammed Abdullah Khan. Domain-by-domain breakdown (1.1–4.6), exam-trigger tables, master quick-fire contrast table, exam traps, Feynman self-tests, and per-domain cheatsheets. | **Step 1 — Core Textbook (Days 2 to 5)**: Read cover-to-cover to build breadth across all 4 domains; review each domain cheatsheet at the end of every chapter. |
| **[`02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf`](pdfs/02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf)** | 493 | Complete AWS Cloud Practitioner lecture slide deck by Stéphane Maarek covering IAM, EC2, EBS/EFS, ELB/ASG, S3, RDS/DynamoDB, VPC, Route 53, CloudFront, security, and billing. | **Step 2 — Visual Lecture Reference**: Use alongside modular markdown notes when you want slide diagrams, pricing tables, and console walkthroughs. |
| **[`03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part1.pdf`](pdfs/03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part1.pdf)** | 371 | Tutorials Dojo video course deck by Jon Bonso (Pages 1–371): Exam overview, cloud computing fundamentals, global infrastructure, IAM, and core compute services. | **Step 3A — Visual Deep Dive (Part 1)**: Reference for Domain 1 and early Domain 3 core compute and identity slides. |
| **[`04_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part2.pdf`](pdfs/04_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part2.pdf)** | 371 | Tutorials Dojo video course deck by Jon Bonso (Pages 372–742): Storage, databases, networking, content delivery, and decoupling services. | **Step 3B — Visual Deep Dive (Part 2)**: Reference for Domain 3 storage, database, and VPC networking comparisons. |
| **[`05_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part3.pdf`](pdfs/05_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part3.pdf)** | 371 | Tutorials Dojo video course deck by Jon Bonso (Pages 743–1113): Security, compliance, monitoring, pricing/support plans, Well-Architected comparisons, and durability use cases. | **Step 3C — Visual Deep Dive (Part 3)**: Reference for Domain 2 security tools, Domain 4 billing/support tiers, and final comparison tables. |

---

## Directory Organization

```
aws/CLF-C02-cloud-practitioner/
├── README.md                                  # Certification hub, PDF roles, and study workflow
├── resources.md                               # External links inventory (docs, courses, whitepapers)
├── pdfs/                                      # Curated and sequenced offline PDFs
│   ├── 00_AWS_CLF-C02_Official_Exam_Guide.pdf
│   ├── 01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf
│   ├── 02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf
│   ├── 03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part1.pdf
│   ├── 04_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part2.pdf
│   └── 05_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part3.pdf
├── official-guide/                            # Official AWS Exam Guide specification
│   ├── AWS-CLF-C02-Official-Exam-Guide.pdf
│   ├── exam-guide-overview.md
│   ├── technologies-and-concepts.md
│   ├── revisions.md
│   ├── domains/                               # Domains 1 to 4 task statements
│   └── services/                              # In-scope and out-of-scope service lists
├── study-notes/                               # Modular topic breakdown
│   ├── README.md                              # Categorized section index
│   ├── study-guide.md                         # Single-file study outline
│   ├── images/                                # Architecture and workflow diagrams
│   └── sections/                              # 19 topic markdown files
└── practice-exams/                            # 23 practice exam sets with explanations
    ├── README.md
    ├── tests-overview.md
    └── practice-test-01.md ... practice-test-23.md
```

---

## Recommended 5-Step Study Workflow

1. **Scope Alignment**:
   Review [official-guide/exam-guide-overview.md](official-guide/exam-guide-overview.md) and cross-reference [official-guide/services/in-scope-services.md](official-guide/services/in-scope-services.md).

2. **Core Reading**:
   Read [pdfs/01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf](pdfs/01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf) by Mohammed Abdullah Khan and [Christian Greciano's Notion Notes](https://psychedelic-cuticle-e74.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb86c7395e78094a7cfff1bcec54c81).

3. **Topic Deep Dives**:
   Work through the 19 modular sections in [study-notes/sections/](study-notes/sections/) and consult [pdfs/02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf](pdfs/02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf) for visual walkthroughs.

4. **Service Comparisons**:
   Use the Tutorials Dojo slide decks ([Part 1](pdfs/03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part1.pdf), [Part 2](pdfs/04_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part2.pdf), [Part 3](pdfs/05_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides_Part3.pdf)) to clarify overlapping services (Trusted Advisor vs Inspector vs Config, Budgets vs Cost Explorer, EBS vs EFS vs S3).

5. **Practice and Verification**:
   Complete the 23 practice test sets in [practice-exams/](practice-exams/) and review every missed explanation before exam day.

---

## Credits & Attribution

- **Mohammed Abdullah Khan**: Author of the complete exam notes ([mohammedabdullahkhan.com/resources](https://www.mohammedabdullahkhan.com/resources)), incorporated in `01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf`.
- **Nirav Kanani**: Creator of the [AWS-Certified-Cloud-Practitioner-Notes](https://github.com/kananinirav/AWS-Certified-Cloud-Practitioner-Notes) repository, whose 19 modular sections and 23 practice exam sets are structured under `study-notes/` and `practice-exams/` under the MIT License.
- **Christian Greciano**: Compiler of the [AWS Cloud Practitioner (CLF-C02) Notion Notes](https://psychedelic-cuticle-e74.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb86c7395e78094a7cfff1bcec54c81).
- **Stéphane Maarek**: Author of the AWS Certified Cloud Practitioner course slides ([DataCumulus](https://www.datacumulus.com/)), provided in `02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf`.
- **Jon Bonso / Tutorials Dojo**: Author of the Tutorials Dojo video course slides ([portal.tutorialsdojo.com](https://portal.tutorialsdojo.com/)), provided across `03`–`05` PDFs.
- **Amazon Web Services**: For official exam blueprint specifications, domain guidelines, and training materials.

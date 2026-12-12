# AWS Certified Cloud Practitioner (CLF-C02) Reference Links

A categorized catalog of official AWS documentation, author portals, community study repositories, and training links for the AWS Certified Cloud Practitioner (CLF-C02) exam.

---

## Primary Study Sources and Author Credits

1. **Official AWS Exam Guide and Syllabus**:
   - URL: [https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html](https://docs.aws.amazon.com/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.html)
   - Portal: [AWS Certified Cloud Practitioner Official Portal](https://aws.amazon.com/certification/certified-cloud-practitioner/)
   - Official PDF: [Download Official Exam Guide PDF](https://docs.aws.amazon.com/pdfs/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.pdf)
   - Description: Authoritative syllabus outlining exam domains (24%/30%/34%/12%), task statements (1.1–4.4), technologies and concepts, and in-scope/out-of-scope AWS services.

2. **Mohammed Abdullah Khan Complete Exam Notes**:
   - Author: Mohammed Abdullah Khan (3x AWS Certified)
   - Resource Portal: [https://www.mohammedabdullahkhan.com/resources](https://www.mohammedabdullahkhan.com/resources)
   - Material: AWS Certified Cloud Practitioner (CLF-C02) Complete Exam Notes (`01_AWS_CLF-C02_Comprehensive_Study_Notes.pdf`), providing domain-by-domain breakdowns, exam-trigger tables, a master quick-fire contrast table, Feynman self-tests, and per-domain cheatsheets.

3. **Community study notes and practice tests**, curated by [Aishik Tokdar](https://github.com/AishikTokdar):
   - [Study guide](study-notes/study-guide.md) and [practice test overview](practice-exams/tests-overview.md). See the [MIT notice](../../licenses/clf-c02-community-MIT.txt).
   - Material: 19 modular section notes, study outline, architecture diagrams, and 23 practice exam sets (`study-notes/` and `practice-exams/`).

4. **Christian Greciano Notion Study Notes**:
   - Author: Christian Greciano
   - Notion Page: [AWS Cloud Practitioner (CLF-C02) Notion Notes](https://psychedelic-cuticle-e74.notion.site/AWS-Cloud-Practitioner-CLF-C02-1cb86c7395e78094a7cfff1bcec54c81)
   - Material: Structured Notion study notes covering Cloud Concepts, Security & Compliance, Core AWS Services, and Billing/Pricing/Support.

5. **Stéphane Maarek AWS Cloud Practitioner Course Slides**:
   - Author: Stéphane Maarek ([DataCumulus](https://www.datacumulus.com/))
   - Material: Complete 493-page course slide deck (`02_AWS_CLF-C02_Course_Slides_Stephane_Maarek.pdf`).

6. **Tutorials Dojo Video Course Slides**:
   - Author: Jon Bonso ([Tutorials Dojo Portal](https://portal.tutorialsdojo.com/))
   - Material: Comprehensive 1,113-slide visual course deck (`03_AWS_CLF-C02_Tutorials_Dojo_Video_Course_Slides.pdf`).

---

## Official AWS Training and Examination Portals

| Resource | Purpose | Link |
| :--- | :--- | :--- |
| AWS Certification Exam Portal | Official registration, scheduling, policies, and exam overview | [AWS CLF-C02 Homepage](https://aws.amazon.com/certification/certified-cloud-practitioner/) |
| Official Exam Guide (PDF) | Full PDF syllabus including task statements and service listings | [Download Official PDF](https://docs.aws.amazon.com/pdfs/aws-certification/latest/cloud-practitioner-02/cloud-practitioner-02.pdf) |
| AWS Skill Builder | Cloud Practitioner Essentials course and Official Practice Question Set | [AWS Skill Builder](https://explore.skillbuilder.aws/) |
| AWS Cloud Adoption Framework (CAF) | Six perspectives (Business, People, Governance, Platform, Security, Operations) | [AWS CAF Overview](https://aws.amazon.com/cloud-adoption-framework/) |
| AWS Well-Architected Framework | Six architectural pillars and design principles | [AWS Well-Architected Docs](https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html) |

---

## Core AWS Documentation by CLF-C02 Domain

### Domain 1: Cloud Concepts & Well-Architected Framework
- [Overview of Amazon Web Services](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html): Core benefits of cloud computing, global infrastructure, and service categories.
- [AWS Global Infrastructure](https://aws.amazon.com/about-aws/global-infrastructure/): Regions, Availability Zones, Edge Locations, and Local Zones.

### Domain 2: Security and Compliance
- [AWS Shared Responsibility Model](https://aws.amazon.com/compliance/shared-responsibility-model/): Security OF the cloud vs Security IN the cloud.
- [AWS IAM User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html): Root user best practices, users, groups, roles, policies, and MFA.
- [AWS Artifact](https://docs.aws.amazon.com/artifact/latest/ug/what-is-aws-artifact.html) & [AWS Shield / WAF](https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html): Compliance reports, DDoS protection, and L7 filtering.

### Domain 3: Cloud Technology and Services
- [Amazon EC2](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/concepts.html), [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html), & [Elastic Beanstalk](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html): Compute options and EC2 pricing models.
- [Amazon S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html), [Amazon EBS](https://docs.aws.amazon.com/ebs/latest/userguide/what-is-ebs.html), & [Amazon EFS](https://docs.aws.amazon.com/efs/latest/ug/whatisefs.html): Object, block, and file storage.
- [Amazon RDS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html) & [Amazon DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html): Managed relational and NoSQL databases.
- [Amazon VPC](https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html), [Amazon Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html), & [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html): Networking, DNS, and CDN.

### Domain 4: Billing, Pricing, and Support
- [AWS Pricing Calculator](https://calculator.aws/) & [AWS Cost Explorer](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html): Cost estimation and historical spend analysis.
- [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html) & [AWS Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html): Spend alerts and best-practice checks.
- [AWS Support Plans](https://aws.amazon.com/premiumsupport/plans/): Basic, Developer, Business, Enterprise On-Ramp, and Enterprise support tiers.

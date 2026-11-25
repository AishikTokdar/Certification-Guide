# AWS Certified Developer - Associate (DVA-C02) Complete Study Guide

A consolidated single-file reference covering all four DVA-C02 exam domains, high-frequency decision rules, numeric limits, and exam traps. For deep-dive coverage, see the 7 modular guides in [`sections/`](README.md).

---

## Exam Blueprint Summary

| Domain | Weight | Core Services & Concepts |
| :--- | :---: | :--- |
| **1. Development with AWS Services** | 32% | Lambda, API Gateway, DynamoDB, SQS, SNS, EventBridge, Step Functions, Kinesis, ElastiCache, S3, OpenSearch, AppSync |
| **2. Security** | 26% | IAM, STS (`AssumeRole`, `ExternalId`), Cognito User/Identity Pools, KMS, Secrets Manager, SSM Parameter Store, S3 Encryption |
| **3. Deployment** | 24% | CodePipeline, CodeBuild (`buildspec.yml`), CodeDeploy (`appspec.yml`), CloudFormation, SAM, CDK, Elastic Beanstalk, ECS/ECR |
| **4. Troubleshooting and Optimization** | 18% | CloudWatch Logs/Metrics/EMF, AWS X-Ray (Annotations vs Metadata), CloudTrail, RDS Proxy, DAX, Lambda tuning |

---

## Quick-Fire Service Selection Matrix

| Scenario Requirement | Best AWS Service / Feature |
| :--- | :--- |
| Store DB password + auto-rotate every 30 days | **AWS Secrets Manager** |
| Store config strings / secrets at lowest cost without native rotation | **AWS Systems Manager Parameter Store** |
| User sign-up/sign-in + JWTs for API Gateway | **Amazon Cognito User Pools** |
| Exchange social/User Pool token for temporary AWS IAM credentials | **Amazon Cognito Identity Pools** |
| Prevent confused deputy in cross-account third-party `AssumeRole` | **`sts:ExternalId`** condition in trust policy |
| Microsecond read caching for DynamoDB (eventually consistent) | **Amazon DynamoDB Accelerator (DAX)** |
| Connection pooling for Lambda -> Amazon RDS | **Amazon RDS Proxy** |
| Encrypt files > 4 KB using KMS | **Envelope Encryption (`kms:GenerateDataKey`)** |
| Strict FIFO ordering + deduplication per group | **Amazon SQS FIFO** (`MessageGroupId`, `MessageDeduplicationId`) |
| Fan-out one event to multiple SQS queues | **Amazon SNS -> SQS** (with Message Filtering) |
| Route events from AWS/SaaS/custom apps by JSON content | **Amazon EventBridge** |
| Long-running workflow (up to 1 year) + human approval | **AWS Step Functions Standard** (`.waitForTaskToken`) |
| High-volume short workflow (< 5 min, >100k/s) | **AWS Step Functions Express** |
| Real-time streaming with replay + custom consumers | **Amazon Kinesis Data Streams** |
| Zero-code streaming delivery to S3/Redshift/OpenSearch | **Amazon Data Firehose** |
| Low-cost RESTful API with JWT auth (no caching/WAF needed) | **API Gateway HTTP API** |
| Enterprise API with caching, WAF, VTL, usage plans | **API Gateway REST API** |
| Local testing/debugging of Lambda + API Gateway | **AWS SAM (`sam local invoke` / `sam local start-api`)** |
| Indexable custom attributes in AWS X-Ray traces | **X-Ray Annotations** (not Metadata) |
| Emit custom CloudWatch metrics from Lambda with zero API latency | **CloudWatch Embedded Metric Format (EMF)** |

---

## Critical Numbers to Memorize

- **Lambda**: Default timeout **3s**, max timeout **15 min (900s)**; Memory **128 MB – 10,240 MB** (`1,769 MB = 1 vCPU`); `/tmp` **512 MB – 10 GB**; Direct `.zip` **50 MB** (250 MB unzipped w/ layers), Container **10 GB**; Max layers **5**; Default regional concurrency **1,000**.
- **API Gateway**: Max integration timeout **29 seconds** (hard limit for standard APIs); Default account throttle **10,000 RPS / 5,000 burst**; REST API cache TTL **0–3600s** (default **300s**).
- **SQS**: Max message size **256 KB** (up to 2 GB via Extended Client + S3); Visibility timeout default **30s**, max **12 hours**; Long polling max **20s**; Retention **1 min – 14 days** (default **4 days**); FIFO deduplication window **5 minutes**.
- **DynamoDB**: Max item size **400 KB**; 1 WCU = **1 KB/s**; 1 RCU = **4 KB/s** (strong) or **2 x 4 KB/s** (eventual); LSI max **5** (at creation, 10 GB per PK limit); GSI max **20** (anytime, eventual consistency only); Streams retention **24 hours**.
- **Kinesis Data Streams**: **1 MB/s or 1,000 records/s IN** per shard; **2 MB/s OUT** per shard (shared) or 2 MB/s per consumer with Enhanced Fan-Out; Retention **24h – 365 days**.
- **KMS**: Direct `Encrypt`/`Decrypt` max payload **4 KB** (use `GenerateDataKey` envelope encryption for > 4 KB).
- **S3**: Max object size **5 TB**; Single PUT max **5 GB**; Multipart upload recommended **> 100 MB**, required **> 5 GB**.

---

## Top DVA-C02 Exam Traps

1. **API Keys are NOT authorization**: API Gateway API keys + Usage Plans only control throttling/quotas. Always pair with IAM, Cognito, or a Lambda Authorizer for security.
2. **SQS + Lambda batch failures**: Without `ReportBatchItemFailures`, a single failed message in a batch causes the **entire batch** to be retried.
3. **SQS Visibility Timeout < Lambda Timeout**: Causes duplicate concurrent executions. Always set SQS Visibility Timeout to **>= 6x Lambda timeout**.
4. **VPC Lambda has no public IP**: Even if placed in a public subnet, a Lambda in a VPC cannot reach the internet without a **NAT Gateway** (or VPC Endpoints for AWS services).
5. **X-Ray Annotations vs Metadata**: Only **Annotations** are indexed and searchable in filter expressions; **Metadata** is unindexed.
6. **GSI Throttling**: If a DynamoDB GSI runs out of WCU, **writes to the base table are also throttled**.
7. **KMS Key Policy**: Unlike IAM, a KMS CMK requires an explicit statement in its **Key Policy** trusting the account (`arn:aws:iam::ACCOUNT_ID:root`) before IAM policies can grant access to that key.
8. **CORS on Lambda Proxy**: Enabling CORS in the API Gateway console only configures the `OPTIONS` mock; the Lambda function itself must still return `Access-Control-Allow-Origin` on `GET`/`POST` responses.

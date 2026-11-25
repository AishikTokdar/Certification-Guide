# 02. AWS Lambda and Serverless Patterns

**Exam Weight:** Domain 1 — Development with AWS Services (32%), Domain 4 — Troubleshooting and Optimization (18%)  
**Task Statements:** 1.2 (Develop code for AWS Lambda), 4.3 (Optimize applications)

---

## 1. Execution Environment and Lifecycle

1. **Init Phase** (`INIT`, max 10s for standard init): Downloads code/layers, starts runtime, runs **static initialization code outside the handler** (SDK clients, DB connection pools, config loading).
2. **Invoke Phase** (`INVOKE`, up to **15 minutes / 900s**, default **3s**): Runs the handler function.
3. **Shutdown Phase**: Fires `SIGTERM` if Extensions API is registered before reclaiming the environment.

### Optimization & Cold Starts
- **Memory & CPU**: Configurable from **128 MB to 10,240 MB** (1 MB increments). **vCPU scales linearly with memory** (1,769 MB = 1 full vCPU). Increasing memory can reduce both duration and total cost for CPU-bound tasks.
- **Ephemeral Storage (`/tmp`)**: Default **512 MB**, configurable up to **10,240 MB (10 GB)**. Persists across warm invocations in the same execution environment.
- **Deployment Package Limits**:
  - Direct `.zip` upload: **50 MB** (compressed), **250 MB** (uncompressed including layers).
  - Container image (ECR): up to **10 GB**.
- **Execution Reuse**: Initialize SDK clients (`boto3.client(...)`), DB connections, and `/tmp` cached assets **outside** the handler so warm invocations reuse them.
- **Lambda SnapStart**: Pre-initializes Java, Python, and .NET functions and caches an encrypted snapshot of memory/disk to cut cold starts from seconds to sub-second.

---

## 2. Concurrency: Unreserved, Reserved, and Provisioned

- **Account Regional Concurrency Quota**: Default **1,000** concurrent executions shared across all functions in a Region.
- **Burst Scaling**: Up to 1,000 concurrent executions per 10 seconds (after initial burst).
- **Reserved Concurrency**:
  - Guarantees a maximum concurrency pool for a specific function AND acts as a **hard throttle limit** (e.g., set to `0` to temporarily disable a function, or cap concurrency to protect a downstream RDS database).
  - No extra cost.
- **Provisioned Concurrency**:
  - Keeps a specified number of execution environments **pre-initialized and warm** at all times.
  - Eliminates cold starts. Incurs continuous charges even when idle.
  - **Best practice**: Pair with **Application Auto Scaling** to scale provisioned concurrency on a schedule or target utilization.

---

## 3. Invocation Models and Error Handling

| Invocation Model | Callers | Retry Behavior | Failure Handling |
| :--- | :--- | :--- | :--- |
| **Synchronous** | API Gateway, ALB, CLI/SDK (`RequestResponse`), Cognito | **No automatic Lambda retries**; caller handles retries | Return error directly to caller |
| **Asynchronous** | S3, SNS, EventBridge, SES, CLI (`Event`) | Lambda retries **2 times** (total 3 attempts) with backoff; max event age 60s–6h | **Lambda Destinations** (`OnSuccess`, `OnFailure` -> SQS/SNS/EventBridge/Lambda) or **DLQ** (SQS/SNS) |
| **Event Source Mapping (Poll-based)** | SQS, Kinesis Data Streams, DynamoDB Streams, MSK | Lambda polls batches and retries; **Kinesis/DDB Streams block the shard** until item expires or succeeds | **BisectBatchOnFunctionError**, `MaximumRetryAttempts`, `MaximumRecordAgeInSeconds`, **`OnFailure` Destination**; for SQS use **`ReportBatchItemFailures`** to avoid reprocessing successful items in a batch |

**Critical SQS + Lambda Exam Rule:**
- When a Lambda function processes an SQS batch of 10 messages and message #7 fails, returning a normal exception retries **all 10 messages** unless you enable **`FunctionResponseTypes: ["ReportBatchItemFailures"]`** and return `{"batchItemFailures": [{"itemIdentifier": "<messageId>"}]}`.
- Set the **SQS Visibility Timeout** to at least **6x the Lambda function timeout** so messages don't become visible again while still processing.

---

## 4. VPC Networking, Layers, Extensions, and Versions

- **Lambda in a VPC**:
  - Needed only to access **private VPC resources** (RDS, ElastiCache, internal ALB).
  - Lambda uses **Hyperplane ENIs** attached to private subnets; does **not** get a public IP even in a public subnet.
  - To reach AWS public APIs or the internet from a VPC-connected Lambda: route through a **NAT Gateway** or use **VPC Endpoints** (Gateway Endpoint for S3/DynamoDB, Interface Endpoint for Secrets Manager/SQS/SNS).
- **Lambda Layers**: Share common libraries, custom runtimes, or dependencies across functions. Up to **5 layers** per function; total unzipped size (function + layers) <= **250 MB**.
- **Versions & Aliases**:
  - `$LATEST` is mutable; published versions (`1`, `2`, `3`) are **immutable** (code + config).
  - **Aliases** (`dev`, `prod`) are mutable pointers to versions and support **weighted traffic shifting** (e.g., 90% v1 / 10% v2) for canary deployments with CodeDeploy.
- **Lambda Function URLs**: Dedicated HTTPS endpoint for a single Lambda function without API Gateway (supports `AWS_IAM` or `NONE` auth and CORS).

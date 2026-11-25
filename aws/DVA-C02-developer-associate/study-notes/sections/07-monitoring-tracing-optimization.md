# 07. Monitoring, Tracing, Troubleshooting, and Optimization

**Exam Weight:** Domain 4 — Troubleshooting and Optimization (18%)  
**Task Statements:** 4.1 (Assist in root cause analysis), 4.2 (Instrument code for observability), 4.3 (Optimize applications)

---

## 1. Amazon CloudWatch for Developers

- **CloudWatch Logs**:
  - Lambda sends `stdout`/`stderr` to `/aws/lambda/<function-name>` automatically (requires `logs:CreateLogGroup`, `logs:CreateLogStream`, `logs:PutLogEvents` in the execution role).
  - EC2/On-Premises require the **Unified CloudWatch Agent** to ship application logs and OS-level memory/disk metrics.
  - **CloudWatch Logs Insights**: Interactive SQL-like query engine to parse JSON logs, calculate percentiles, and find error spikes.
  - **Metric Filters**: Extract custom CloudWatch metrics from log patterns (e.g., `ERROR` count) and trigger Alarms.
  - **Subscription Filters**: Stream logs in real time to **Kinesis Data Streams**, **Kinesis Data Firehose**, or **Lambda**.
- **Embedded Metric Format (EMF)**:
  - Print structured JSON logs with `_aws` metadata to `stdout` in Lambda/ECS; CloudWatch automatically extracts **custom metrics asynchronously** with **zero `PutMetricData` API latency or throttling**.
- **Custom Metrics**:
  - Standard resolution: **1-minute** granularity.
  - High resolution: down to **1-second** granularity (`StorageResolution: 1`).

---

## 2. AWS X-Ray (Distributed Tracing)

- Traces requests end-to-end across API Gateway, Lambda, SQS, SNS, DynamoDB, EC2, ECS, and HTTP calls to build a **Service Map**.
- **How X-Ray Works**:
  - **X-Ray SDK**: Instruments your code (patches AWS SDK clients and HTTP libraries) and sends UDP trace segments to the **X-Ray Daemon** (or AWS Distro for OpenTelemetry collector) on port **2000**.
  - On **AWS Lambda**: Simply enable **Active Tracing** in Lambda config and grant `AWSXRayDaemonWriteAccess` — AWS manages the daemon automatically.
  - On **EC2 / ECS**: Run the X-Ray daemon as a background service or **sidecar container**.
- **Segments, Subsegments, Annotations, and Metadata**:
  - **Segments**: Represent each service/compute unit in the trace.
  - **Subsegments**: Break down specific downstream calls (e.g., a DynamoDB query or custom function) inside a segment.
  - **Annotations**: Key-value pairs that **ARE indexed** and searchable via X-Ray Filter Expressions (e.g., `annotation.orderId = "123"`).
  - **Metadata**: Arbitrary JSON objects that are **NOT indexed** (used for debugging context like full request payloads).
- **Trace Context Propagation**: Uses the **`X-Amzn-Trace-Id`** HTTP header across services.
- **Sampling Rules**: Default is **1 request/sec + 5% of additional requests** to control tracing overhead and cost.

---

## 3. Troubleshooting Common Exam Scenarios

| Symptom / Error | Likely Cause | Fix |
| :--- | :--- | :--- |
| **Lambda `AccessDeniedException` on S3/DynamoDB** | Execution role missing service permissions | Attach least-privilege IAM policy to the Lambda Execution Role |
| **Lambda `Task timed out after 3.00 seconds`** | Default 3s timeout too short, or VPC Lambda trying to reach public endpoint without NAT/VPC Endpoint | Increase timeout (up to 900s), add VPC Endpoint or NAT Gateway |
| **Lambda `Unable to import module`** | Wrong handler name, missing dependencies in zip, or wrong zip folder structure | Fix handler (`file.function`), zip contents (not parent folder), or use Lambda Layer |
| **API Gateway `502 Bad Gateway`** | Lambda Proxy returned malformed JSON (missing `statusCode` or non-string `body`) | Return valid `{statusCode, headers, body: JSON.stringify(...)}` |
| **API Gateway `403 Missing Authentication Token`** | Wrong resource path or HTTP method, or Private API called outside VPC | Verify URL path/method, deploy stage, or check VPC Endpoint |
| **API Gateway `429 Too Many Requests`** | Exceeded stage/usage plan/account burst or rate limit | Implement exponential backoff with jitter, enable caching, or raise usage plan |
| **DynamoDB `ProvisionedThroughputExceededException`** | Exceeded RCU/WCU or hot partition key | Switch to On-Demand, enable Auto Scaling, use DAX, or improve PK cardinality |
| **EC2 `IMDSv2 401 Unauthorized`** | Outdated AWS SDK or hop limit = 1 inside Docker container | Upgrade SDK, use `PUT` token, or set `HttpPutResponseHopLimit = 2` for containers |
| **CodeDeploy `LifecycleEvent` failed** | `appspec.yml` script failed or instance IAM role/CodeDeploy agent missing | Check `/var/log/aws/codedeploy-agent/codedeploy-agent.log` and `appspec.yml` permissions |

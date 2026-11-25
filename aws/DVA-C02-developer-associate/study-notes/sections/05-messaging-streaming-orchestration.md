# 05. Messaging, Streaming, and Orchestration

**Exam Weight:** Domain 1 — Development with AWS Services (32%)  
**Task Statements:** 1.1 (Develop code for applications hosted on AWS)

---

## 1. Amazon SQS (Simple Queue Service)

| Feature | SQS Standard Queue | SQS FIFO Queue |
| :--- | :--- | :--- |
| **Throughput** | Nearly unlimited TPS | 300 TPS default; **3,000 TPS** with batching (up to 70,000+ with high-throughput FIFO mode) |
| **Ordering** | Best-effort (not guaranteed) | Strictly preserved within each **`MessageGroupId`** |
| **Delivery** | At-least-once (duplicates possible; consumers must be **idempotent**) | **Exactly-once** processing (5-minute deduplication window via `MessageDeduplicationId` or `ContentBasedDeduplication`) |
| **Naming** | Any valid queue name | Must end in **`.fifo`** |

### Key SQS Parameters
- **Visibility Timeout**: Default **30s** (max 12h). Hides a message from other consumers while being processed. Call `ChangeMessageVisibility` to extend dynamically if processing takes longer.
- **Long Polling (`ReceiveMessageWaitTimeSeconds` = 1–20s)**: Reduces empty responses and lowers cost compared to Short Polling (`0s`).
- **Dead-Letter Queue (DLQ)**: Captures messages that fail after `maxReceiveCount` attempts. **Standard -> Standard**, **FIFO -> FIFO** (cannot mix types). Use **DLQ Redrive** to replay fixed messages back to the source queue.
- **Delay Queues / `DelaySeconds`**: Postpones initial delivery of messages (0–900s).
- **Message Size Limit**: **256 KB** (for payloads up to 2 GB, use the **Amazon SQS Extended Client Library** backed by S3).

---

## 2. Amazon SNS and Amazon EventBridge

- **Amazon SNS (Pub/Sub Fan-out)**:
  - Push-based messaging to Lambda, SQS, HTTP/S, Email, SMS, Mobile Push.
  - **SNS + SQS Fan-out**: Publish once to an SNS topic and deliver in parallel to multiple independent SQS queues.
  - **SNS Message Filtering**: Filter policies on message attributes so subscribers only receive relevant messages (saves Lambda invocations and costs).
  - **SNS FIFO**: Works exclusively with **SQS FIFO** queues for strict ordering + fan-out.
- **Amazon EventBridge**:
  - Serverless **event bus** for event-driven architectures.
  - Supports **AWS Service events**, **SaaS partner events**, and **Custom application events**.
  - **Content-based Filtering**: Matches rules against any JSON field in the event payload.
  - **EventBridge Scheduler**: Scalable cron/one-time scheduling across millions of jobs.
  - **Schema Registry**: Discovers event schemas and generates strongly-typed code bindings for Java, Python, TypeScript, and Go.
  - **Event Archive & Replay**: Record events and replay them for debugging or disaster recovery.

---

## 3. AWS Step Functions

Orchestrates multi-step serverless workflows using **Amazon States Language (ASL)** JSON definitions (`Task`, `Choice`, `Parallel`, `Map`, `Wait`, `Pass`, `Fail`, `Succeed`).

| Feature | Standard Workflow | Express Workflow |
| :--- | :--- | :--- |
| **Max Duration** | **1 year** | **5 minutes** |
| **Execution Semantics** | **Exactly-once** | **At-least-once** (Async) or At-most-once (Sync) |
| **Throughput** | 2,000/sec start rate | 100,000+/sec start rate |
| **Pricing** | Per **state transition** | Per execution count + duration + memory |
| **Use Case** | Long-running order processing, human approvals (`.waitForTaskToken`), audit trails | High-volume IoT ingestion, streaming ETL, short API backends |

- **Error Handling in ASL**: Built-in `Retry` (exponential backoff, `MaxAttempts`, `BackoffRate`) and `Catch` blocks for graceful fallback states.
- **Callback Pattern (`.waitForTaskToken`)**: Pauses execution indefinitely until an external worker or human calls `SendTaskSuccess` / `SendTaskFailure` with the task token.

---

## 4. Amazon Kinesis: Data Streams vs Data Firehose

| Feature | Kinesis Data Streams (KDS) | Amazon Data Firehose |
| :--- | :--- | :--- |
| **Model** | Real-time streaming storage + custom consumers | Fully managed serverless ETL/delivery pipeline |
| **Latency** | Real-time (~200 ms with **Enhanced Fan-Out** HTTP/2; ~1s standard) | Near real-time (buffer 60s–900s or 1–128 MB) |
| **Scaling** | Provisioned (manage shards: **1 MB/s or 1,000 records/s IN**, **2 MB/s OUT** per shard) or **On-Demand** | Automatic scaling |
| **Retention** | 24h default, up to **365 days** (supports replay) | Zero storage (streams directly to S3, Redshift, OpenSearch, Splunk) |
| **Common Exam Trap** | `ProvisionedThroughputExceededException` -> increase shards (`UpdateShardCount`), use random/high-cardinality `PartitionKey`, or implement exponential backoff | Need zero-code streaming directly to S3/Redshift in Parquet? Choose **Firehose** |

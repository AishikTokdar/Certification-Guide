# 04. Amazon DynamoDB and Application Data Stores

**Exam Weight:** Domain 1 — Development with AWS Services (32%), Domain 4 — Troubleshooting and Optimization (18%)  
**Task Statements:** 1.3 (Use data stores in application development), 4.3 (Optimize applications)

---

## 1. DynamoDB Keys, Indexes, and Capacity Math

### Keys and Access Patterns
- **Partition Key (PK)** only, or **Composite Key (PK + Sort Key / SK)**.
- Choose a **high-cardinality PK** (e.g., `user_id`, `order_id`, or composite `tenant#date`) to distribute traffic evenly and prevent **hot partitions** (`ProvisionedThroughputExceededException`).
- **Query vs Scan**:
  - **`Query`**: Efficiently looks up items by exact `PK` (and optional `SK` condition like `begins_with`, `between`, `>`). Always prefer `Query`.
  - **`Scan`**: Reads **every item** in the table/index; slow and expensive. Use `FilterExpression` carefully (applied *after* RCU consumption). Parallel scans (`Segment` / `TotalSegments`) speed up full-table exports.

### LSI vs GSI Comparison
| Feature | Local Secondary Index (LSI) | Global Secondary Index (GSI) |
| :--- | :--- | :--- |
| **Creation Time** | **Must be created at table creation** (cannot add/delete later) | Can be added, modified, or deleted **anytime** |
| **Partition Key** | **Same PK** as base table, different SK | **Different PK** (and optional SK) from base table |
| **Throughput** | Shares base table's RCU/WCU | Has its **own independent RCU/WCU** (throttled GSI can cause backpressure on base table writes) |
| **Consistency** | Supports **Strongly Consistent** and Eventually Consistent reads | **Eventually Consistent** reads only |
| **Item Collection Limit** | Max **10 GB** per partition key value | No 10 GB limit |
| **Max Count** | Up to **5 LSIs** per table | Up to **20 GSIs** per table (default quota) |

### RCU and WCU Calculation Formulas (Memorize!)
- **1 WCU** = 1 write/sec for an item up to **1 KB** (rounded up to nearest 1 KB). Transactional writes cost **2x WCU**.
- **1 RCU** =
  - **1 Strongly Consistent** read/sec up to **4 KB** (rounded up to nearest 4 KB).
  - **2 Eventually Consistent** reads/sec up to **4 KB**.
  - Transactional reads cost **2x RCU**.
- *Example*: 10 strongly consistent reads/sec of 6 KB items -> `ceil(6 / 4) = 2` blocks * 10 = **20 RCU**. If eventually consistent: `20 / 2` = **10 RCU**.

---

## 2. Advanced DynamoDB Features

- **DAX (DynamoDB Accelerator)**: In-memory cache delivering **microsecond** read latency for read-heavy workloads. Uses the same DynamoDB API calls (write-through). **Does NOT support** Strongly Consistent reads (falls back to DynamoDB) or write-heavy workloads.
- **DynamoDB Streams**: Ordered log of item-level changes (`KEYS_ONLY`, `NEW_IMAGE`, `OLD_IMAGE`, `NEW_AND_OLD_IMAGES`), retained for **24 hours**. Triggers Lambda for event-driven workflows or replication.
- **Time to Live (TTL)**: Automatically deletes expired items using an epoch timestamp attribute at **zero WCU cost**. Deletion happens within ~48 hours (not immediate; filter expired items in app queries if strict timing is needed).
- **Optimistic Locking**: Use a `version` attribute with `ConditionExpression: "version = :expectedVersion"` on `UpdateItem`/`PutItem` to prevent lost updates (`ConditionalCheckFailedException`).
- **ACID Transactions**: `TransactWriteItems` / `TransactGetItems` across up to 100 items or 4 MB across one or more tables in the same Region.

---

## 3. ElastiCache, RDS Proxy, OpenSearch, and S3 for Developers

- **Amazon ElastiCache (Redis OSS / Valkey vs Memcached)**:
  - **Redis/Valkey**: Persistence, replication (Multi-AZ), Pub/Sub, sorted sets (leaderboards), Lua scripting, cluster mode.
  - **Memcached**: Multi-threaded, pure in-memory key-value cache, horizontal sharding, no persistence/replication.
  - **Caching Strategies**:
    - **Lazy Loading**: Cache on miss (`Cache Miss -> Read DB -> Write Cache`). Only caches requested data; risk of stale data until TTL expires.
    - **Write-Through**: Write to cache whenever writing to DB (`Write Cache + Write DB`). Data is never stale, but wastes memory on unread keys and adds write latency.
- **Amazon RDS Proxy**: Pools and shares database connections for Lambda functions, preventing `Too many connections` errors and cutting failover times by up to 66%.
- **Amazon S3 Developer Patterns**:
  - **Pre-signed URLs**: Grant temporary time-limited `GET` or `PUT` access to private S3 objects without exposing AWS credentials. Validity matches the signing credential's lifetime (IAM role session vs IAM user).
  - **Multipart Upload**: Recommended for objects **> 100 MB**, **required for objects > 5 GB** (max object size **5 TB**). Supports parallel uploads and pausing/resuming parts.
  - **S3 Transfer Acceleration**: Routes uploads over CloudFront edge locations to S3 (`bucket.s3-accelerate.amazonaws.com`) for geographically distant clients.

# 01. IAM, STS, Cognito, KMS, and Sensitive Application Data

**Exam Weight:** Domain 2 — Security (26%)  
**Task Statements:** 2.1 (Authentication and authorization), 2.2 (Encryption), 2.3 (Sensitive application data)

---

## 1. IAM Policy Evaluation and Cross-Account Access

### Evaluation Order (Single Account)
1. **Explicit Deny** in any applicable policy (Identity, Resource, SCP, Permissions Boundary, Session Policy) always wins.
2. **SCP** (AWS Organizations) must allow the action (if in an organization).
3. **Resource-based policy** (e.g., S3 bucket policy, SQS queue policy, KMS key policy) can grant access directly within the same account even without an identity policy allow (except when an explicit deny or permissions boundary blocks it).
4. **Permissions Boundary** + **Identity-based policy** must both allow (intersection).
5. **Session Policy** (passed to `AssumeRole`) further restricts the role's permissions (intersection).
6. **Implicit Deny** if no explicit allow is found.

### AWS STS (Security Token Service)
- **`sts:AssumeRole`**: Obtain temporary credentials (`AccessKeyId`, `SecretAccessKey`, `SessionToken`) for cross-account access or EC2/Lambda/ECS execution roles.
- **`ExternalId`**: Always require `Condition: { StringEquals: { "sts:ExternalId": "..." } }` when a third-party vendor assumes a role in your account to prevent the **confused deputy problem**.
- **`sts:AssumeRoleWithWebIdentity`**: Exchange an OIDC/OAuth token (Google, Facebook, Amazon, Apple) for AWS credentials (Cognito Identity Pools is preferred for mobile/web apps).
- **Instance Metadata Service (IMDSv2)**: Requires a session-oriented `PUT` request to `http://169.254.169.254/latest/api/token` with `X-aws-ec2-metadata-token-ttl-seconds` header before `GET`ting temporary role credentials. Mitigates SSRF attacks.

### IAM Credentials Best Practices for Developers
- Never hardcode IAM user access keys in code, Git, or container images.
- Use **IAM Roles** for EC2 (Instance Profile), Lambda (Execution Role), and ECS (`taskRoleArn` for app code vs `executionRoleArn` for pulling ECR images and writing CloudWatch Logs).
- Use **IAM Roles Anywhere** for workloads running outside AWS using X.509 certificates.
- For local development: use **IAM Identity Center (SSO)** temporary credentials or named CLI profiles (`~/.aws/credentials` / `~/.aws/config`), never root credentials.

---

## 2. Amazon Cognito: User Pools vs Identity Pools

| Feature | Cognito User Pools | Cognito Identity Pools (Federated Identities) |
| :--- | :--- | :--- |
| **Purpose** | **Authentication** (Who are you?) — User directory, sign-up/sign-in, MFA | **Authorization** (What AWS resources can you access?) — Exchanges tokens for temporary AWS IAM credentials |
| **Tokens Issued** | JWTs (`id_token`, `access_token`, `refresh_token`) | Temporary AWS STS credentials (`AccessKeyId`, `SecretKey`, `SessionToken`) |
| **Integration** | API Gateway Cognito Authorizer, ALB authentication | Direct access to S3, DynamoDB, etc. from mobile/web client |
| **Federation** | SAML 2.0, OIDC, Social IdPs (Google, Facebook, Apple) | Cognito User Pools, Social IdPs, SAML, OIDC, Unauthenticated Guest access |
| **Triggers** | Pre Sign-up, Post Confirmation, Pre Token Generation, Custom Message (via Lambda) | IAM role mapping rules based on token claims |

**Exam Trigger:**
- Need user sign-up/sign-in + JWT validation at API Gateway? **Cognito User Pool**.
- Need mobile app users to upload directly to S3 or read DynamoDB rows using temporary AWS credentials? **Cognito User Pool + Cognito Identity Pool** (with IAM policy variable `${cognito-identity.amazonaws.com:sub}` for per-user S3 prefixes or DynamoDB leading keys).

---

## 3. Encryption: AWS KMS, Envelope Encryption, and S3

### AWS KMS Key Types
- **AWS Owned Keys**: Free, managed by AWS across multiple accounts, no audit trail or rotation control.
- **AWS Managed Keys** (`aws/s3`, `aws/rds`, `aws/lambda`): Free key management, automatic 1-year rotation, cannot edit key policy or share cross-account.
- **Customer Managed Keys (CMK)**: Full control over key policy, IAM delegation, cross-account sharing, manual or automatic (1-year) rotation, can disable/schedule deletion (7–30 days), CloudTrail audit of every `Encrypt`/`Decrypt`/`GenerateDataKey` call.

### Envelope Encryption (Files > 4 KB)
- KMS `Encrypt` / `Decrypt` APIs have a **4 KB payload limit**.
- For larger payloads:
  1. Call `kms:GenerateDataKey` -> returns **Plaintext Data Key** + **Encrypted Data Key**.
  2. Encrypt data locally using the Plaintext Data Key, then **wipe the plaintext key from memory**.
  3. Store the Encrypted Data Key alongside the ciphertext.
  4. To decrypt: call `kms:Decrypt` on the Encrypted Data Key, then decrypt the payload locally.
- **`GenerateDataKeyWithoutPlaintext`**: Use when generating a data key to store/encrypt later without needing the plaintext key immediately.
- **KMS Throttling**: Use **Data Key Caching** (AWS Encryption SDK) to reuse data keys for a configured time/message count and avoid KMS API rate limits (`LimitExceededException` / `ThrottlingException`).

### S3 Encryption Modes
| Mode | Key Management | Audit Trail & Cross-Account | Bucket Policy Header Enforcement |
| :--- | :--- | :--- | :--- |
| **SSE-S3** | AWS S3 managed (AES-256) | No KMS CloudTrail; default on all new objects | `"s3:x-amz-server-side-encryption": "AES256"` |
| **SSE-KMS** | KMS CMK or AWS managed | CloudTrail logs every key use; requires `kms:GenerateDataKey` + `kms:Decrypt` | `"s3:x-amz-server-side-encryption": "aws:kms"` |
| **SSE-C** | Customer provides key per request | HTTPS required; AWS does not store key | `x-amz-server-side-encryption-customer-algorithm` |
| **Client-Side** | Encrypted before upload | Data encrypted in transit and at rest by client | Application-enforced |

- **S3 Bucket Keys**: Reduces KMS API calls by up to 99% by generating a short-lived bucket-level key from KMS.
- **In-Transit Encryption**: Enforce `Condition: { Bool: { "aws:SecureTransport": "false" } }` with `Effect: Deny` in the S3 bucket policy.

---

## 4. Secrets Manager vs Systems Manager Parameter Store

| Capability | AWS Secrets Manager | SSM Parameter Store |
| :--- | :--- | :--- |
| **Primary Use** | Database credentials, API keys, OAuth secrets | Application config, feature flags, AMI IDs, occasional secrets (`SecureString`) |
| **Automatic Rotation** | Built-in native rotation via Lambda (RDS, Redshift, DocumentDB, custom) | No built-in rotation (requires custom EventBridge + Lambda) |
| **Pricing** | Per secret/month + API calls | Standard tier: Free (4 KB max, 10,000 params); Advanced tier: Paid (8 KB max, policies) |
| **Cross-Account** | Resource-based policy on the secret | Shareable via RAM (for parameters) or IAM |
| **Caching** | AWS Secrets Manager Caching Client; Lambda Parameters and Secrets Extension | Lambda Parameters and Secrets Extension |

**Exam Trigger:** "Automatically rotate RDS credentials every 30 days" -> **AWS Secrets Manager**. "Store non-sensitive config or secrets at zero/lowest cost without native rotation" -> **SSM Parameter Store** (`Standard` / `SecureString`).

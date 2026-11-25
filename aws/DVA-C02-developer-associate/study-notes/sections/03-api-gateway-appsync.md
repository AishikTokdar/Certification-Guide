# 03. Amazon API Gateway and AWS AppSync

**Exam Weight:** Domain 1 — Development with AWS Services (32%), Domain 2 — Security (26%)  
**Task Statements:** 1.1 (Develop code for applications), 2.1 (Authentication and authorization)

---

## 1. API Gateway API Types

| Feature | HTTP API | REST API | WebSocket API |
| :--- | :--- | :--- | :--- |
| **Use Case** | Low-latency, cost-effective RESTful APIs (up to 71% cheaper than REST) | Full-featured enterprise APIs needing caching, WAF, request validation, VTL | Stateful, real-time bidirectional apps (chat, live dashboards) |
| **Auth Options** | JWT (OIDC/OAuth2/Cognito), Lambda Authorizer, IAM | IAM, Cognito User Pools, Lambda Authorizer, API Keys + Usage Plans | IAM, Lambda Authorizer |
| **API Caching** | Not supported | Supported (per-stage, 0.5 GB–237 GB, default TTL 300s) | Not supported |
| **Request Validation / VTL** | Not supported | Supported (JSON Schema + Velocity Template Language) | Route selection expressions |
| **AWS WAF** | Not supported directly | Supported | Not supported directly |

---

## 2. Integrations, Mapping Templates, and Stage Variables

- **Lambda Proxy Integration**: API Gateway passes the entire HTTP request (`headers`, `queryStringParameters`, `pathParameters`, `body`) to Lambda as JSON. Lambda must return `statusCode`, `headers`, `body` (stringified JSON), and `isBase64Encoded`.
- **Lambda Non-Proxy (Custom) Integration**: Uses **VTL (Velocity Template Language)** mapping templates to transform request payloads before reaching the backend and transform responses (or override HTTP status codes via regex on error messages) before returning to the client.
- **Stage Variables**: Key-value pairs per stage (e.g., `dev`, `prod`) used to dynamically route to different Lambda aliases (`myFunction:${stageVariables.lambdaAlias}`) or HTTP endpoints without redeploying the API.
- **Canary Release Deployments**: Route a small percentage of traffic on a stage (e.g., `prod`) to a new deployment before promoting it to 100%.

---

## 3. Security, Throttling, Caching, and CORS

- **Authorizers**:
  - **IAM (`AWS_IAM`)**: Uses SigV4 signed requests. Best for internal service-to-service or IAM users/roles.
  - **Cognito User Pools**: Validates Cognito JWTs natively without invoking a Lambda.
  - **Lambda Authorizer (Custom)**: Validates Bearer tokens (JWT/OAuth) or request parameters (`REQUEST` type) and returns an **IAM Policy** + optional `context` map. Results can be **cached** (default TTL 300s, max 3600s).
- **API Keys & Usage Plans**: Used for **throttling and quota metering** (`x-api-key` header) per third-party client — **never** rely on API keys alone for authentication/authorization.
- **Throttling**: Account-level default is **10,000 RPS** with a **5,000 burst** limit. Excess requests return **429 Too Many Requests**.
- **Endpoint Types**:
  - **Edge-optimized**: CloudFront-backed, best for globally distributed clients.
  - **Regional**: Deployed in current Region, best when clients are in the same Region or behind your own CloudFront distribution.
  - **Private**: Accessible only from within a VPC via an **Interface VPC Endpoint** (`execute-api`) and Resource Policy.
- **CORS (Cross-Origin Resource Sharing)**:
  - Browsers send a preflight **`OPTIONS`** request before non-simple cross-origin calls (`PUT`, `DELETE`, custom headers like `Authorization`).
  - For **Non-Proxy** integrations, enable CORS on API Gateway to auto-configure the `OPTIONS` mock method.
  - For **Lambda Proxy** integrations, the **Lambda function itself** must return `Access-Control-Allow-Origin`, `Access-Control-Allow-Headers`, and `Access-Control-Allow-Methods` headers in its response.

---

## 4. AWS AppSync

- Fully managed **GraphQL** API service for real-time data sync, offline mobile support, and unified data aggregation.
- Connects directly to **DynamoDB**, **Aurora Serverless**, **Lambda**, **OpenSearch**, and HTTP endpoints via **VTL** or **JavaScript (APPSYNC_JS)** resolvers.
- Supports GraphQL **Queries** (read), **Mutations** (write), and **Subscriptions** (real-time WebSocket push).

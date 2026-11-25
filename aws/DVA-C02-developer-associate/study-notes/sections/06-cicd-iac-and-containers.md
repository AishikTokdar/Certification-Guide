# 06. CI/CD, Infrastructure as Code, Beanstalk, and Containers

**Exam Weight:** Domain 3 — Deployment (24%)  
**Task Statements:** 3.1 (Prepare application artifacts), 3.2 (Automate testing), 3.3 (Deploy applications), 3.4 (Automate CI/CD)

---

## 1. AWS CodePipeline, CodeBuild, and CodeDeploy

### AWS CodeBuild (`buildspec.yml`)
- Fully managed build and test runner (compiles code, runs unit tests, builds Docker images, pushes to ECR/S3).
- **`buildspec.yml`** lives in the root of the source repo with phases: `install`, `pre_build`, `build`, `post_build`.
- **Environment variables & secrets**: Pull from **SSM Parameter Store** (`parameter-store:`) or **Secrets Manager** (`secrets-manager:`) directly in `buildspec.yml`.
- **Caching**: Local caching (Docker layers/source) or S3 caching to speed up builds.
- **VPC Access**: Configure CodeBuild with VPC, subnets, and security groups to access private RDS/artifact servers during integration tests.

### AWS CodeDeploy (`appspec.yml`)
- Automates deployments to **EC2 / On-Premises**, **ECS**, and **AWS Lambda**.
- **`appspec.yml`** (YAML/JSON):
  - For EC2/On-Premises: specifies `files` and `hooks` lifecycle order:
    `ApplicationStop` -> `DownloadBundle` -> `BeforeInstall` -> `Install` -> `AfterInstall` -> `ApplicationStart` -> `ValidateService`.
  - For Lambda/ECS: specifies `Resources` and `Hooks` (`BeforeAllowTraffic`, `AfterAllowTraffic` validation Lambdas).
- **Deployment Strategies**:
  - **In-Place** (EC2 only): `AllAtOnce`, `HalfAtATime`, `OneAtATime` (causes brief capacity dip).
  - **Blue/Green**: Provisions new fleet/task set/Lambda version and shifts traffic (`Canary10Percent5Minutes`, `Linear10PercentEvery1Minute`, `AllAtOnce`). Supports instant rollback by shifting traffic back.
- **Automated Rollbacks**: Configure CloudWatch Alarms to automatically trigger a rollback if error rates spike during deployment.

### AWS CodePipeline
- Orchestrates Source -> Build -> Test -> Manual Approval -> Deploy stages.
- Stores intermediate artifacts in an **S3 artifact bucket** (encrypted with KMS for cross-account deployments).
- Use **EventBridge** rules (instead of polling) for instant pipeline triggers from GitHub/CodeCommit/S3.

---

## 2. Infrastructure as Code: CloudFormation, SAM, and CDK

### AWS CloudFormation
- **Sections**: `AWSTemplateFormatVersion`, `Parameters`, `Mappings`, `Conditions`, `Resources` (only required section), `Outputs` (`Export` + `Fn::ImportValue` for cross-stack references).
- **Intrinsic Functions**: `!Ref`, `!GetAtt`, `!Sub`, `!Join`, `!FindInMap`, `!Select`, `!If`.
- **EC2 Bootstrapping**:
  - `UserData`: Runs shell commands on first boot.
  - `AWS::CloudFormation::Init` (`cfn-init`): Declarative package/file/service config; pair with `cfn-signal` + `CreationPolicy` so CloudFormation waits until the app is healthy before marking `CREATE_COMPLETE`, and `cfn-hup` to poll for metadata updates.
- **Safety & Governance**:
  - **Change Sets**: Preview resource additions/modifications/replacements before executing.
  - **Drift Detection**: Identify out-of-band manual console changes.
  - **Stack Policy**: Protects specific resources (e.g., production RDS) from accidental update/replacement during stack updates.
  - **DeletionPolicy (`Retain` / `Snapshot`)**: Preserves S3 buckets/RDS databases if the stack is deleted.
  - **StackSets**: Deploy stacks across multiple AWS accounts and Regions from a single template.

### AWS SAM (Serverless Application Model)
- Extension of CloudFormation (`Transform: AWS::Serverless-2016-10-31`) for serverless apps.
- Resource types: `AWS::Serverless::Function`, `AWS::Serverless::Api`, `AWS::Serverless::SimpleTable`.
- **Key CLI Commands**:
  - `sam build`: Compiles dependencies and prepares deployment artifacts.
  - `sam local invoke` / `sam local start-api`: Run and debug Lambda/API Gateway locally using Docker.
  - `sam sync --watch`: Rapidly sync code changes to the cloud during development.
  - `sam deploy --guided`: Packages and deploys via CloudFormation Change Sets.
- **Built-in Traffic Shifting**: `AutoPublishAlias: live` + `DeploymentPreference: { Type: Canary10Percent5Minutes }` uses CodeDeploy under the hood.

### AWS CDK (Cloud Development Kit)
- Define cloud infrastructure in **TypeScript, Python, Java, C#, or Go** using L1 (`Cfn*`), L2 (curated), and L3 (patterns) constructs.
- `cdk synth` compiles code to CloudFormation templates; `cdk diff` compares against deployed stack; `cdk deploy` deploys it.

---

## 3. AWS Elastic Beanstalk and Containers

### Elastic Beanstalk Deployment Policies
| Policy | Speed | Zero Downtime | Rollback / Extra Capacity |
| :--- | :--- | :--- | :--- |
| **All at once** | Fastest | No (brief outage) | Re-deploy previous version; no extra instances |
| **Rolling** | Moderate | Partial (reduced capacity) | Re-deploy; no extra instances |
| **Rolling with additional batch** | Slower | Yes | Full capacity maintained (1 extra batch); slower rollback |
| **Immutable** | Slowest | Yes | Launches full new ASG; fast rollback by terminating new instances |
| **Traffic splitting** | Moderate | Yes | Canary testing (`%` traffic for N minutes) on new ASG |

- **`.ebextensions/*.config`**: Customize EC2/OS packages, CloudWatch logs, or additional AWS resources inside the zip bundle.
- **Worker Environments**: Dedicated Beanstalk tier with an `SQS` daemon (`sqsd`) that pulls messages and `POST`s them to `http://localhost/` on your app.

### Amazon ECS & ECR
- **ECR**: Private Docker registry; supports **image vulnerability scanning** (Amazon Inspector) and **lifecycle policies** to expire old untagged images.
- **ECS Launch Types**: **Fargate** (serverless, no EC2 management) vs **EC2** (control over instance types, GPUs, Spot).
- **Task IAM Role (`taskRoleArn`)** vs **Task Execution Role (`executionRoleArn`)**:
  - `taskRoleArn`: Permissions for your **application container code** (e.g., S3, DynamoDB).
  - `executionRoleArn`: Permissions for the **ECS agent** (pulling ECR images, fetching Secrets Manager values at startup, sending logs to CloudWatch).

# AWS Certified Developer - Associate (DVA-C02) Reference Links

A categorized catalog of official AWS documentation, developer tools, SDK references, and open-source practice repositories for the AWS Certified Developer - Associate (DVA-C02) exam.

---

## Primary Study Sources and Author Credits

1. **Official AWS Exam Guide and Syllabus**:
   - URL: [https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html](https://docs.aws.amazon.com/aws-certification/latest/developer-associate-02/developer-associate-02.html)
   - Portal: [AWS Certified Developer - Associate Official Portal](https://aws.amazon.com/certification/certified-developer-associate/)
   - Official PDF: [Download Official Exam Guide PDF](https://docs.aws.amazon.com/pdfs/aws-certification/latest/developer-associate-02/developer-associate-02.pdf)
   - Description: Authoritative syllabus outlining exam domains (32%/26%/24%/18%), 13 task statements, technologies and concepts, and in-scope/out-of-scope AWS services.

2. **Ditectrev Open-Source DVA-C02 Practice Tests**:
   - Repository: [https://github.com/Ditectrev/Amazon-Web-Services-AWS-Developer-Associate-DVA-C02-Practice-Tests-Exams-Questions-Answers](https://github.com/Ditectrev/Amazon-Web-Services-AWS-Developer-Associate-DVA-C02-Practice-Tests-Exams-Questions-Answers)
   - Description: 387 community-maintained practice questions covering Lambda, API Gateway, DynamoDB, Cognito, KMS, CodePipeline, CloudFormation, and CloudWatch/X-Ray, organized into [`practice-exams/`](practice-exams/).

---

## Core AWS Developer Documentation

### Development with AWS Services (Domain 1)
- [AWS Lambda Developer Guide](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html): Execution lifecycle, concurrency, event source mappings, Destinations, Layers, and SnapStart.
- [Amazon API Gateway Developer Guide](https://docs.aws.amazon.com/apigateway/latest/developerguide/welcome.html): REST vs HTTP vs WebSocket APIs, VTL mapping templates, authorizers, caching, and CORS.
- [Amazon DynamoDB Developer Guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html): Keys, LSI/GSI, RCU/WCU capacity math, DAX, Streams, TTL, and transactions.
- [Amazon SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html), [Amazon SNS](https://docs.aws.amazon.com/sns/latest/dg/welcome.html), [Amazon EventBridge](https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-what-is.html), and [AWS Step Functions](https://docs.aws.amazon.com/step-functions/latest/dg/welcome.html): Decoupling, fan-out, event routing, and state machine orchestration.
- [Amazon Kinesis Data Streams](https://docs.aws.amazon.com/streams/latest/dev/introduction.html) & [Amazon Data Firehose](https://docs.aws.amazon.com/firehose/latest/dev/what-is-this-service.html): Shards, Enhanced Fan-Out, and near real-time delivery.

### Security (Domain 2)
- [AWS IAM & STS User Guide](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_temp.html): Policy evaluation, `AssumeRole`, `ExternalId`, and IMDSv2.
- [Amazon Cognito Developer Guide](https://docs.aws.amazon.com/cognito/latest/developerguide/what-is-amazon-cognito.html): User Pools vs Identity Pools and Lambda triggers.
- [AWS KMS Developer Guide](https://docs.aws.amazon.com/kms/latest/developerguide/overview.html): CMKs, envelope encryption (`GenerateDataKey`), and S3 Bucket Keys.
- [AWS Secrets Manager](https://docs.aws.amazon.com/secretsmanager/latest/userguide/intro.html) & [SSM Parameter Store](https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-parameter-store.html): Secret rotation vs hierarchical configuration parameters.

### Deployment, CI/CD, and IaC (Domain 3)
- [AWS CodeBuild](https://docs.aws.amazon.com/codebuild/latest/userguide/welcome.html), [AWS CodeDeploy](https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html), and [AWS CodePipeline](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html): `buildspec.yml`, `appspec.yml` lifecycle hooks, and blue/green deployments.
- [AWS SAM Developer Guide](https://docs.aws.amazon.com/serverless-application-model/latest/developerguide/what-is-sam.html) & [AWS CloudFormation](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/Welcome.html): Serverless templates, local testing, Change Sets, and Drift Detection.
- [AWS Elastic Beanstalk](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/Welcome.html) & [Amazon ECS](https://docs.aws.amazon.com/AmazonECS/latest/developerguide/Welcome.html): Deployment policies, `.ebextensions`, and container task roles.

### Troubleshooting and Optimization (Domain 4)
- [Amazon CloudWatch Logs & EMF](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Embedded_Metric_Format.html): Logs Insights, metric filters, and Embedded Metric Format.
- [AWS X-Ray Developer Guide](https://docs.aws.amazon.com/xray/latest/devguide/aws-xray.html): Segments, subsegments, annotations vs metadata, and sampling rules.

# State Storage Options:
#   1. Pulumi Service (Default) - Managed backend with history, RBAC
#   2. Self-Managed - S3, Azure Blob, GCS, or local filesystem

# State Features:
#   - Concurrent update protection
#   - State history and rollback
#   - Encryption at rest
#   - Import existing resources

# Import existing resources
pulumi import aws:s3/bucket:Bucket my-bucket existing-bucket-name
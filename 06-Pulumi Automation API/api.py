
# Embed Pulumi in your applications:

# Python Automation API example
import pulumi
from pulumi import automation as auto

# Define infrastructure inline
def pulumi_program():
    bucket = s3.Bucket("my-bucket")
    pulumi.export("bucket_name", bucket.id)

# Create or select stack programmatically
stack = auto.create_or_select_stack(
    stack_name="dev",
    project_name="inline-project",
    program=pulumi_program
)

# Deploy programmatically
stack.up(on_output=print)
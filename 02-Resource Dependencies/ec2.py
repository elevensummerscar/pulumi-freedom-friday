# Pulumi automatically handles dependencies through code structure:

# Python example showing automatic dependency management
import pulumi
from pulumi_aws import ec2

# Create a VPC
vpc = ec2.Vpc("my-vpc", cidr_block="10.0.0.0/16")

# Subnet automatically depends on VPC
subnet = ec2.Subnet("my-subnet",
    vpc_id=vpc.id,  # Dependency created here
    cidr_block="10.0.1.0/24"
)
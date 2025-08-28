// Deploy to multiple clouds simultaneously
import * as aws from "@pulumi/aws";
import * as azure from "@pulumi/azure-native";
import * as gcp from "@pulumi/gcp";

// AWS resources
const awsBucket = new aws.s3.Bucket("aws-bucket");

// Azure resources
const azureStorage = new azure.storage.StorageAccount("azurestorage", {
    resourceGroupName: resourceGroup.name,
    kind: "StorageV2"
});

// GCP resources
const gcpBucket = new gcp.storage.Bucket("gcp-bucket", {
    location: "US"
});
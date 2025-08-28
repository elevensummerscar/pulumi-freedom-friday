// Example: Creating an S3 bucket in TypeScript
import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";

// Create an S3 bucket
const bucket = new aws.s3.Bucket("my-bucket", {
    acl: "private",
    versioning: {
        enabled: true
    }
});

// Export the bucket name
export const bucketName = bucket.id;



// Key Features:
//  - Strongly typed resources
//  - IntelliSense/autocomplete support
//  - Compile-time error checking
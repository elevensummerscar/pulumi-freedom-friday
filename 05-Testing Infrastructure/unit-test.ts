
// Unit Testing Example:

import * as pulumi from "@pulumi/pulumi";
import { expect } from "chai";
import * as infra from "../index";

describe("Infrastructure", () => {
    it("should have the correct S3 bucket properties", async () => {
        const buckets = await pulumi.runtime.allResources();
        const bucket = buckets.find(r => r.type === "aws:s3:Bucket");
        
        expect(bucket).to.not.be.undefined;
        expect(bucket.props.acl).to.equal("private");
    });
});
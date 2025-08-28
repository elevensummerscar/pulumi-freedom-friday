
// Enforce security policies

// Enforce security policies
new PolicyPack("security-policies", {
    policies: [{
        name: "s3-no-public-access",
        description: "S3 buckets cannot be publicly accessible",
        enforcementLevel: "mandatory",
        validateResource: (args, reportViolation) => {
            if (args.type === "aws:s3/bucket:Bucket") {
                if (args.props.acl === "public-read" || 
                    args.props.acl === "public-read-write") {
                    reportViolation("S3 buckets must not be public");
                }
            }
        }
    }]
});
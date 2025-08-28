
// Create reusable infrastructure components:

// Custom component example
class WebServerStack extends pulumi.ComponentResource {
    public readonly endpoint: pulumi.Output<string>;
    
    constructor(name: string, args: WebServerArgs, opts?: pulumi.ComponentResourceOptions) {
        super("custom:app:WebServerStack", name, {}, opts);
        
        // Create load balancer, instances, etc.
        const lb = new aws.lb.LoadBalancer(`${name}-lb`, {...}, 
            { parent: this });
        
        this.endpoint = lb.dnsName;
    }
}
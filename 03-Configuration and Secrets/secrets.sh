# Set configuration values
pulumi config set dbUsername admin
pulumi config set dbPassword S3cur3P@ss --secret

# Use in code (TypeScript)
const config = new pulumi.Config();
const dbUsername = config.require("dbUsername");
const dbPassword = config.requireSecret("dbPassword");


# Features:
#   - Environment-specific configurations
#   - Built-in secret encryption
#   - Integration with external secret managers
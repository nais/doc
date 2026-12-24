# nais secret set

```bash title="Usage"
nais secret set NAME [flags]
```

Set a key-value pair in a secret. If the key already exists, its value is updated. If the key does not exist, it is added. Updating a value will cause a restart of workloads referencing the secret.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the secret |

## Options

`--key` (`string`)
:   Name of the key to set.

`--value` (`string`)
:   Value to set.

`--value-from-file` (`string`)
:   Read binary value from file (e.g. keystore.p12, cert.pem). The value is sent as BASE64-encoded.

`--value-from-stdin` (`bool`)
:   Read value from stdin.

## Inherited options

`--config` (`string`)
:   Specify the `PATH` to the configuration file.

`--confirm-login` (`bool`)
:   Ask for confirmation before starting required login flows. Interactive terminals only.

`-e`, `--environment` (`string`)
:   Select or filter by Nais `ENVIRONMENT`, for example dev-gcp or prod-gcp. Overrides the environment configured with nais defaults set environment.

`--no-colors` (`bool`)
:   Disable colors in the output.

`--non-interactive` (`bool`)
:   Disable framework and context-aware prompts.

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.

## Examples

```bash
# Set a key-value pair in a secret.
nais secret set my-secret --environment dev --key DATABASE_URL --value postgres://localhost/mydb

# Read value from stdin (useful for multi-line values or avoiding shell history).
nais secret set my-secret --environment dev --key TLS_CERT --value-from-stdin < cert.pem

# Upload a file as a secret value. Binary files are automatically Base64-encoded.
nais secret set my-secret --environment prod --key keystore.p12 --value-from-file ./keystore.p12
```

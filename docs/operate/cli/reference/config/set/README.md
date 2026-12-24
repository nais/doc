# nais config set

```bash title="Usage"
nais config set NAME [flags]
```

Set a key-value pair in a config. If the key already exists, its value is updated. If the key does not exist, it is added. Updating a value will cause a restart of workloads referencing the config.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the config |

## Options

`--key` (`string`)
:   Name of the key to set.

`--value` (`string`)
:   Value to set.

`--value-from-file` (`string`)
:   Read value from file (e.g. keystore.p12, cert.pem). Binary files are automatically Base64-encoded.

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
# Set a key-value pair in a config.
nais config set my-config --environment dev --key DATABASE_HOST --value db.example.com

# Read value from stdin (useful for multi-line values).
nais config set my-config --environment dev --key CONFIG_FILE --value-from-stdin < config.yaml

# Upload a file as a config value. Binary files are automatically Base64-encoded.
nais config set my-config --environment prod --key keystore.p12 --value-from-file ./keystore.p12
```

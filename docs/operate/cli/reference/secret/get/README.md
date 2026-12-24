# nais secret get

```bash title="Usage"
nais secret get NAME [flags]
```

This command shows details about a secret, including its keys, workloads using it, and last modification info. Use --with-values to also fetch and display the actual secret values (access is logged for auditing).

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the secret |

## Options

`--key` (`string`)
:   Name of the key to extract. Used with --to-file.

`-o`, `--output` (`string`)
:   Format output (table or json).

`--reason` (`string`)
:   Reason for accessing secret values (min 10 chars). Used with --with-values.

`--to-file` (`string`)
:   Write a single key's value to a file (implies --with-values). Requires --key. Binary values are decoded automatically.

`--with-values` (`bool`)
:   Also fetch and display secret values (access is logged).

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
# Get details for a secret named my-secret in environment dev.
nais secret get my-secret --environment dev

# Get details including secret values (will prompt for reason).
nais secret get my-secret --environment dev --with-values

# Get details including secret values with reason provided inline.
nais secret get my-secret --environment dev --with-values --reason "Debugging production issue #1234"

# Extract a binary value (e.g. keystore) to a file.
nais secret get my-secret --environment prod --key keystore.p12 --to-file ./keystore.p12 --reason "Need keystore for local testing"
```

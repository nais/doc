# nais config get

```bash title="Usage"
nais config get NAME [flags]
```

This command shows details about a config, including its key-value pairs, workloads using it, and last modification info.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the config |

## Options

`--key` (`string`)
:   Name of the key to extract. Used with --to-file.

`-o`, `--output` (`string`)
:   Format output (table or json).

`--to-file` (`string`)
:   Write a single key's value to a file. Requires --key. Binary values are decoded automatically.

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
# Get details for a config named my-config in environment dev.
nais config get my-config --environment dev

# Extract a binary value (e.g. keystore) to a file.
nais config get my-config --environment prod --key keystore.p12 --to-file ./keystore.p12
```

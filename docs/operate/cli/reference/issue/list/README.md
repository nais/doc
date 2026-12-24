# nais issue list

```bash title="Usage"
nais issue list [flags]
```

This command lists all issues for a given team.

## Options

`--issuetype` (`string`)
:   Filter issues by issue type

`--resourcename` (`string`)
:   Filter issues by resource name

`--resourcetype` (`string`)
:   Filter issues by resource type

`--severity` (`string`)
:   Filter issues by severity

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

`-o`, `--output` (`string`)
:   Format output (table or json).

`-t`, `--team` (`string`)
:   Select the Nais `TEAM` that owns the resources. Overrides the team configured with nais defaults set team.

`-v`, `--verbose` (`count`)
:   Set verbosity level. Use -v for verbose, -vv for debug, -vvv for trace.

## Examples

```bash
# List all issues for the team.
nais issue list
```

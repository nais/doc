# nais member add

```bash title="Usage"
nais member add MEMBER [flags]
```

Only team owners can add team members.

## Arguments

| Argument | Description |
| --- | --- |
| `MEMBER` | Email address of the user to add to the team |

## Options

`-o`, `--owner` (`bool`)
:   Assign owner role to the member.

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
# Add some-user@example.com as a regular member.
nais member add some-user@example.com

# Add some-user@example.com as a team owner.
nais member add some-user@example.com -o
```

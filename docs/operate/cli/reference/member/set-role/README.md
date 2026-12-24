# nais member set-role

```bash title="Usage"
nais member set-role ROLE MEMBER [flags]
```

Only team owners can assign roles.

## Arguments

| Argument | Description |
| --- | --- |
| `ROLE` | Role to assign to the team member<br>Allowed values: `member`, `owner` (case-insensitive) |
| `MEMBER` | Email address of the team member who gets the role |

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
# Assign some-user@example.com as owner.
nais member set-role owner some-user@example.com

# Assign some-user@example.com as member.
nais member set-role member some-user@example.com
```

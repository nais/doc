# nais member

```bash title="Usage"
nais member COMMAND
```

Commands for listing, adding, removing, and managing roles of team members.

## Aliases

- `nais members`

## Available commands

| Command | Description |
| --- | --- |
| [`nais member add`](add/README.md) | Add a member to a team. |
| [`nais member list`](list/README.md) | List members of a team. |
| [`nais member remove`](remove/README.md) | Remove a member from a team. |
| [`nais member set-role`](set-role/README.md) | Set role for a team member. |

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

# nais auth

```bash title="Usage"
nais auth COMMAND
```

Commands related to authentication in the nais platform

## Available commands

| Command | Description |
| --- | --- |
| [`nais auth login`](login/README.md) | Log in to the Nais platform. |
| [`nais auth logout`](logout/README.md) | Log out and remove credentials. |
| [`nais auth print-access-token`](print-access-token/README.md) | Print current access token |
| [`nais auth status`](status/README.md) | Show authentication status for Nais and Google Cloud. |
| [`nais auth workload-identity-metadata`](workload-identity-metadata/README.md) | Fetch the workload identity OIDC metadata for an environment. |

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

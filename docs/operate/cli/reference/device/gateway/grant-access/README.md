# nais device gateway grant-access

```bash title="Usage"
nais device gateway grant-access GATEWAY [GATEWAY...] [flags]
```

Request just-in-time access (JITA) to one or more privileged gateways. Only gateways that require JITA are affected; non-privileged gateways are already connected automatically.

## Arguments

| Argument | Description |
| --- | --- |
| `GATEWAY` *Repeatable* | Name of a privileged gateway to request access to |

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

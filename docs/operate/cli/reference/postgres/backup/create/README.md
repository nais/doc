# nais postgres backup create

```bash title="Usage"
nais postgres backup create POSTGRES [flags]
```

Request a standalone backup of a Postgres database. The backup is copied and verified asynchronously, and kept for the requested number of days after it completes.

## Arguments

| Argument | Description |
| --- | --- |
| `POSTGRES` | Name of the Postgres instance to back up |

## Options

`--name` (`string`)
:   Name of the backup. Defaults to &lt;postgres&gt;-&lt;UTC timestamp&gt;.

`--retention-days` (`int`)
:   Days to keep the backup after it completes (1-730). Defaults to 30.

`-y`, `--yes` (`bool`)
:   Confirm without a prompt.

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
# Back up a Postgres with the default name and retention.
nais postgres backup create my-postgres -t my-team -e dev-gcp

# Back up a Postgres and keep the backup for a year.
nais postgres backup create my-postgres -t my-team -e dev-gcp --name before-migration --retention-days 365
```

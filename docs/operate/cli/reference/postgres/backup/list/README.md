# nais postgres backup list

```bash title="Usage"
nais postgres backup list [flags]
```

List the team's standalone Postgres backups, newest first, including backups of deleted databases.

## Options

`-o`, `--output` (`string`)
:   Format output (table or json).

`--postgres` (`string`)
:   Only list backups of this source database.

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
# List all backups for a team.
nais postgres backup list -t my-team

# List backups of one database in an environment.
nais postgres backup list -t my-team -e dev-gcp --postgres my-postgres
```

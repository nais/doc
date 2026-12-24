# nais user list

```bash title="Usage"
nais user list [flags]
```

List Nais users with their name, email, source, and global admin status. Use `--source` to include only users from the specified sources. Without it, users with no recorded source are included. To list members of a specific team instead, use `nais member list --team TEAM`.

## Options

`--admin` (`bool`)
:   List only global admins. Use --admin=false for non-admins or omit to include both.

`-o`, `--output` (`string`)
:   Format output (table or json).

`--source` (`stringSlice`)
:   Filter by user source (TENANT or NAIS). Can be repeated.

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

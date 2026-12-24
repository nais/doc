# nais opensearch update

```bash title="Usage"
nais opensearch update NAME [flags]
```

This command updates an existing Opensearch instance.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the OpenSearch instance to update |

## Options

`--http-max-content-length` (`string`)
:   Maximum HTTP request content length (for example, 100Mi).

`--indices-query-bool-max-clause-count` (`int`)
:   Maximum number of clauses in a Lucene BooleanQuery.

`-m`, `--memory` (`string`)
:   `MEMORY` of the OpenSearch instance.

`--shard-indexing-pressure-enabled` (`string`)
:   Enable shard indexing pressure (true or false).

`--shard-indexing-pressure-enforced` (`string`)
:   Enforce shard indexing pressure limits (true or false).

`--storage-gb` (`int`)
:   Storage capacity in `GB` for the OpenSearch instance. Defaults vary for different combinations of `TIER` and `MEMORY`.

`--tier` (`string`)
:   `TIER` of the OpenSearch instance.

`--version` (`string`)
:   Major `VERSION` of the OpenSearch instance.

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
# Set the |MEMORY| for an Opensearch instance named some-opensearch.
nais opensearch update some-opensearch --memory GB_8

# Set the |TIER| for an OpenSearch instance named some-opensearch.
nais opensearch update some-opensearch --tier HIGH_AVAILABILITY

# Set the |STORAGE-GB| for an OpenSearch instance named some-opensearch.
nais opensearch update some-opensearch --storage-gb 1000

# Upgrade the |VERSION| for an OpenSearch instance named some-opensearch.
nais opensearch update some-opensearch --version V3_3

# Set all available options for an OpenSearch instance named some-opensearch.
nais opensearch update some-opensearch --memory GB_8 --tier HIGH_AVAILABILITY --version V3_3 --storage-gb 1000 --shard-indexing-pressure-enabled true --shard-indexing-pressure-enforced false --indices-query-bool-max-clause-count 2048 --http-max-content-length 200Mi
```

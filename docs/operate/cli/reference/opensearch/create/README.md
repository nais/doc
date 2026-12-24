# nais opensearch create

```bash title="Usage"
nais opensearch create NAME [flags]
```

This command creates an OpenSearch instance.

## Arguments

| Argument | Description |
| --- | --- |
| `NAME` | Name of the new OpenSearch instance |

## Options

`--http-max-content-length` (`string`)
:   Maximum HTTP request content length (for example, 100Mi).

`--indices-query-bool-max-clause-count` (`int`)
:   Maximum number of clauses in a Lucene BooleanQuery.

`-m`, `--memory` (`string`)
:   `MEMORY` of the OpenSearch instance. Defaults to `GB_4`.

`--shard-indexing-pressure-enabled` (`string`)
:   Enable shard indexing pressure (true or false).

`--shard-indexing-pressure-enforced` (`string`)
:   Enforce shard indexing pressure limits (true or false).

`--storage-gb` (`int`)
:   Storage capacity in `GB` for the OpenSearch instance. Defaults vary for different combinations of `TIER` and `MEMORY`.

`--tier` (`string`)
:   `TIER` of the OpenSearch instance. Defaults to `SINGLE_NODE`.

`--version` (`string`)
:   Major `VERSION` of the OpenSearch instance. Defaults to `V2`.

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
# Create an OpenSearch instance named some-opensearch with default settings.
nais opensearch create some-opensearch

# Create an OpenSearch instance named some-opensearch with the specified |MEMORY|.
nais opensearch create some-opensearch --memory GB_4

# Create an OpenSearch instance named some-opensearch with the specified |TIER|.
nais opensearch create some-opensearch --tier SINGLE_NODE

# Create an OpenSearch instance named some-opensearch with the specified |VERSION|.
nais opensearch create some-opensearch --version V3_3

# Create an OpenSearch instance named some-opensearch with the specified |STORAGE-GB|.
nais opensearch create some-opensearch --storage-gb 100

# Create an OpenSearch instance named some-opensearch with all possible options specified.
nais opensearch create some-opensearch --memory GB_4 --tier SINGLE_NODE --version V2 --storage-gb 100 --shard-indexing-pressure-enabled true --shard-indexing-pressure-enforced false --indices-query-bool-max-clause-count 2048 --http-max-content-length 200Mi
```

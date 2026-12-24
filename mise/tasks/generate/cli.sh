#!/usr/bin/env bash
#MISE description="Generate CLI docs from a local nais/cli checkout"
#USAGE flag "--cli-dir <dir>" help="Path to the nais/cli checkout" default="../cli"
set -euo pipefail

cli_dir="${usage_cli_dir:?}"
tag=local
status=$(git -C "$cli_dir" status --porcelain --untracked-files=normal)
if [[ -z "$status" ]]; then
  tags=$(git -C "$cli_dir" tag --points-at HEAD --sort=-version:refname)
  while read -r candidate; do
    if [[ "$candidate" =~ ^v[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
      tag="$candidate"
      break
    fi
  done <<< "$tags"
fi

export_dir=$(mktemp -d)
trap 'rm -rf -- "$export_dir"' EXIT

mise -C "$cli_dir" exec -- go run ./cmd/gen_docs -format json -output-dir "$export_dir"
node svdoc/scripts/import-cli-reference.mjs \
  "$export_dir/cli.json" "$tag" "$cli_dir/docs"

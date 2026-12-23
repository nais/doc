#!/usr/bin/env bash
#MISE description="Build svdoc for one or more tenants. Usage: mise run build nav ssb (default: all tenants discovered from the nais-tenant-data bucket)"
#MISE depends=["setup"]
#MISE dir="svdoc"
set -euo pipefail

if [ "$#" -eq 0 ]; then
  echo "No tenants specified, discovering from nais-tenant-data bucket"
  NAMES="$(node scripts/list-tenants.mjs --names)"
  if [ -z "$NAMES" ]; then
    echo "No tenants discovered in bucket" >&2
    exit 1
  fi
  # shellcheck disable=SC2086 # tenant names contain no spaces
  set -- $NAMES
fi

rm -rf ../out
mkdir -p ../out

for tenant in "$@"; do
  echo "Building for tenant: ${tenant}"
  TENANT="$tenant" NOT_TENANT="not-$tenant" pnpm run build
  mv build "../out/$tenant"
done

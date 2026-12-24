#!/usr/bin/env bash
#MISE description="Install svdoc dependencies"
#MISE dir="svdoc"
set -euo pipefail

pnpm install --frozen-lockfile

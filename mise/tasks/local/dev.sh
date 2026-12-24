#!/usr/bin/env bash
#MISE description="Run the svdoc dev server with optional tenant"
#MISE dir="svdoc"
#USAGE arg "<tenant>" help="Target tenant" default="nav"
set -euo pipefail

TENANT="${usage_tenant:?}" pnpm run dev

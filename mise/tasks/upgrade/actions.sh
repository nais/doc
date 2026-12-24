#!/usr/bin/env bash
#MISE description="Upgrade GitHub Actions to the latest versions and pin them to commit SHAs"
set -euo pipefail

ratchet upgrade .github/workflows/*.yml

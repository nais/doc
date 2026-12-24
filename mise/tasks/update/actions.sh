#!/usr/bin/env bash
#MISE description="Refresh GitHub Actions commit SHAs without changing version constraints"
set -euo pipefail

ratchet update .github/workflows/*.yml

#!/usr/bin/env bash
#MISE description="Verify all GitHub Actions are pinned"
set -euo pipefail

ratchet lint .github/workflows/*.yml

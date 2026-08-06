#!/usr/bin/env bash
set -euo pipefail
REMOTE="git@github.com:sriramnatrajhen/portfolio.git"   # or https://..., or sriramnatrajhen.github.io
rm -rf .git *.log 2>/dev/null || true
git init -q -b main
git add -A
git commit -q -m "Personal portfolio"
git remote add origin "$REMOTE"
git push -f origin main
echo "Pushed. Enable GitHub Pages: Settings > Pages > main / root."

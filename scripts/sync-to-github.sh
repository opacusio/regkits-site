#!/usr/bin/env bash
# Rebuilds the local git repo after a sandbox recycle (a nested .git does not
# survive restarts) and pushes the current tree to opacusio/regkits-site.
# History is preserved: the script fetches the remote main first and commits
# on top of it.
#
# Usage: ./scripts/sync-to-github.sh "commit message" <github-token>
# The token needs Contents: Read and write on the repo (fine-grained PAT).
set -euo pipefail
MSG="${1:?commit message required}"
TOKEN="${2:?github token required}"
cd "$(dirname "$0")/.."

if [ ! -d .git ]; then
  git init -q -b main
fi

git fetch -q "https://opacusio:${TOKEN}@github.com/opacusio/regkits-site.git" main
git reset -q --mixed FETCH_HEAD
git add -A
git -c user.name="RegKit" -c user.email="hello@regkits.com" commit -q -m "$MSG" || echo "nothing to commit"
git push -q "https://opacusio:${TOKEN}@github.com/opacusio/regkits-site.git" main
echo "pushed: $(git log --oneline -1)"

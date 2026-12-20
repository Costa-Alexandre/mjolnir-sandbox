#!/usr/bin/env bash
set -euo pipefail

# Use a separate tree so generated updates never change a playable branch.
branch=mjolnir-history
previous=$(git rev-parse --verify -q "refs/remotes/origin/$branch" || true)
blob=$(git hash-object -w history.json)
tree=$(printf '100644 blob %s\thistory.json\n' "$blob" | git mktree)
parents=()
if [[ -n "$previous" ]]; then
  if [[ "$(git rev-parse "$previous^{tree}")" == "$tree" ]]; then
    echo "Histórico atualizado."
    exit 0
  fi
  parents=(-p "$previous")
fi
commit=$(git -c user.name='github-actions[bot]' \
  -c user.email='41898282+github-actions[bot]@users.noreply.github.com' \
  commit-tree "$tree" "${parents[@]}" -m 'Atualiza histórico dos branches')
git push origin "$commit:refs/heads/$branch"

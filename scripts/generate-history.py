"""Generate a public index from the fetched origin refs, without checking out branches."""
import json
import re
import subprocess
import sys
from pathlib import Path

REPO = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
ORIGINALS = json.loads(Path(__file__).with_name("summaries.json").read_text(encoding="utf-8"))


def git(*args, stdin=None):
    return subprocess.check_output(["git", "-C", REPO, *args], input=stdin).decode("utf-8", "replace")


def summary(name, sha, subject):
    fallback = ORIGINALS.get(name) or subject
    # Treat files from experimental branches as untrusted data.
    path = sha + ":BRANCH.json"
    size = git("cat-file", "--batch-check=%(objecttype) %(objectsize)", stdin=(path + "\n").encode())
    if not size.startswith("blob ") or int(size.split()[1]) > 16384:
        return fallback
    try:
        data = json.loads(git("cat-file", "blob", path))
    except (ValueError, RecursionError):
        return fallback
    if isinstance(data, dict) and data.get("branch") == name:
        text = data.get("resumo")
        if isinstance(text, str) and text.strip():
            return text.strip()[:240]
    return fallback


def generate():
    refs = git("for-each-ref", "--format=%(objectname) %(refname:strip=3)", "refs/remotes/origin/")
    heads = {}
    for line in refs.splitlines():
        sha, name = line.split(" ", 1)
        if name not in ("HEAD", "mjolnir-history"):
            heads[name] = sha
    if not heads:
        raise SystemExit("Nenhum branch de origin. Execute git fetch --prune origin.")
    if git("rev-parse", "--is-shallow-repository").strip() == "true":
        raise SystemExit("Histórico incompleto. Execute git fetch --unshallow origin.")

    revisions = "\n".join(sorted(set(heads.values()))) + "\n"
    log = git("log", "--stdin", "--topo-order", "-z", "--format=%H%x00%P%x00%cI%x00%an%x00%ae%x00%s",
              stdin=revisions.encode())
    fields = log.removesuffix("\0").split("\0")
    commits = []
    subjects = {}
    for start in range(0, len(fields), 6):
        sha, parents, date, author, email, subject = fields[start:start + 6]
        commit = dict(sha=sha, parents=parents.split(), date=date, author=author)
        login = re.fullmatch(r"(?:\d+\+)?([\w-]+)@users\.noreply\.github\.com", email)
        if login:
            commit["login"] = login[1]
        commits.append(commit)
        subjects[sha] = subject[:240]
    branches = [dict(name=name, sha=sha, summary=summary(name, sha, subjects[sha]))
                for name, sha in heads.items()]
    return dict(version=1, branches=branches, commits=commits)


if __name__ == "__main__":
    print(json.dumps(generate(), separators=(",", ":")))

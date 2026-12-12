---
title: "Bash scripting: next steps"
description: Write safer, reusable bash scripts with strict mode, functions, case, options, error handling, traps and logging, ending with a complete backup script.
sidebar:
  order: 2
---

The basics (arguments, `if`, loops) are in [Shell scripting (RHCSA)](/rhcsa/shell-scripting/). This guide turns quick scripts into **reliable tools**.

## Strict mode

Put this at the top of scripts that change things:

```bash
#!/bin/bash
set -euo pipefail
```

| Setting | Effect |
|---|---|
| `-e` | Stop when a command fails, instead of carrying on with bad state |
| `-u` | Stop on an undefined variable, catching typos like `$fiel` |
| `-o pipefail` | A pipeline fails if **any** part fails, not just the last command |

## Variables, defaults and user input

```bash
BACKUP_DIR="${BACKUP_DIR:-/backup}"     # use the environment value, or /backup by default
read -rp "Enter a username: " user
echo "Hello, ${user}"
readonly LOG_TAG="mybackup"              # constant: cannot be changed later
```

## Functions

```bash
log() {
  local level="$1"; shift
  echo "$(date '+%F %T') [$level] $*"
  logger -t "$LOG_TAG" "[$level] $*" || true   # also send it to the journal; never fail just for logging
}

die() {
  log ERROR "$*"
  exit 1
}

log INFO "Starting"
```

`local` keeps a variable inside the function, so it cannot overwrite one with the same name elsewhere.

## case: tidy multiple choices

```bash
case "${1:-}" in
  start)   echo "Starting..." ;;
  stop)    echo "Stopping..." ;;
  status)  echo "Status..." ;;
  *)       echo "Usage: $0 {start|stop|status}" >&2; exit 2 ;;
esac
```

## Options with getopts

```bash
verbose=0
dest="/backup"
while getopts ":vd:h" opt; do
  case "$opt" in
    v) verbose=1 ;;
    d) dest="$OPTARG" ;;
    h) echo "Usage: $0 [-v] [-d dir]"; exit 0 ;;
    :) echo "Option -$OPTARG needs a value" >&2; exit 2 ;;
    *) echo "Unknown option -$OPTARG" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))          # what remains in "$@" are the non-option arguments
```

## Exit codes and error handling

```bash
if ! cp "$src" "$dest"; then
  die "Copy of $src failed"
fi

command -v rsync >/dev/null || die "rsync is not installed"
[[ $EUID -eq 0 ]] || die "Run this script as root"
```

Exit **0** for success. Use different non-zero codes for different failures (1 = general error, 2 = wrong usage) so callers and monitoring can tell them apart.

## trap: always clean up

```bash
tmpdir=$(mktemp -d)
trap 'rm -rf "$tmpdir"' EXIT                  # runs however the script ends
trap 'die "Failed at line $LINENO"' ERR       # report where a failure happened
```

## A complete example: a logged backup script

```bash
#!/bin/bash
# backup.sh: archive directories to a dated, checksummed file, with logging and retention.
# Usage: sudo ./backup.sh [-d /backup] [-k 7] dir1 [dir2 ...]
set -euo pipefail

readonly LOG_TAG="backup"
dest="/backup"
keep=7

log() { local level="$1"; shift; echo "$(date '+%F %T') [$level] $*"; logger -t "$LOG_TAG" "[$level] $*" || true; }
die() { log ERROR "$*"; exit 1; }

while getopts ":d:k:h" opt; do
  case "$opt" in
    d) dest="$OPTARG" ;;
    k) keep="$OPTARG" ;;
    h) echo "Usage: $0 [-d dir] [-k days] dir1 [dir2 ...]"; exit 0 ;;
    *) echo "Usage: $0 [-d dir] [-k days] dir1 [dir2 ...]" >&2; exit 2 ;;
  esac
done
shift $((OPTIND - 1))

[[ $# -ge 1 ]] || die "Give at least one directory to back up"
[[ $EUID -eq 0 ]] || die "Run as root to read every file"
[[ "$keep" =~ ^[0-9]+$ ]] || die "-k must be a number of days"

trap 'log ERROR "Backup failed at line $LINENO"' ERR

mkdir -p "$dest"
archive="$dest/backup-$(hostname -s)-$(date +%F-%H%M).tar.gz"

log INFO "Backing up: $* -> $archive"
tar --acls --selinux --xattrs -cpzf "$archive" "$@"
sha256sum "$archive" > "$archive.sha256"
log INFO "Created $(du -h "$archive" | cut -f1) archive and checksum"

deleted=$(find "$dest" -name 'backup-*.tar.gz*' -mtime +"$keep" -print -delete | wc -l)
log INFO "Removed $deleted file(s) older than $keep days"
log INFO "Backup finished OK"
```

```bash
sudo install -m 750 backup.sh /usr/local/bin/backup.sh
sudo /usr/local/bin/backup.sh -d /backup -k 7 /etc /home
journalctl -t backup --since today        # the script's log messages
```

## Check your scripts with ShellCheck

```bash
sudo dnf install ShellCheck      # from EPEL
shellcheck backup.sh
```

ShellCheck catches missing quotes, unused variables and common mistakes before they bite.

## Hands-on lab

1. Add `set -euo pipefail` to an old script and fix whatever breaks.
2. Write a `log` function and use it to send messages to both the screen and the journal.
3. Install the backup script above and run it with a 3-day retention.
4. Schedule it with a systemd timer (see [Deploying and maintaining systems](/rhcsa/deploy-maintain/)) and check the results with `journalctl -t backup`.

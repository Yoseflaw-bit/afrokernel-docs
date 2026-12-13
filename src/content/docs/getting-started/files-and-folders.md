---
title: Working with files and folders
description: Create, copy, move, rename, delete, view and find files from the command line.
sidebar:
  order: 4
---

<iframe class="yt-short" width="315" height="560" src="https://www.youtube-nocookie.com/embed/pQD0ayfzy-k" title="Linux has no recycle bin" frameborder="0" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

*Prefer video? Watch this 28-second Short, then read the full guide below.*


## Create

```bash
mkdir projects                 # a folder
mkdir -p projects/web/css      # a folder and any missing parents
touch notes.txt                # an empty file
echo "hello" > hello.txt       # a file with content
```

## Look inside files

```bash
cat hello.txt              # print the whole file (good for short files)
less /var/log/messages     # scroll a long file (q to quit, /word to search)
head -n 5 file.txt         # first 5 lines
tail -n 20 file.txt        # last 20 lines
tail -f /var/log/messages  # watch new lines appear live (Ctrl+C to stop)
wc -l file.txt             # count lines
```

## Copy, move, rename

```bash
cp notes.txt backup.txt          # copy a file
cp -r projects projects-old      # copy a folder (-r = recursive)
mv notes.txt documents/          # move
mv draft.txt final.txt           # rename = move to a new name
```

## Delete

```bash
rm old.txt           # delete a file
rm -r old-folder     # delete a folder and everything in it
rmdir empty-folder   # delete an EMPTY folder only
```

:::danger
There is **no recycle bin** in the terminal. `rm` is permanent. Use `rm -i` to be asked before each deletion until you are confident.
:::

## Wildcards

| Pattern | Matches |
|---|---|
| `*` | Anything |
| `*.log` | Every name ending in `.log` |
| `file?.txt` | `file1.txt`, `fileA.txt` (exactly one character) |
| `[abc]*` | Names starting with a, b or c |

```bash
ls /var/log/*.log
cp *.txt backup/
```

## Find files

```bash
find /etc -name "*.conf"              # by name
find /home -size +100M                # bigger than 100 MB
find /var/log -mtime -1               # changed in the last day
find / -user alice 2>/dev/null        # owned by alice (hide permission errors)
```

## Edit files

Two editors are on almost every server:

- **nano**: easiest. The shortcuts are listed at the bottom (`Ctrl+O` save, `Ctrl+X` exit).
- **vim**: powerful and always present. The minimum you need:

| Key | Action |
|---|---|
| `i` | Start typing (insert mode) |
| `Esc` | Stop typing (back to command mode) |
| `:wq` | Save and quit |
| `:q!` | Quit **without** saving |

## Try it

1. Create `~/lab/a/b/c` in one command.
2. Create three files `one.txt`, `two.txt`, `three.txt`, then copy only the ones starting with `t` into `~/lab/a`.
3. Find every file in `/etc` that was changed in the last 7 days.

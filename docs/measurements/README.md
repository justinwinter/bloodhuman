# Raw measurements

One MacBook Pro (Apple M4 Pro, 24 GB, macOS 27.4), 31 December 2026 to 1 January 2027. Times in the files are UTC; New York is 5 hours behind. Home folder shown as `~` and the user name as `USER`. No mail text, subjects or addresses are in these files.

Most files are the verbatim output of the commands shown inside them, copied from the log of the work session that ran them. They are not re-typed. Two things were **not** saved and are not here: the per-press list of the Superhuman key timing (only the summary lines were printed), and Activity Monitor screenshots.

| File | What it is | When |
|---|---|---|
| `2026-12-31-superhuman-install-size-and-footprint.txt` | Superhuman app size, data folder size, process count, memory per process (`du -sk`, `ps`, `footprint`) | 31 Dec 13:47 New York |
| `2026-12-31-superhuman-footprint-later-readings.txt` | Superhuman total footprint, 9 processes, 1,522 MB | 31 Dec 14:38 New York |
| `2027-01-01-same-minute-bloodhuman-vs-superhuman.txt` | The "same Mac, same inbox, same minute" reading: BloodHuman 33 MB, 1 process, and Superhuman's 9 processes (1,520 MB) | 31 Dec 19:31 New York |
| `superhuman-key-timing-script.mjs` | The exact script that timed Superhuman's key presses through Chrome's DevTools Protocol | used 31 Dec 22:31 New York |
| `2027-01-01-superhuman-key-timing-output.txt` | Its printed output: median 21.4 ms (handlers), 25.4 ms (after drawing), 40.0 ms (Event Timing) | 31 Dec 22:32 New York |
| `2027-01-01-bloodhuman-time-kit10-and-kit13.txt` | `bloodhuman --demo --time` output: the 1.4 ms run behind the README, plus later builds | 31 Dec 22:33 onward |
| `2026-12-31-bloodhuman-memory-runs-earlier-build.txt` | Memory runs of an earlier, smaller build (535,216-byte program) | 31 Dec 15:21 New York |
| `2027-01-01-rerun-footprint-ps-du.txt` | Fresh re-run on the launch build (kit13): sizes, process counts, memory, idle processor time, both apps, in one command list | 31 Dec 23:34 New York |
| `2027-01-01-rerun-bloodhuman-time.txt` | Fresh `--time` run on the launch build (the machine was busy; first-window time is slow, and key presses read 1.8 ms) | 31 Dec 23:35 New York |

## The commands

```sh
# sizes
du -sk /Applications/Superhuman.app ~/Applications/BloodHuman.app
ls -l ~/Applications/BloodHuman.app/Contents/MacOS/bloodhuman
du -sk ~/Library/Application\ Support/Superhuman
ls -l ~/.bloodhuman/mail

# processes and memory ("phys_footprint" is the number Activity Monitor shows as Memory)
pgrep -f "/Applications/Superhuman.app" | wc -l
for p in $(pgrep -f "/Applications/Superhuman.app"); do footprint $p | grep -m1 phys_footprint:; done
footprint <BloodHuman pid> | grep -m1 phys_footprint:
ps -axo pid,rss,cputime,command | grep -E "Superhuman.app|BloodHuman.app"

# idle processor time: cputime before and after 30 seconds
ps -p <pid> -o cputime=; sleep 30; ps -p <pid> -o cputime=

# BloodHuman key presses, made-up demo mail
~/Applications/BloodHuman.app/Contents/MacOS/bloodhuman --demo --time

# Superhuman key presses (real mail; Superhuman restarted once with a local debug port)
node superhuman-key-timing-script.mjs <port>
```

## Read this before quoting the numbers

- BloodHuman's key timing is on made-up demo mail and Superhuman's is on a real inbox, and the methods differ: BloodHuman counts work until the picture is drawn, Superhuman until its handlers finish (and 25 ms after drawing). Superhuman's keys were sent through Chrome's DevTools Protocol, 37 counted presses.
- The memory readings drift: Superhuman read 1,413 to 1,522 MB across the day.
- Superhuman does much more than BloodHuman does (AI, teams, more accounts, full offline mail).
- One Mac, one day, one inbox.

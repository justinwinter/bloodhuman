# How the numbers were measured

31 December 2026, one MacBook Pro with an M4 Pro, macOS 27.4. Both apps open on a real Gmail inbox, read in the same minute.

| | BloodHuman | Superhuman |
|---|---|---|
| App on disk | 766,720 bytes of program, 760 KB as an app | 310 MB |
| Memory footprint, inbox open | 33 MB, 1 process | about 1,520 MB, 9 processes |
| Memory footprint, a mail with layout open | about 71 MB with the Mac's own WebKit helpers, about 45 MB a minute after going back | not measured |
| Processor time, inbox open and idle | 0.11 s in 30 s | not measured |
| Mail kept on disk | 0.65 MB for 2,000 conversations | about 2 GB, and it keeps far more |
| Next mail in the list, work per key press, median | 1.4 ms (slowest 2.9), made-up mail | 21 ms (slowest 28), real mail |

Footprint is what macOS `footprint` reports, the number Activity Monitor shows as Memory.

## What this does not show

- Superhuman does much more: AI, teams, more accounts, full offline mail. Some of its memory pays for that.
- The key press numbers are the work each app does in its own code. For BloodHuman that runs until the picture is drawn. For Superhuman it runs until its handlers are done, before the browser draws: with that, 25 ms. The screen adds up to one refresh to both. Superhuman's keys were sent through Chrome's own test interface, 37 presses, which may add a few ms.
- The rows for a mail with layout and for key presses come from the made-up mailbox (`--demo`, `--time`), not from real mail.
- One Mac, one day, one inbox.

## The first time

Gmail lets an app read only so much a minute. The newest 100 conversations are there within about ten seconds. The next 1,900 took about 20 minutes, in the background. After that they are on your Mac.

Run `bloodhuman --time` to time the keys on yours.

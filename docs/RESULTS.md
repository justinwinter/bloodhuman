# How the numbers were measured

31 December 2026, one MacBook Pro with an M4 Pro, macOS 27.4. For the inbox rows both apps had a real Gmail inbox open and were read in the same minute. Rows that used other mail say so.

| | BloodHuman | Superhuman |
|---|---|---|
| App on disk | 816,304 bytes of program, 824 KB as an app | 310 MB |
| Memory footprint, inbox open | 33 MB, 1 process | about 1,520 MB, 9 processes |
| Memory footprint, a mail with layout open, made-up mail | about 71 MB with the Mac's own WebKit helpers, about 45 MB a minute after going back | not measured |
| Processor time, inbox open and idle | 0.04 s in 30 s | not measured |
| Mail kept on disk | 0.65 MB for 2,000 conversations | about 2 GB, and it keeps far more |
| Next mail in the list, work per key press, median | 1.4 ms (slowest 2.9), made-up mail | 21 ms (slowest 28), real mail |

Superhuman costs $40 a month when billed monthly, so $480 a year; billed annually it is $396. That is the Business plan, from [superhuman.com/mail/pricing](https://superhuman.com/mail/pricing), 31 Dec 2026. The Starter plan is cheaper: $30 a month, or $25 a month billed annually.

Footprint is what macOS `footprint` reports, the number Activity Monitor shows as Memory.

## What this does not show

- Superhuman does much more: AI, teams, more accounts, full offline mail. Some of its memory pays for that.
- The key press numbers are the work each app does in its own code. For BloodHuman that runs until the picture is drawn. For Superhuman it runs until its handlers are done, before the browser draws: with that, 25 ms. The screen adds up to one refresh to both. Superhuman's keys were sent through Chrome's own test interface, 37 presses, which may add a few ms.
- BloodHuman's made-up mail is the `--demo` and `--time` mailbox. Superhuman was only measured on real mail. The raw output and the exact commands are in [measurements](measurements). Missing there: the single presses for Superhuman (only the summary was saved), the 71 and 45 MB readings, and the first-sync times.
- The numbers move a little. Superhuman read between 1,413 and 1,522 MB over the day. The launch build of BloodHuman read 34 MB in a later check; the 33 MB is from the build a few hours before it. On a busier Mac the 1.4 ms was 1.8 ms.
- One Mac, one day, one inbox.

## The first time

Gmail lets an app read only so much a minute. The newest 100 conversations are there within about ten seconds. The next 1,900 took about 20 minutes, in the background. After that they are on your Mac.

Run `cd src && blood run . -- --time` to time the keys on yours.

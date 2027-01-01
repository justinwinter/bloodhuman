# BloodHuman

It's not Superhuman. It's BloodHuman.

![BloodHuman showing a made-up inbox](docs/inbox.png)

A tiny, keyboard-first Gmail and Google Calendar app for the Mac. The screens, keys and speed that Superhuman people know, written from scratch in [Blood](https://blood-lang.org).

| Same Mac, same day | BloodHuman | Superhuman |
|---|---|---|
| App on disk | 0.77 MB | 310 MB |
| Memory in use | 33 MB | 1,520 MB |
| Processes | 1 | 9 |

How these were measured, and what they do not show, is in [RESULTS.md](RESULTS.md).

## What it does

- Sorts the inbox into tabs: Important, News and Other to start with, and your own with rules such as `from:acme.com`, `subject:invoice` or `label:clients`. Plain rules, no model.
- Keeps two accounts side by side. `⌃ 1` and `⌃ 2` switch.
- Shows mail with its pictures and layout, and never runs its scripts. Leaves out tiny, hidden and background pictures and known open trackers where it can spot them. A sender can still tell a mail was opened from an ordinary picture, unless you turn on "Ask before loading pictures" in Settings.
- Is light or dark, like your Mac or as you choose. Newsletters go dark too.
- Puts your Gmail signature under new mail.
- Marks done, reminds, stars, trashes and undoes at once, and tells Gmail in the background. It keeps working offline and sends the changes later.
- Shows a thread as one page, and answers right under the letter.
- Writes, replies and forwards, with files, Cc and Bcc, and ten seconds to change your mind.
- Takes plain words for reminders and events: `3 days`, `8 am`, `fri 2pm - 3pm`.
- Finds mail as you type, then in all of Gmail when you press Enter.
- Shows your week, adds events and invites people.
- Talks straight to Google. There is no BloodHuman server, no account, no analytics and no AI.

## Keys

| | | | |
|---|---|---|---|
| `J` `K` | next, previous | `R` `A` `F` | reply, reply all, forward |
| `Enter` | open, then reply all | `C` | compose |
| `Esc` | back | `⌘ Enter` | send |
| `E` `⇧ E` | done, not done | `⌘ ⇧ Enter` | send and mark done |
| `H` | remind me | `Z` | undo |
| `S` `U` `#` `!` | star, unread, trash, spam | `/` | search |
| `X` `⇧ J` `⇧ K` | select, select more | `Tab` | next tab |
| `N` `P` `O` | next letter, previous letter, fold | `⌘ ⇧ U` | attach |
| `1` `2` | mail, calendar | `B` | new event |
| `G` then `I` `S` `D` `T` `E` `H` | inbox, starred, drafts, sent, done, reminders | `⌘ K` `⌘ ,` | everything else, settings |

Rest the mouse on anything to see its key.

## Try it without an account

```sh
blood run . -- --demo
```

That opens a made-up mailbox. Nothing in it is real and nothing is sent.

## Use it with Google

Google asks every mail app to bring its own key, so you make one once:

1. In [Google Cloud](https://console.cloud.google.com/apis/library), make a project and turn on the Gmail API and the Google Calendar API.
2. Under [Clients](https://console.cloud.google.com/auth/clients), create a client of type **Desktop app** and download its JSON.
3. Save it as `~/.bloodhuman/client.json`, start BloodHuman and press Enter.

For a second account, choose Add Account in `⌘ K`.

Your sign-in is kept in the macOS Keychain. The list of your mail is kept in `~/.bloodhuman`, which only you can read.

## Build

You need Blood 0.0.28 and Xcode's command line tools.

```sh
blood build . --opt z --lto full -o bloodhuman   # the plain way
blood test                                  # the checks
mac/object.sh && mac/app.sh                # the smallest way: needs LLVM 19, makes mac/BloodHuman.app
```

## How it stays small

- No UI toolkit and no Objective-C source. BloodHuman calls AppKit, Core Text and Core Animation from Blood.
- The Mac's own WebKit is loaded only when you open a mail with a layout, and let go a minute after. Everything else, plain mail included, is drawn without it.
- The window is made of small tiles. A key press draws the one or two that changed. The rest are only moved.
- A tile without colour takes one byte a pixel instead of four.
- Two workers per account talk to Google through the `curl` that comes with macOS. The window never waits for them.
- Mail is kept in one flat block of text with one small record per thread.

## What it does not do yet

No send later, no more than two accounts, and no VoiceOver support for the list.

## Thanks

The look and the keyboard flow follow [Superhuman](https://superhuman.com), which made them famous. No code, icon, font or picture was copied from it: every icon here is drawn from scratch and the type is the Mac's own. BloodHuman is not affiliated with or endorsed by Superhuman or Google.

Made by Open Hearth Labs LLC. Apache-2.0.

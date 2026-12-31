# BloodHuman

A tiny Gmail app for the Mac. One column, split inbox, one key for everything. Written entirely in [Blood](https://blood-lang.org).

| Same Mac, same day | BloodHuman | Superhuman |
|---|---|---|
| App size | @SIZE@ | 310 MB |
| Memory in use | @RAM@ | 1,522 MB |
| Processes | 1 | 9 |

How these were measured, and what they do not show, is in [RESULTS.md](RESULTS.md).

## What it does

- Splits the inbox into Important, Newsletters and Other. Your own rules go in `~/.bloodhuman/splits`.
- Archives, snoozes, stars, trashes and undoes at once, and tells Gmail in the background. It keeps working offline and sends the changes later.
- Reads threads as plain, readable text. It loads no images, so nothing tracks you.
- Writes, replies and forwards, with ten seconds to change your mind.
- Finds mail as you type, then in all of Gmail when you press Enter.
- Talks straight to Gmail. There is no BloodHuman server, no account and no analytics.

## Keys

| | | | |
|---|---|---|---|
| `J` `K` | next, previous | `R` `A` `F` | reply, reply all, forward |
| `Enter` `Esc` | open, back | `C` | compose |
| `E` | done | `⌘ Enter` | send |
| `H` | snooze | `Z` | undo |
| `S` `U` `X` | star, unread, select | `/` | search |
| `Tab` | next split | `⌘ K` | everything else |

## Try it without an account

```sh
blood run . -- --demo
```

That opens a made-up mailbox. Nothing in it is real and nothing is sent.

## Use it with Gmail

Google asks every mail app to bring its own key, so you make one once:

1. In [Google Cloud](https://console.cloud.google.com/apis/library/gmail.googleapis.com), make a project and turn on the Gmail API.
2. Under [Clients](https://console.cloud.google.com/auth/clients), create a client of type **Desktop app** and download its JSON.
3. Save it as `~/.bloodhuman/client.json`, start BloodHuman and press Enter.

Your sign-in is kept in the macOS Keychain. Mail that BloodHuman has listed is kept in `~/.bloodhuman`, which only you can read.

## Build

You need Blood 0.0.28 and Xcode's command line tools.

```sh
blood build . --opt z --lto full -o bloodhuman   # the plain way
blood test                                  # the checks
mac/object.sh && mac/app.sh                # the smallest way: needs LLVM 19, makes mac/BloodHuman.app
```

## How it stays small

- No web view, no UI toolkit, no Objective-C. BloodHuman calls AppKit and Core Text from Blood.
- Text is drawn on a gray surface, one byte a pixel instead of four. The few red things are small colour layers on top.
- Two workers talk to Gmail through the `curl` that comes with macOS. The window never waits for them.
- Mail is kept in one flat block of text with one small record per thread.

## What it does not do yet

Attachments are listed by name but not opened or sent. Mail is plain text. It has one account, no calendar and no VoiceOver support for the list.

## Thanks

The single-column inbox and the keyboard flow follow [OpenHuman](https://github.com/michaelmagan/OpenHuman), an open source mail app in the style of Superhuman. No code was copied. BloodHuman is not affiliated with Superhuman or Google.

Apache-2.0

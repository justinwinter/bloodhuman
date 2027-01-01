<p align="center">
  <a href="docs/bloodhuman.mp4"><img src="docs/bloodhuman.webp" width="900" alt="The BloodHuman launch video: 310 MB becomes 0.8 MB, then the app is driven from the keyboard"></a>
</p>
<p align="center"><sub><a href="docs/bloodhuman.mp4">Watch it with sound</a>. It's 32 seconds and the sound is half of it.</sub></p>

# BloodHuman

**It's not Superhuman. It's BloodHuman.**

I use a very good email app. One day I looked at what it was doing to my laptop: 310 MB on disk, 1.5 GB of memory and a $40 a month plan, to show me a list of emails. So over the holidays I had Claude rebuild the part I use, in [Blood](https://blood-lang.org).

I'm not a software engineer. This got out of hand.

<table>
<tr>
<td width="340"><a href="https://iamjustinwinter.com/"><img src="docs/justin.jpg" width="320" alt="Justin Winter, looking very pleased about a 0.8 MB email app"></a></td>
<td>

### Hi, it's me. I'm the guy.

Yes, I made the photo this big on purpose. I'm Justin Winter. I build small things on the side and write about all of them.

**[iamjustinwinter.com](https://iamjustinwinter.com/)** is where everything lives.<br>
**[The Compositor](https://join.thecompositor.co/)** is where I write about it, regularly. Go subscribe.

[X](https://x.com/jcwinter) · [LinkedIn](https://www.linkedin.com/in/justincwinter) · [Threads](https://www.threads.com/@jcwinter) · [Instagram](https://www.instagram.com/jcwinter/) · [Substack](https://substack.com/@justinwinter2) · [GitHub](https://github.com/justinwinter)

If this made you smile, hit the star. I will be checking the number far too often.

</td>
</tr>
</table>

## The short version, in pictures

**This is 310 MB.** Every square is one whole BloodHuman.

<img src="docs/size.jpg" width="900" alt="Superhuman, 310 MB, drawn as a wall of squares. One square is one BloodHuman">

**This is ours.** It's the red dot. 0.8 MB, about the size of one photo on your phone.

<img src="docs/tiny.jpg" width="900" alt="BloodHuman, 0.8 MB, one small red square">

**Hands stay on the keyboard.** `J` and `K` fly through the list. `Enter` opens, with the pictures and the layout.

<img src="docs/fly.jpg" width="900" alt="Moving through the inbox with J and K">
<img src="docs/open.jpg" width="900" alt="A newsletter open, with its chart and layout">

**Not now? `H`.** Type `3 days` or `8 am` and it's gone until then. `R` writes back right under the letter.

<img src="docs/later.jpg" width="900" alt="The reminder box open over the inbox">
<img src="docs/reply.jpg" width="900" alt="A reply being written under the letter">

**Forgot a key? `⌘ K` knows all of them.** And `2` is your week.

<img src="docs/anything.jpg" width="900" alt="The command box open over the inbox">
<img src="docs/week.jpg" width="900" alt="The calendar week">

**Then I checked the memory.** Same Mac, same inbox, same minute.

<img src="docs/memory.jpg" width="900" alt="Memory in use: Superhuman 1,520 MB, BloodHuman 33 MB">

**And the keys.** 1.4 ms of work per key press. Theirs does 21.

<img src="docs/fast.jpg" width="900" alt="1.4 ms from key press to drawn mail. Superhuman: 21 ms">

**Now the part that hurts.** $40 a month, times 12.

<img src="docs/price.jpg" width="900" alt="Superhuman: $480 a year">

**This one is free.** It was my holiday. You can have it.

<img src="docs/free.jpg" width="900" alt="BloodHuman: $0. Free, open source">

Superhuman does a lot more than this does, and some of that memory pays for it. The fine print is in [RESULTS.md](RESULTS.md).

## The facts

A tiny, keyboard-first Gmail and Google Calendar app for the Mac. The screens, keys and speed that Superhuman people know, written from scratch in [Blood](https://blood-lang.org).

| Same Mac, same day | BloodHuman | Superhuman |
|---|---|---|
| App on disk | 0.8 MB | 310 MB |
| Memory in use | 33 MB | 1,520 MB |
| Processes | 1 | 9 |
| Price | $0 | $480 a year, Business plan billed monthly |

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

The look and the keyboard flow follow Superhuman, which made them famous. No code, icon, font or picture was copied from it: every icon here is drawn from scratch and the type is the Mac's own. BloodHuman is not affiliated with or endorsed by Superhuman or Google.

Made by Open Hearth Labs LLC. Apache-2.0.

Words, opinions and the large photo: [Justin Winter](https://iamjustinwinter.com/). More of this at [The Compositor](https://join.thecompositor.co/).

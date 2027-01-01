https://github.com/user-attachments/assets/11aee65c-c5ef-46f2-8f6d-0f54b0fad003

# BloodHuman

**It's not Superhuman. It's BloodHuman.**

I use a really good email app. Then I looked at what it was doing to my laptop: 310 MB on disk, like 1.5 GB of memory and $40 a month, all to show me a list of emails. So over the holidays I had Claude rebuild just the part I use, in [Blood](https://blood-lang.org).

I'm not a software engineer. This got way out of hand, haha.

**[Build from source for now](#build).** There is no ready-made download yet, because the app is not notarized by Apple. To use it with your own mail you also make a free [Google Cloud key](#use-it-with-google), which takes about 10 minutes. The [demo](#try-it-without-an-account) needs no key and no account.

## The short version, in pictures

**This is 310 MB.** Every square is one whole BloodHuman.

<img src="docs/size.jpg" width="900" alt="Superhuman, 310 MB, drawn as a wall of squares. One square is one BloodHuman">

**This is mine.** It's the red dot. 0.8 MB, so about one photo on your phone.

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

**Then I timed the keys.** Mine does 1.4 ms of work per key press and Superhuman does 21.

<img src="docs/fast.jpg" width="900" alt="1.4 ms from key press to drawn mail. Superhuman: 21 ms">

I ran mine on made-up demo mail and theirs on real mail, and the methods differ too, so it's not a perfect test. See [RESULTS.md](docs/RESULTS.md).

**Then there's the price.** Superhuman costs $40 a month when billed monthly, so $480 a year; billed annually it is $396. That is the Business plan, from [superhuman.com/mail/pricing](https://superhuman.com/mail/pricing), 31 Dec 2026.

<img src="docs/price.jpg" width="900" alt="Superhuman: $480 a year">

**Mine's free.** I already spent my holiday on it, so you might as well have it.

<img src="docs/free.jpg" width="900" alt="BloodHuman: $0. Free, open source">

To be fair, Superhuman does way more than this, and some of that memory is paying for it. How I measured everything is in [RESULTS.md](docs/RESULTS.md).

## The facts

A tiny, keyboard-first Gmail and Google Calendar app for the Mac. The screens, keys and speed that Superhuman people know, written from scratch in [Blood](https://blood-lang.org).

## BloodHuman vs Superhuman

| Same Mac, same day | BloodHuman | Superhuman |
|---|---|---|
| App on disk | 0.8 MB | 310 MB |
| Memory in use | 33 MB | 1,520 MB |
| Processes | 1 | 9 |
| Work per key press | 1.4 ms, made-up mail | 21 ms, real mail |
| Price | $0 | $40 a month when billed monthly, so $480 a year; billed annually it is $396 |

<sub>One MacBook Pro, 31 Dec 2026, both apps with a real Gmail inbox open for the memory row. The key presses were timed on different mail and with different methods, so read that row as rough. Price: [superhuman.com/mail/pricing](https://superhuman.com/mail/pricing), 31 Dec 2026, Business plan.</sub>

Superhuman does a lot more: AI, teams, more accounts, full offline mail. If you need those, keep it. How everything was measured is in [RESULTS.md](docs/RESULTS.md), and the raw output is in [docs/measurements](docs/measurements).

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
cd src && blood run . -- --demo
```

That opens a made-up mailbox. Nothing in it is real and nothing is sent.

## Use it with Google

Google asks every mail app to bring its own key, so you make one once. It takes about 10 minutes:

1. In [Google Cloud](https://console.cloud.google.com/apis/library), make a project and turn on the Gmail API and the Google Calendar API.
2. Fill in the [sign-in screen](https://console.cloud.google.com/auth/overview): any name, your own address, **External**. Then press **Publish app** under [Audience](https://console.cloud.google.com/auth/audience). If you skip that, Google signs you out every week.
3. Under [Clients](https://console.cloud.google.com/auth/clients), create a client of type **Desktop app** and download its JSON.
4. Save it as `~/.bloodhuman/client.json`, start BloodHuman and press Enter.
5. Google warns that the app isn't verified. That's your own key, which Google hasn't reviewed. Press **Advanced**, then **Go to** your app.

For a second account, choose Add Account in `⌘ K`.

Your sign-in is kept in the macOS Keychain. The list of your mail is kept in `~/.bloodhuman`, which only you can read.

## Build

You need Blood 0.0.28 and Xcode's command line tools.

```sh
mac/object.sh && mac/app.sh                # the smallest way: needs LLVM 19, makes mac/BloodHuman.app
cd src
blood build . --opt z --lto full -o bloodhuman   # the plain way
blood test                                 # the checks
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

## Questions people ask

**Is BloodHuman free?**
Yes. It costs nothing, the code is open, and the license is Apache 2.0.

**Is it affiliated with Superhuman?**
No. BloodHuman is not affiliated with or endorsed by Superhuman or Google. The look and the keys follow Superhuman. No code, icon or font was copied.

**Does my mail leave my Mac?**
Only to Google, where it already lives. The app talks straight to Gmail and Google Calendar. There is no BloodHuman server and no analytics. Pictures inside a mail load from whoever sent them, unless you turn on "Ask before loading pictures".

**Does it use AI?**
Not inside the app. Claude wrote the code, and I told it what I wanted. Nothing in the app reads your mail with a model.

**What's missing?**
Send later, more than two accounts, and VoiceOver support for the list. There is no ready-made download yet, and it only runs on a Mac with macOS 15 or later.

## Thanks

The look and the keyboard flow follow Superhuman, which made them famous. No code, icon, font or picture was copied from it: every icon here is drawn from scratch and the type is the Mac's own. BloodHuman is not affiliated with or endorsed by Superhuman or Google.

Made by Open Hearth Labs LLC. Apache-2.0.

## Who did this

<table>
<tr>
<td width="200"><a href="https://iamjustinwinter.com/"><img src="docs/justin.jpg" width="180" alt="Justin Winter"></a></td>
<td>

Hi, I'm [Justin Winter](https://iamjustinwinter.com/). I build stuff on the side and write about pretty much all of it.

**[Come say hi on X, @jcwinter](https://x.com/jcwinter)**, and tell me what broke.

**[How I built this](https://iamjustinwinter.com/bloodhuman)** is the build log for BloodHuman.

**[The Compositor](https://join.thecompositor.co/github)** is where I write about building with AI, pretty much every day. Go subscribe.

[iamjustinwinter.com](https://iamjustinwinter.com/) · [LinkedIn](https://www.linkedin.com/in/justincwinter) · [Threads](https://www.threads.com/@jcwinter) · [Instagram](https://www.instagram.com/jcwinter/) · [Substack](https://substack.com/@justinwinter2)

If this made you smile, hit the star. I'm going to be checking that number way too much.

</td>
</tr>
</table>

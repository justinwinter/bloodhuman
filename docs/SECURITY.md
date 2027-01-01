# Security

BloodHuman reads your mail, so please tell me about problems before you post them.

**Report it:** write to hello@openhearthlabs.com with "BloodHuman security" in the subject. Say what you did and what happened. Leave real mail, passwords and keys out of it. Please don't open a public issue for something that could expose someone's mail.

This is a small side project, so I can't promise a response time. Fixes go to `main`, and only the newest version gets them.

## What the app keeps, and where

- Your Google sign-in is in the macOS Keychain.
- The list of your mail and your settings are in `~/.bloodhuman`, in files only your Mac user can read.
- Files you open from a mail are saved in your Downloads folder.
- Your Google Cloud key file is `~/.bloodhuman/client.json`. Never commit it or paste it in an issue.
- There is no BloodHuman server, so there is nothing of yours on our side.

To cut the app off, remove it under [your Google account's connections](https://myaccount.google.com/connections).

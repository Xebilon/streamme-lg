<p align="center">
  <img src="app/largeIcon.png" width="110" alt="StreamMe logo">
</p>

<h1 align="center">StreamMe for LG TVs</h1>

<p align="center"><b>Your world. Your next obsession.</b><br>
Films, series and live TV from your own IPTV provider, in one Netflix-style app for LG webOS TVs.</p>

<p align="center">
  <a href="https://github.com/Xebilon/streamme-lg/releases/latest"><b>Download the newest version</b></a> ·
  <a href="#install-it-step-by-step">Install guide</a> ·
  <a href="#using-the-remote">The remote</a> ·
  <a href="#troubleshooting">Troubleshooting</a> ·
  <a href="https://github.com/Xebilon/reelbox-android">StreamMe for Android</a>
</p>

![StreamMe on an LG TV: Home](docs/screenshots/home.jpg)

StreamMe plays what your IPTV provider gives you with an **Xtream Codes** account and puts it in order: posters, a TV guide, Continue watching, My List, merged versions of the same film and much more. It brings no channels or films of its own.

This is the LG version. It is the same StreamMe as the [Android app](https://github.com/Xebilon/reelbox-android), with the same look, the same features and the same version numbers, made for the LG remote and the Magic Remote and using the TV's own video player.

> [!IMPORTANT]
> **StreamMe is a player only.** It has no channels, films, series, playlists or guides of its own. It doesn't host, sell, link to or recommend any content or provider, and it isn't linked to any provider.
> You sign in with a subscription or playlist you already have. Only play content you have the right to watch, and follow the law where you live. See the [Terms of use](TERMS.md).

> [!NOTE]
> StreamMe isn't in the LG Content Store. You install it with LG's free **Developer Mode**, from a PC on the same network. It takes about 15 minutes the first time, and the guide below goes through every step. After that, StreamMe keeps Developer Mode going by itself.

## Contents

- [What you get](#what-you-get)
- [What's different on an LG TV](#whats-different-on-an-lg-tv)
- [Before you start](#before-you-start)
- [Install it, step by step](#install-it-step-by-step)
- [Keeping it installed: the 1,000 hours](#keeping-it-installed-the-1000-hours)
- [The first start](#the-first-start)
- [Using the remote](#using-the-remote)
- [Updating](#updating)
- [Settings](#settings)
- [Known bugs and beta features](#known-bugs-and-beta-features)
- [Troubleshooting](#troubleshooting)
- [Privacy](#privacy)
- [Terms of use and licence](#terms-of-use-and-licence)
- [Versions](#versions)
- [How this repository works](#how-this-repository-works)

## What you get

| | |
|---|---|
| ![Live TV](docs/screenshots/live.jpg) | ![TV guide](docs/screenshots/guide.jpg) |
| ![The player's options](docs/screenshots/player.jpg) | ![Settings: Developer Mode](docs/screenshots/devmode.jpg) |

**Home and the library**
- A big banner with posters and backdrops, and rows for Continue watching, My List, new films, new episodes, and more. Choose which rows you see and in what order.
- Films and series with posters, ratings, plot, cast and "More like this".
- **Merged versions:** the same film or channel in 4K, FHD, HEVC or another language becomes one poster or one channel, and you pick the version. The full names are kept, so you always see which version you're watching.
- Search across films, series, channels and what's on in the guide, as you type.
- **Advanced filters** (genre, released from any year to any year, length, an actor or director, rating, language), Surprise me, collections, and badges for 4K, HDR, Dolby and new episodes. The genre filter takes several genres at once, or rules one out. **Ask StreamMe** understands *films like Alien*, *with Tom Cruise*, *between 1985 and 1995*, *about sharks* and more.
- **Ask StreamMe** (✦ in the search bar): type what you'd like to watch, like *"a funny film from the 90s"* or *"something like Interstellar"*, or pick one of the suggestions with the remote, then narrow it down: *only series*, *newer*, *something else*. Nothing is sent anywhere.

**Live TV and the guide**
- A channel list with what's on now and next, and a full **TV guide** (grid) for every channel your provider has a guide for. It keeps itself up to date, also when you come back to StreamMe.
- **Your own guide (XMLTV)** as a backup, off unless you turn it on: for channels where your provider has no guide, or ones you choose. Up to five guide addresses; a channel takes its guide from the first one that has it. The TV downloads and reads them for you once a day.
- **A second provider**, off unless you add one: another subscription you have. Its channels and films become extra versions of the same ones in yours, to fall back on when one doesn't play.
- **The channel's programmes beside the list:** stop on a channel for a second and it plays in a small player above them; now and next, then the rest of the day and tomorrow to move down through (OK on one: *Remind me*). OK on the channel fills the screen, Back puts it back beside the list.
- Favourites, your own channel lists, channel numbers (type a number to jump), the last channel, and choosing which countries you see.
- **Start over** and **replay** for channels where your provider keeps recordings (catch-up), and **pause live TV** on those channels: press Pause, then Play to carry on from there, or Rewind to go back about 30 seconds. Back returns to live. A **Catch-up** list next to Favorites has only those channels, each with a clock-going-backwards mark and how many days back. If one version of a channel has no catch-up but another one has, StreamMe uses that one.
- **The live TV bar:** in full screen on a channel with catch-up, the player's bar is the programme that's on. Left and Right move back and forward along it (the time and the programme show above it), and about a second later it plays from there. The end of the bar is live.
- Reminders for programmes, shown when they start while StreamMe is open, in a window with *Watch now* and *Close*, and (if you like) a 10-second countdown that switches to the programme.

**In the player**
- Full screen with the TV's own player, which plays MPEG-TS, HLS, MKV, AVI, MP4 and more.
- **Switches version by itself** when a channel or film won't play, and tells you which version it switched to. You choose how quickly: *Quick* (5 s), *Normal* (8 s) or *Patient* (15 s).
- **Skip intro** and **Skip recap** during episodes TheIntroDB knows (a free shared database), and the next episode's countdown when the credits start.
- **Changing channel** shows what's on now and next for a moment, and **OK** opens the channel list right in the player.
- **Subtitles from the internet**, off unless you turn it on: *Find subtitles* in the player's menu looks on SubDL, then OpenSubtitles, in your languages, with your own free accounts (Settings → Player, picture and sound → Subtitles). The menu can move them half a second earlier or later.
- Picture: Fit, Zoom, Stretch, 16:9 or 4:3, remembered for each title if you like.
- Sound and subtitle tracks (when the stream has more than one), sleep timer (it fades the sound out at the end), playback speed, stream info.
- Next episode, with or without a countdown, and resume where you stopped.

**Make it yours**
- **Profiles** with their own My List, history and settings, and a PIN lock for adult categories. **Kids profiles** show only the categories you choose.
- **Sync through your own WebDAV** (off unless you turn it on): My List, favourites, channel lists and where you stopped follow you between the TV and StreamMe on your phone or TV box. Encrypted with your passphrase.
- **The library refreshes by itself** (every 1, 3, 6 or 12 hours, or never), and **the screen dims on the menus** after a few quiet minutes, to protect OLED screens.
- **Every feature can be switched off** in Settings → Features, so if something doesn't work on your TV you can turn it off. New ones are marked **Beta**.
- **Report a problem** shows a QR code: scan it with your phone to open a bug report with the diagnostics filled in.
- **Themes:** Dark, True black (good for OLED TVs) or Light, with one of 8 colours, for each profile.
- In English, with four text sizes, a short tour and first-time tips. Dates and times follow the TV's region.

## What's different on an LG TV

| On LG | Why |
|---|---|
| **Installed with Developer Mode** from a PC, not from the store | StreamMe isn't in the LG Content Store. |
| **Keeps Developer Mode going by itself** | LG ends a Developer Mode session after 1,000 hours, and the TV then removes the app. StreamMe renews it once a day ([how](#keeping-it-installed-the-1000-hours)). |
| **The TV's own video player** | It plays more formats than a web browser, including Dolby audio, which the TV handles. |
| **Updates are installed from the PC** | StreamMe tells you when a new version is out, and you install it like the first time. Your sign-in and settings stay. |
| **Hold OK** for the menu on a poster or channel | The LG remote has no menu key. The red button works too. |
| Not on LG: Cast, picture-in-picture, downloads, file backups, setting up the TV from a phone, frame-rate matching and Dolby passthrough settings | These need parts of Android that a webOS app can't use. The TV's own picture and sound settings take care of frame rate and Dolby. |

## Before you start

You need:

1. **An LG TV with webOS 4 or newer** (2018 models and later). On the TV, the version is under Settings → Support → TV information (on older TVs: Settings → All settings → General → About this TV). See [Older LG TVs](#older-lg-tvs) for what differs on webOS 4, 5 and 6.
2. **A PC** (Windows 10 or newer, macOS or Linux) on the **same home network** as the TV.
3. **A free LG developer account.**
4. **Your IPTV provider's sign-in** (Xtream Codes): the server address, your username and your password. A full playlist link (the one with `get.php?username=…`) works too.

### Older LG TVs

Each webOS version runs apps in the web engine it came with, and older ones are a lot older: webOS 4 (2018) has Chromium 53, webOS 5 (2020) has 68, webOS 6 (2021) has 79, webOS 22 has 87. Up to 2.3, StreamMe for LG needed webOS 22 or newer, and on older TVs it stayed on a **black screen**.

Since 2.4 the LG app is built so it runs on all of them, from webOS 4 on:

- its JavaScript is converted to what Chromium 53 understands, and small stand-ins fill in what those engines lack;
- its layout has fallbacks for what they don't draw (newer grid and spacing rules, picture shapes, sizes that follow the screen), so it looks the same, with small differences in spacing;
- if StreamMe still can't start on a TV, it says so on the screen, with what went wrong, instead of staying black. Please send that in an issue, with your TV's model.

At the start, StreamMe checks what the TV's web engine can do and keeps only the fallbacks that engine needs; a newer TV keeps almost none, so they don't slow it down. On every LG TV, StreamMe also leaves out what a TV draws slowly: there's no blur, and *Follow what you're on* (Home's background changing to the title you move to) is off at first. You can turn it on in Settings → Features.

This was tested in the same web engines as webOS 4, 5, 6 and 22 on a computer (sign-in, Home, Movies and Series, filters, a film's page, Ask StreamMe, Live TV, the guide, search, the remote and the pointer, and the player's menus), slowed down to a TV's speed, and in a current engine for newer TVs. A test version ran on a real LG TV, which is where the 2.4 fixes for the player and the windows came from. Playback itself uses the TV's own player, and on older models some stream formats may not play.

## Install it, step by step

### 1. Make an LG developer account (once)

On your PC or phone, go to **[webostv.developer.lge.com](https://webostv.developer.lge.com)**, choose **Sign In**, then **Create Account**, and follow the steps. It's free. Keep the e-mail address and password at hand; you need them on the TV.

### 2. Turn on Developer Mode on the TV (once)

1. On the TV, open the **LG Content Store** (called **Apps** on newer TVs) and search for **Developer Mode**. Install it.
2. Open **Developer Mode** and sign in with your LG developer account.
3. Turn on **Dev Mode Status**. The TV asks to restart; let it.
4. Open **Developer Mode** again and turn on **Key Server**.
5. Leave this screen open. It shows the TV's **IP address** and a **passphrase** (six letters and numbers), which you need in step 4.

### 3. Install webOS Dev Manager on the PC (once)

**webOS Dev Manager** is a free program that installs apps on a TV in Developer Mode. Download it from **[its releases page](https://github.com/webosbrew/dev-manager-desktop/releases/latest)**: the `.msi` file for Windows, the `.dmg` for a Mac, or the `.deb` or `.AppImage` for Linux. Install and open it.

### 4. Connect the PC to the TV (once)

In webOS Dev Manager, add a device:

| Field | What to enter |
|---|---|
| Name | Anything, for example `Living room TV` |
| IP address | The IP address on the TV's Developer Mode screen |
| Port | `9922` (the default) |
| Username | `prisoner` (the default) |
| Passphrase | The passphrase on the TV's Developer Mode screen |

Save. Dev Manager connects to the TV and shows its information, including how long the Developer Mode session has left.

### 5. Download StreamMe

On the PC, open the **[newest release](https://github.com/Xebilon/streamme-lg/releases/latest)** and download the file that ends in **`-lg.ipk`**, for example `StreamMe-2.0-lg.ipk`.

### 6. Install it

In webOS Dev Manager, open **Apps**, choose **install**, and pick the `.ipk` file (you can also drag the file onto the window). After a few seconds StreamMe is in the list.

### 7. Open it

On the TV, StreamMe is now with your other apps: press the **Home** button on the remote and find **StreamMe** in the list (on some TVs under **Apps** or at the end of the row). You can move it to where you want it, like any app.

You can turn off **Key Server** in the Developer Mode app now if you like; turn it on again when you install an update.

## Keeping it installed: the 1,000 hours

LG lets a Developer Mode session run for **1,000 hours (about 41 days)**. When it runs out, the TV turns Developer Mode off and **removes the apps installed with it**. Normally you would open the Developer Mode app now and then and press **Extend**.

**StreamMe does that for you.** Once a day, when you open StreamMe, it renews the session with LG, the same way the Developer Mode app's button does. You can see how it went in **Settings → App → LG Developer Mode**: the time left and when it was last renewed. There's a **Renew now** button too, and a switch, **Keep Developer Mode on**, in case you'd rather do it yourself.

So: **open StreamMe at least once a month**, with the TV online, and it stays installed.

<details>
<summary><b>If StreamMe says it can't read the session key</b></summary>

Renewing needs the TV's Developer Mode session key. StreamMe normally reads it on the TV by itself. If it can't on your TV, it asks you to paste it once:

1. On the PC, open webOS Dev Manager and connect to the TV (Key Server on).
2. Open the **Terminal** and type:
   ```
   cat /var/luna/preferences/devmode_enabled
   ```
3. It prints a long line of letters and numbers. That's the key.
4. On the TV, go to **Settings → App → LG Developer Mode**, paste or type it into **Session key**, and choose **Save**.

StreamMe keeps the key on the TV and only ever sends it to LG (developer.lge.com). If you turn Developer Mode off and on again in LG's app, the key changes; StreamMe will ask for the new one.
</details>

<details>
<summary><b>If the session runs out anyway</b></summary>

If the TV was off or offline for more than 41 days, or the switch was off, the TV removes StreamMe. Turn Developer Mode on again (step 2) and install StreamMe again (step 6). You'll need to sign in again.
</details>

## The first start

1. **Before you start.** The first time, StreamMe says what it is: a player only, with no content of its own. Press **OK** on *I understand* (or read the terms first; the arrows scroll them).
2. **Sign in** with the server address, username and password from your provider. You can also paste your full playlist link (with `get.php?username=…`) into **Server**, and the rest fills in by itself.
   > Tip: typing with the remote is slow. With the **LG ThinQ** app on your phone, you can usually type into the TV from the phone.
3. **The tour.** A short tour shows the main things, and small tips come up the first time you open each page. You can take the tour again in Settings → App.
4. **Choose your countries** (optional). If your provider has channels and films from many countries, StreamMe asks which you want to see. Change it any time in Settings → Live TV and guide.
5. **Wait for the library** the first time. A big provider can have hundreds of thousands of titles; StreamMe loads them once and keeps them on the TV, so the next start is quick.

## Using the remote

| Button | What it does |
|---|---|
| **Arrows** | Move around. In the player: up and down change channel; left and right go back or forward 10 seconds in films and episodes. |
| **OK** | Open or play. In the player: pause and play a film or episode; on live TV, the channel list. |
| **Hold OK** | The menu for a poster or a channel: My List, Favourites, your channel lists, versions, Hide. In the player: picture mode, sound and subtitles, sleep timer, speed and stream info. |
| **Back** | Back one step: closes the player, a menu or a page. On Home it leaves StreamMe. |
| **CH + / CH −** | Next or previous channel while watching. In lists, a page down or up. |
| **0–9** | Jump straight to a channel number. |
| **Play, Pause, Stop** | What they say. Stop closes the player. |
| **⏪ ⏩** | Back or forward 30 seconds. |
| **Red** or **Info** | The menu for a poster or channel (like holding OK). In the player: the options. |
| **Green** | The TV guide |
| **Yellow** | Search |
| **Blue** | My List |
| **Magic Remote pointer** | Point and click anywhere. Hold the wheel down on a poster or channel for its menu. When you use the arrows again, the pointer hides and the focus frame comes back. |

## Updating

When a new version is out, StreamMe shows **"StreamMe 2.1 is ready"** with what's new, once, when you open it (you can turn this off in Settings → App). To install it:

1. On the PC, download the new `-lg.ipk` file from the [releases page](https://github.com/Xebilon/streamme-lg/releases/latest).
2. In webOS Dev Manager, connect to the TV (turn **Key Server** on in the Developer Mode app if it's off) and install the file, as in [step 6](#6-install-it).

Your sign-in, profiles, My List and settings stay. After the update, StreamMe shows what's new once.

## Settings

Settings is the gear at the bottom of the menu on the left (your profile picture at the top right has it too). It fills the screen, with its sections on the left and the one you're in on the right; Back goes from the options to the sections, and then out. The sections:

| Section | What's in it |
|---|---|
| Player, picture and sound | Picture mode, subtitles (size, background), preferred languages, the next-episode countdown, skip intro, pause live TV, switching version by itself and how quickly |
| Live TV and guide | Stream format (HLS or MPEG-TS), countries, channel versions, the guide |
| Films and series | Versions, merging, hidden titles |
| Home and search | Which rows you see, the banner, where StreamMe starts |
| Downloads and data | How much space StreamMe uses on the TV |
| Profiles and parental lock | Profiles, and a PIN for adult categories |
| Features | Every feature, with a switch and a **Show me** button |
| App | Theme and colour, text size, updates, **LG Developer Mode**, the tour, help and About |

## Known bugs and beta features

This list shows what's known to be wrong right now, what you can do until it's fixed, and what is still beta. Found something else? [Open an issue](https://github.com/Xebilon/streamme-lg/issues) with your TV model, its webOS version and *Copy diagnostics* (Settings → App).

> [!NOTE]
> **StreamMe for LG is beta.** 2.0 was the first LG release. It has been tested on a simulated LG TV, but not yet on a real one, so expect a few rough edges. Every feature can be turned off in **Settings → Features**, and the rest of StreamMe keeps working.

### Known bugs

None known right now. Fixed in 2.4: on LG TVs older than webOS 22, StreamMe stayed on a black screen; a black box behind the channel banner; the player's settings menu running off the screen; windows opening and closing by themselves; slowness.

### Beta features

Confirmed on a real LG TV, and no longer beta since 3.0: **skip intro and recap**, **pause live TV**, and **start over and replay**.

| Feature | Where it may go wrong | If it does |
|---|---|---|
| **Switch version by itself** (new in 2.2) | A provider that's slow to start every channel can make it switch too soon on *Quick*. | Choose *Patient* in Settings → Player, or turn it off. |
| **The live TV bar** (new in 3.0) | Needs catch-up for that channel and a guide for the programme's times. Every move along it starts a new catch-up stream in the TV's player, which takes a moment. | Turn off *Live TV bar*; Rewind still goes back 30 seconds. |
| **Subtitles from the internet** (new in 3.0, off unless you turn it on) | Goes through StreamMe's service on the TV. Not every title has subtitles there, and they can be a little out of step. Not yet tried on a real TV. | Move them in the player's menu, or turn it off. |
| **A second provider** (new in 3.0, off unless you add one) | Matched by name (and TMDB number); a few may not match. | Pick another version, or turn it off. |
| **Several guide addresses** (new in 3.0) | A guide that can't be read is skipped (the setup says which). | Remove that address. |
| **Themes** (new in 2.2) | Light is new on a TV: some corner may still look made for a dark background. | Pick Dark again, or turn off *Themes*. |
| **Advanced filters** and **Ask StreamMe** (new in 2.2, more in 2.3) | The filter uses each title's own genres, not your provider's category names; films' genres are looked up in the background, the ones on your page first, and until then a genre filter leaves a film out. Ask StreamMe understands set English words and phrases, not everything. | Turn either off. |
| **Keep Developer Mode on** | It depends on StreamMe being allowed to read the Developer Mode key on your TV, which hasn't been tried on a real TV yet. | Check **Settings → App → LG Developer Mode** after the first day: it should say *Session OK* with the hours left. If it asks for the key, [paste it once](#keeping-it-installed-the-1000-hours). Until you've seen it work, also look at the hours left in webOS Dev Manager now and then, and press **Extend** in LG's Developer Mode app if they get low. |
| **Playing with the TV's own player** | The formats a TV plays differ between models; a few streams may not start. | Pick another version of the channel or film (hold OK), or try the other stream format (HLS or MPEG-TS) in Settings → Live TV and guide. |
| **Choosing sound and subtitle tracks** | The video plays in the TV's own player, and not every webOS version lets an app switch its tracks. | Use the stream's default track, or pick another version of the film or channel. |
| **Picture modes** (Zoom, Stretch, 16:9, 4:3) | The TV's player may ignore them on some models. | Choose *Fit* again in the player's menu. |
| **Playback speed** and **Stream info** | Some TVs don't share these details with the app, so speed may not change and stream info may be empty. | Turn off *Playback speed* or *Stream info* in Settings → Features. |
| **Hold OK for the menu** | How long a "hold" is may feel different on your remote. | Use the red button (or Info) instead: it opens the same menu. |
| **The Magic Remote's pointer** | Hover and click have only been tested without a real Magic Remote. | Use the arrows and OK; the pointer hides when you do. |
| **Update notices** | New in 2.0. | Updates are always on the [releases page](https://github.com/Xebilon/streamme-lg/releases) too. |
| **Channel list in the player** (new in 2.1) | OK on live TV opens it; holding OK still opens the options. | Turn off *Channel list in the player*. |
| **Your own guide (XMLTV)** (new in 2.1, off unless you turn it on) | The TV's service downloads the guide; a very big guide takes a while, and a match by name can be wrong. | Fix a match by holding OK on the channel (*Guide*), or turn it off. |
| **Sync with your own WebDAV** (new in 2.1, off unless you turn it on) | Goes through StreamMe's service on the TV; tested with a standard WebDAV server. | *Sync now* in Settings → Profiles, or turn it off. |
| **Switch to the programme when it starts**, **Choose what kids profiles show** and **Dim the screen on menus** (new in 2.1) | New. | Each can be turned off in Settings → Features. |

## Troubleshooting

<details>
<summary><b>StreamMe has disappeared from the TV</b></summary>

The Developer Mode session ran out, and the TV removed the apps installed with it. See [If the session runs out anyway](#keeping-it-installed-the-1000-hours).
</details>

<details>
<summary><b>webOS Dev Manager can't connect to the TV</b></summary>

- Open the Developer Mode app on the TV and check that **Key Server** is on.
- Check the IP address: it can change when the TV restarts. Change it in Dev Manager if it has.
- The PC and the TV must be on the same network (not a guest network).
- If you turned Developer Mode off and on again, the passphrase is new: enter it again.
</details>

<details>
<summary><b>"Couldn't renew the session"</b></summary>

- The TV must be online. Try **Renew now** in Settings → App → LG Developer Mode.
- If it says LG didn't accept the key, the key has changed (Developer Mode was turned off and on). Get the new one as described in [the 1,000 hours](#keeping-it-installed-the-1000-hours).
- Until it works, you can renew in LG's Developer Mode app (the **Extend** button).
</details>

<details>
<summary><b>A channel or film won't play</b></summary>

- Try **Try again**. If the channel has other versions (HD, FHD, HEVC…), hold OK on it and pick another one.
- In Settings → Live TV and guide, try the other stream format (HLS or MPEG-TS).
- Some providers allow only one stream at a time on your account: stop watching on other devices.
- A very few formats can't play on some TVs. The message tells you when the TV's player doesn't support a file.
</details>

<details>
<summary><b>Text is too small or too big</b></summary>

Settings → App → Text size. StreamMe starts at **Small** on LG TVs (since 2.4: the TV already makes everything bigger for the distance you sit at).
</details>

<details>
<summary><b>Something else is wrong</b></summary>

Turn off the feature that misbehaves in **Settings → Features** until it's fixed, and [open an issue](https://github.com/Xebilon/streamme-lg/issues) saying what happened, your TV model and its webOS version. **Settings → App → Copy diagnostics** shows a short report (with no passwords or account names) you can include.
</details>

## Privacy

- StreamMe has **no server address built in** and no account of its own. It talks to your provider's server, and nothing else, for your films, channels and guide. The QR code and player parts of the page come from **jsDelivr**.
- Your sign-in, lists, history and settings are kept **only on the TV**.
- The **Developer Mode key** is only sent to LG (developer.lge.com), to renew the session.
- **Sync** (off unless you turn it on) sends one encrypted file to *your own* WebDAV storage, and nowhere else. **Your own guide** is downloaded from the addresses you enter. A **second provider** you add is asked the same things as your main one. **Subtitles from the internet** (off unless you turn it on) asks SubDL and OpenSubtitles with your own keys, sending only the title's name, year, TMDB number, season and episode. StreamMe's service on the TV only asks the addresses you typed in, and those two subtitle sites when you search.
- Looking for updates asks GitHub for the list of releases of this repository. You can turn it off.
- **Skip intro** asks TheIntroDB about the episode you're watching (the series' TMDB number, season and episode only). You can turn it off.
- No ads, no tracking, no statistics.

## Terms of use and licence

Using StreamMe means accepting its **[Terms of use](TERMS.md)**. In short: StreamMe is a player only, with no content of its own; you bring your own subscription or playlist and are responsible for having the right to watch what you play; and it's free and comes as it is, without any warranty. The TV shows a short notice once before you sign in (and once to everyone who updates to 2.1a). *Terms of use*, *Privacy* and *Open-source licences* are in **Settings → App → About**.

**Licence.** StreamMe for LG is free software under the [GNU General Public License version 3](LICENSE), like [StreamMe for Android](https://github.com/Xebilon/reelbox-android). You may use, study, share and change it. If you share a changed version, it has to stay under the same licence, with its source code. The page uses hls.js and mpegts.js (Apache 2.0) and qrcode-generator (MIT).

**In this repository**, issues, pull requests and discussions that name, link to or recommend providers, playlists or other sources are closed. Screenshots and examples only use made-up titles.

## Versions

StreamMe for LG has the same version numbers as the Android app: **2.0** on LG is the same StreamMe as 2.0 on Android.

- A new main version: 2.0, 3.0
- Smaller additions: 2.1, 2.2
- Fixes: 2.1a, 2.1b

Each release also has a build number (`build-7` on the releases page), which StreamMe uses to tell versions apart. What changed in each version is in the [changelog](CHANGELOG.md).

## How this repository works

StreamMe's interface is shared with the Android app and lives in [reelbox-android](https://github.com/Xebilon/reelbox-android) (`web/Reelbox.html`). This repository holds only the LG parts:

| Path | What it is |
|---|---|
| `app/` | The LG app's description (`appinfo.json`), icons and start screen |
| `service/` | The small service on the TV that renews Developer Mode (`service.js`) |
| `interface.ref` | Which version (commit) of the shared interface this release is built from |
| `version.txt` | The version number |
| `tools/build.sh` | Builds the `.ipk`: fetches the interface, adds the LG settings, and packages it with LG's tool (`ares-package`) |
| `.github/workflows/` | GitHub Actions: every change to `main` builds a release |

To build it yourself you need Node.js, Python 3 and curl:

```
tools/build.sh                                    # → dist/StreamMe-2.0-lg.ipk
INTERFACE_FILE=path/to/Reelbox.html tools/build.sh   # build with a local copy of the interface
```

## Also on Android

StreamMe for Android phones, tablets and TV boxes (Google TV, Android TV, Fire TV): **[reelbox-android](https://github.com/Xebilon/reelbox-android)**.

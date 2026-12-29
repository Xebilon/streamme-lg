# Changelog

StreamMe for LG has the same version numbers as [StreamMe for Android](https://github.com/Xebilon/reelbox-android/blob/main/CHANGELOG.md): a new main version is 2.0, 3.0; smaller additions are 2.1, 2.2; fixes are 2.1a, 2.1b. Everything in the shared interface is described in the Android changelog too.

## 3.0a · 29 Dec 2026 · build 9

StreamMe **3.0a** for LG fixes your own guide (XMLTV): it was read and matched, but its programmes didn't show.

### Fixed
- **Your own guide now shows:** for channels your provider has no guide for, its programmes are in the channel list, the TV guide, beside the list and on the live TV bar. Before, the guide was loaded and its channels matched, but only a few places showed it. A channel you chose your own guide for shows it everywhere too. A channel your provider has a guide for still uses your provider's.
- **More channels match:** channel names with the country written as |SE|, SE ▎ or ┃SE┃ in front now match the guide's channels, as SE: and SE | already did. To match more of yours, open the guide setup again and choose Load.
- **The live TV bar** picks the right programme when a guide's programmes overlap.

## 3.0 · 29 Dec 2026 · build 8

StreamMe **3.0** for LG lets you move back through live TV on the player's bar, finds subtitles on the internet, and can use a second provider as a backup. The trailer button is gone, and three features you tried on your TV are no longer beta.

### New
- **The live TV bar:** in full screen on a channel with catch-up, the player's bar is the programme that's on, from its start to its end. Left and Right on the remote move along it (holding moves faster), with the time and the programme above the bar; about a second after you stop, it plays from there. The end of the bar is live, and Back returns to live too.
- **Subtitles from the internet:** *Find subtitles* in the player's menu looks on SubDL, then OpenSubtitles if SubDL has nothing, in your languages, for films and episodes (from a season's pack, the right episode is picked out). Then the menu can move them half a second earlier or later. You add your own free accounts in **Settings → Player, picture and sound → Subtitles**; StreamMe has none there. StreamMe's service on the TV does the asking.
- **A second provider:** another subscription you have, in **Settings → Live TV and guide**. Its channels and films become extra versions of the same channels and films in yours, after your own, so *Switch version by itself* falls back on it when one doesn't play. What only it has isn't added.
- **Several guide addresses (XMLTV):** up to five, one on each line. A channel takes its guide from the first one that has it.
- **Catch-up made easy to find:** a **Catch-up** list next to Favorites with only the channels you can watch back, a clear mark on those channels (a clock going backwards, and how many days), and *Catch-up: earlier programmes* with *All recorded programmes* in the channel's list beside the list.
- **Catch-up from the right version:** when the version of a channel you watch has no catch-up but another version of it has, Start over, the live TV bar and replays use that one.
- **Reminders you can answer:** a window with *Watch now* and *Close* when a programme starts.

### Removed
- **Watch trailer:** it had to open the YouTube app, and often didn't find the provider's trailer.

### No longer beta
Confirmed on your LG TV: **Skip intro and recap**, **Pause live TV** and **Start over and replay**.

### Also
- Recordings, multi-view and pictures while you drag are in StreamMe for Android only: an LG TV plays one video at a time, and a TV app can't save recordings.
- The terms and privacy text name the new optional services (SubDL, OpenSubtitles, a second provider), so StreamMe shows them once more.

## 2.4 · 28 Dec 2026 · build 7

StreamMe **2.4** for LG starts on older LG TVs too (**webOS 4, from 2018, and newer**), fixes what the first real LG TV showed, and gives the TV a new layout: full-screen pages, a narrow menu with Settings in it, and a small player beside the channel list. It includes 2.3a, which was never released on its own.

### New
- **Live TV: the channel plays beside the list.** Stop on a channel for a second and it starts in a small player above its programmes (passing channels quickly doesn't start them: a TV needs a moment for each, and providers don't like a stream opened for every channel). OK fills the screen with the same channel; Back puts it back beside the list, still playing, on that channel.
- **The channel's programmes** beside the list: now and next, then the rest of the day and tomorrow, with a heading where the day changes. Move down through them with the remote; OK on one shows it, with *Remind me*. On channels with catch-up, *Earlier* lists what was on, to watch again. Left goes back to the same channel.
- **Full-screen pages:** a film's or series' page fills the screen, and so does Settings: its sections on the left, the one you're in on the right (moving down the sections shows each one). Back takes you back to where you were, on the same poster.
- **Settings on a gear** at the bottom of the menu on the left. The menu stays a narrow strip of icons, and the one you're on shows its name beside it; it no longer widens over the page.
- **Small text at first:** everything is about 20% smaller than before, so more fits on the screen. A size you chose yourself stays (Settings → App → Text size).

### Older LG TVs (webOS 4, 5 and 6)
- **A black screen:** those TVs run apps in an older web engine (Chromium 53 to 79), which couldn't read StreamMe's script at all. The LG app is now built for them: its script is converted for Chromium 53, stand-ins fill in what those engines lack, and the layout has fallbacks for what they don't draw, so it looks and works the same as on newer TVs, with small differences in spacing.
- If StreamMe still can't start on a TV, it says so on the screen, with what went wrong, instead of staying black.

### Fixed
- **A black box behind the channel banner** while you watch: the frosted-glass look can't be drawn over the TV's own video. The LG app now uses plain see-through panels everywhere, which a TV also draws faster.
- **The player's settings menu ran off the top of the screen:** it now fits and scrolls, and its options line up.
- **Windows opening and closing by themselves**, such as a film's page or its versions: while a window is open, nothing behind it reacts to OK, a press made before a window was on the screen (when the TV is busy) no longer lands in it, and holding OK doesn't repeat in it. The dark area around a window no longer closes it; Back or ✕ does. With the pointer on the screen, OK acts on what it points at, and one press counts once.
- **Switch version by itself** gives a film more time in the TV's player, and more again while it's still loading, before it tries another version.
- **Faster:** each TV keeps only the layout fallbacks its own web engine needs. All of them were kept before, and checking them on every change on the screen made the app several times slower, even on newer TVs. Also no blur effects, the big banner on Home doesn't change while you're moving around, and films' details are looked up in the background more slowly, and not while you're moving around. *Follow what you're on* (Home's background changing to the title you move to) is off at first, because it slows the TV down; turn it on in Settings → Features.

### Removed
- **Tonight**, the page and the Home row: what's on this evening is now in each channel's own list, and the TV Guide shows many channels side by side.

## 2.3 · 28 Dec 2026

### New
- **Advanced filters** on Movies and Series: genres (several at once, or rule one out), **released** (a quick span such as *1980s*, or *From* and *To* any year), **length**, and **with an actor or director**, next to language, quality, rating (now also 6+), service and *not watched*. They use each title's own details at your provider, not the names of its categories; films' details are looked up in the background (the films on the page you're on first) and kept on the TV.
- **Ask StreamMe understands more:** *films like Alien* (the same genres first, then the same director and actors), *with Tom Cruise*, *by Ridley Scott*, *between 1985 and 1995*, *the 80s and 90s*, *short*, *about sharks*.
- Fantasy, Mystery and History are genres of their own.

### Fixed
- **Watch trailer:** opens your provider's own trailer, that exact video, in the TV's YouTube app, instead of a YouTube search by name. Titles without a trailer from the provider get no button.
- **Down from the top bar** goes into the page, not into the menu on the left.

Switching version by itself and Themes were confirmed on an Android TV box and are no longer beta there; on LG they stay beta until they're tried on a real LG TV.

## 2.2a · 27 Dec 2026

### Fixed
- **Up goes back up again** through films and series, one row at a time, instead of jumping to the search bar. The poster you're on stays below the top bar.
- **The arrows stay on the page:** they go to the top bar or the menu only when there's nothing more on the page that way. Down from the big banner on Home goes to the rows, not into the menu.
- Moving up to the big banner on Home shows it whole, from the top of the page.

## 2.2 · 27 Dec 2026

### New
- **Switch version by itself:** when a channel or film won't start, freezes or gives an error, StreamMe tries another version of it and tells you which. Choose how quickly in Settings → Player: *Quick* (5 s), *Normal* (8 s) or *Patient* (15 s).
- **Skip intro** and **Skip recap**, with times per episode from TheIntroDB, a free shared database, and the next episode's countdown when the credits start.
- **Pause live TV** on channels with catch-up: Pause, then Play to carry on from there, or Rewind to go back about 30 seconds. Back returns to live.
- **Themes:** Dark, True black or Light, with one of 8 colours, for each profile. Settings → App.
- **Genre filter** in Filters: several genres at once, or rule one out.
- **Ask StreamMe** (✦ in the search bar): type what you'd like to watch, or pick a suggestion with the remote, then narrow it down.
- **Sleep timer:** the sound fades out over the last 45 seconds.

### Changed
- **English only.** The Swedish language pack is gone. Dates and times still follow the TV's region.

## 2.1a · 26 Dec 2026

### Fixed
- **Search finds channels however the name is written:** *tv4* finds both *TV4* and *TV 4*. Spaces, dashes and dots don't count.
- **Watch trailer** no longer opens the wrong video: the TV's YouTube app searches for the title, the year and "trailer".
- **No more "You're offline" while the TV is online.** StreamMe first checks that your provider really can't be reached.
- **The guide for every version of a channel:** a version without its own guide asks the other versions in turn until one has listings, in the channel list, the TV guide and the player. StreamMe remembers which version worked.
- **The version list shows which versions really have a guide**, and StreamMe tells you once when channels have no guide at all: you can add a guide of your own (XMLTV). StreamMe doesn't provide one.

### Changed
- **Terms of use:** the first time, StreamMe says what it is: a player only, with no channels, films or series of its own and no link to any provider. You press *I understand* once. *Terms of use*, *Privacy* and *Open-source licences* are in Settings → App → About.

## 2.1 · 25 Dec 2026

### Fixed
- **The guide keeps itself up to date**, also when you come back to StreamMe (or turn the TV on again with Quick Start+).
- **The library refreshes by itself** every 1, 3, 6 or 12 hours, or never (Settings → Downloads and data). Never while you're watching.
- **Channels with several versions** take the guide from whichever version has one.
- **Provider divider "channels"** (`##### SPORTS #####`) are headings, and skipped when you change channel.

### New (Beta)
- **Changing channel shows what's on now and next**, and **OK opens the channel list** right in the player.
- **Your own guide (XMLTV)** as a backup, off unless you turn it on. The TV's service downloads and reads it once a day.
- **Sync through your own WebDAV**, off unless you turn it on: your lists follow you between the TV and StreamMe on your phone or TV box, encrypted with your passphrase.
- **Kids profiles** show only the categories you choose; their settings need your PIN.
- **Reminders that switch channel**, after a 10-second countdown.
- **Watch trailer** in the TV's YouTube app.
- **The screen dims on the menus** after a few quiet minutes, to protect OLED screens.
- **Report a problem** with a QR code for your phone.

## 2.0 · 24 Dec 2026 · first LG release

The first StreamMe for LG webOS TVs, with everything in StreamMe 2.0:

- Home with a banner, Continue watching, My List, Tonight and rows you choose; films and series with merged versions; search that also finds what's on in the guide.
- Live TV with now and next, the TV guide, Tonight, favourites, your own channel lists, channel numbers, start over and replay.
- Profiles, a PIN for adult categories, a tour and first-time tips, English and Swedish, and a switch for every feature in Settings → Features.

Made for LG:

- The LG remote: hold OK (or the red button) for the menu on a poster or channel; Back steps back and leaves the app on Home; CH+/CH− and up/down change channel while watching; Play, Pause, Stop, rewind and fast forward; green opens the guide, yellow search, blue My List.
- The Magic Remote's pointer, with a long press on the wheel for the menu.
- Playback with the TV's own video player (MPEG-TS, HLS, MKV, AVI, MP4 and more). Sound, subtitles, picture mode, sleep timer, speed and stream info are in one menu: hold OK while watching.
- Sharp text at the TV's full resolution, starting at the Large text size.
- Developer Mode kept on: once a day StreamMe renews LG's Developer Mode session (Settings → App → LG Developer Mode), with a way to paste the session key if the TV doesn't let StreamMe read it.
- Update notices from this repository's releases, with what's new and how to install the update from a PC.
- Left out on LG, because a webOS app can't use them: Cast, picture-in-picture, downloads, backups to a file, opening an M3U file, setting up the TV from a phone, and the frame-rate and Dolby passthrough settings (the TV's own settings handle those).

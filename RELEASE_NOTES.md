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

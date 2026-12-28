StreamMe **2.3a** for LG starts on older LG TVs too: **webOS 4 (2018) and newer**. Up to 2.3 it needed webOS 22, and on older TVs it stayed on a black screen.

### Fixed
- **A black screen on webOS 4, 5 and 6:** those TVs run apps in an older web engine (Chromium 53 to 79), which couldn't read StreamMe's script at all. The LG app is now built for them: its script is converted for Chromium 53, stand-ins fill in what those engines lack, and the layout has fallbacks for what they don't draw, so it looks and works the same as on newer TVs, with small differences in spacing.
- If StreamMe still can't start on a TV, it now says so on the screen, with what went wrong, instead of staying black.

On newer TVs (webOS 22 and later) nothing changes.

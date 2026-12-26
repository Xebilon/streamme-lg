StreamMe **2.1a** for LG fixes the bugs found while testing 2.1, takes each channel's guide from whichever version really has one, and adds terms of use. StreamMe is now open source under the GNU GPL version 3.

### Fixed
- **Search finds channels however the name is written:** *tv4* finds both *TV4* and *TV 4*. Spaces, dashes and dots don't count.
- **Watch trailer** no longer opens the wrong video: the TV's YouTube app searches for the title, the year and "trailer".
- **No more "You're offline" while the TV is online.** StreamMe first checks that your provider really can't be reached.
- **The guide for every version of a channel:** a version without its own guide asks the other versions in turn until one has listings, in the channel list, the TV guide and the player. StreamMe remembers which version worked.
- **The version list shows which versions really have a guide**, and StreamMe tells you once when channels have no guide at all: you can add a guide of your own (XMLTV). StreamMe doesn't provide one.

### Changed
- **Terms of use:** the first time, StreamMe says what it is: a player only, with no channels, films or series of its own and no link to any provider. You press *I understand* once. *Terms of use*, *Privacy* and *Open-source licences* are in Settings → App → About.

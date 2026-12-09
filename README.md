# Multi-Source Audio Player
An audio player (in the form of an html page) w/ scrambling, playlists, etc. Maybe support for Spotify links?
## setup
If you're new to GitHub, normally there's a "release" on the right, but not for some repositories like this. Instead, click the green <code style="background-color:green"><> Code</code> button and select `Download as ZIP`. Unzip and open `index.html` (which should open your default browser) to use the music player!

Also, add actual songs to `playlist.js` through some sort of text editor/IDE. They have to be downloaded on your computer (and in the same directory) since I took out Spotify support to avoid reading the terms of service and because I don't want to mess with Spotify API.
## the sample songs
Sample songs are personal compositions by me (on garageband), involving my own/public domain melodies to avoid copyright issues

some of these songs are also kind of similar to one another, because they're different versions. Enjoy!
## controls
`Space Bar` - Pauses/Plays song

`Q` and `E` - Previous and next song, respectively

`number keys` - Toggle playlist (with given index)
  - NOTE: I implemented "boolean playlists" in which you can have multiple of them mixed together at once

`H` - Toggle hide everything (Good for covering up your screen & enjoying the music)

`S` - Re-scramble the playlist (DOES NOT RE-ORDER THEM BACK)
  - NOTE: The playlist is scrambled by default, I know it shouldn't be like this but I'm almost never going to want them unscrambled so I can't be bothered

`L` - Puts your current song on loop

`Show Queue` - Displays the queue
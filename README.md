<h1 align="center">Jellyfin Retro Players</h1>

<p align="center"><b>Turn Jellyfin's music player into a real hi-fi.</b><br>
Ten retro devices that move with your music, with lyrics, a 3D album sleeve and a 10-band equalizer.</p>

<p align="center"><img src="screenshots/tubes.jpg" width="820" alt="Tube amplifier skin"></p>

<p align="center">
<b>Lightweight:</b> one 0.5 MB script · no external requests · no setup
</p>
<p align="center"><sub>Built with AI assistance. See <a href="#ai-disclosure">AI disclosure</a>.</sub></p>

---

## The players

| | |
|:-:|:-:|
| <img src="screenshots/car-stereo.jpg" width="400"><br>**Car stereo** | <img src="screenshots/cassette.jpg" width="400"><br>**Cassette deck** |
| <img src="screenshots/black-deck.jpg" width="400"><br>**Black deck** | <img src="screenshots/reel-to-reel.jpg" width="400"><br>**Reel-to-reel** |
| <img src="screenshots/turntable.jpg" width="400"><br>**Turntable** | <img src="screenshots/compact-disc.jpg" width="400"><br>**Compact disc** |
| <img src="screenshots/amplifier.jpg" width="400"><br>**Amplifier** | <img src="screenshots/tubes.jpg" width="400"><br>**Tube amplifier** |
| <img src="screenshots/rack.jpg" width="400"><br>**Studio rack** | <img src="screenshots/pocket-player.jpg" width="400"><br>**Pocket player** |

Most players come in several finishes (silver, black, gold, copper…) and every one can be recoloured.

## Features

- 🎚️ **Moves with the music** — VU meters, spectrum analyzers, spinning reels, glowing tubes.
- 🎛️ **10-band equalizer** with bass, treble, balance, night mode and presets (Rock, Pop, Jazz, Classical, Vocal…). It changes what you hear, not just the picture.
- 🎤 **Lyrics** — when Jellyfin has lyrics for a song, they scroll in time with it. Click a line to jump there.
- 💿 **3D album sleeve** — the cover sits on a stand; turn it to see the back.
- ▶️ **Opens by itself** — start a song and the player appears.
- 🌍 **7 languages** — English, Catalan, Spanish, French, German, Italian, Portuguese.
- 🪶 **Tiny and private** — a single 0.5 MB file. Nothing is downloaded from anywhere else and nothing is sent anywhere.

## Install

Requires Jellyfin 12.1 or newer.

1. In Jellyfin, go to **Dashboard → Plugins → Repositories** and press **+**.
2. Name: `Retro Players`. URL:
   ```
   https://raw.githubusercontent.com/rudydakar/jellyfin-retro-players/main/manifest.json
   ```
3. Open **Catalog → Retro Players → Install** and restart Jellyfin.
4. Open Jellyfin in your browser and press **Ctrl+F5** once. Play some music.

> If your Jellyfin web files are read-only (some Docker images), the plugin can't add itself to the page. Use the manual install below.

### Manual install

Load `Jellyfin.Plugin.RetroPlayers/Web/retro-players.js` with any script-injection plugin, or add it to Jellyfin's `index.html`:

```html
<script src="retro-players.js" defer></script>
```

## Build

GitHub builds the plugin automatically (see **Actions**). To build it yourself you need the .NET 10 SDK:

```
dotnet build Jellyfin.Plugin.RetroPlayers -c Release
```
## AI disclosure

This plugin was made with AI assistance. I designed and art-directed the players and tested everything myself; most of the code was written with Claude (Anthropic). There is no AI at runtime: no external requests, everything runs locally in your browser.

## License

GPL-3.0. All devices are original drawings, with no real brand names or logos.

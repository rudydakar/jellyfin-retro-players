# Jellyfin Retro Players

Retro hi-fi skins for Jellyfin's music player: car radio, cassette deck, reel-to-reel, turntable, CD, amplifier, tube amp, studio rack and more, each with its own buttons, knobs and a built-in 10-band equalizer.

> Status: early preview. The skins work; the plugin package is being tested.

## What it does
- Replaces the look of the **Now Playing** page in the Jellyfin web client with a retro device.
- Every skin animates with the music (VU meters, spectrum, reels, tubes).
- 10-band equalizer, bass, treble, balance and a night mode, applied to what you hear.
- Album art as a 3D sleeve you can turn, with the queue on the back.
- Interface in English, Catalan, Spanish, French, German, Italian and Portuguese.
- No external requests: everything runs in your browser.

## Install (plugin repository)
1. In Jellyfin: **Dashboard → Plugins → Repositories → +**
2. Name: `Retro Players` · URL:
   `https://raw.githubusercontent.com/rudydakar/jellyfin-retro-players/main/manifest.json`
3. **Catalog → Retro Players → Install**, then restart Jellyfin.
4. Open the web client, play some music and open the Now Playing page. Press **Ctrl+F5** the first time.

If your Jellyfin web files are read-only (some Docker images), the plugin can't add its script by itself; see *Manual install*.

## Manual install
Load `Jellyfin.Plugin.RetroPlayers/Web/retro-players.js` in the web client with any script-injection plugin, or add it to `index.html`:
```html
<script src="retro-players.js" defer></script>
```

## Build
Requires the .NET SDK (8.0 for Jellyfin 10.9/10.10).
```
dotnet build Jellyfin.Plugin.RetroPlayers -c Release
```
Copy the resulting `Jellyfin.Plugin.RetroPlayers.dll` into a folder inside Jellyfin's `plugins` directory and restart.

## License
GPL-3.0. Skins are original drawings; no brand names or logos.

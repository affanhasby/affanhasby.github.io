# A Journey in Pixels — Affan Hasby

Open `index.html` directly in a browser, or serve this directory with any static
web server. Keep the supporting files and `vendor` directory together.

The 3D scene loads from `quest-world.bundle.js`, a classic browser script that
includes Three.js. This avoids the ES module restrictions on `file://` pages.
The 3D scene does not download models or textures. Google Fonts and Crisp Chat
still use the internet; system fonts are available when Google Fonts is offline.
The 3D scene is the only renderer. Browsers without WebGL2, and sessions that
lose the GPU context, get an explanatory notice instead of the game.

## Editing the 3D scene

Edit `quest-world-3d.js`, then run `./scripts/build-world.ps1` in PowerShell.
This uses pinned esbuild 0.25.10 through npm. Include the regenerated
`quest-world.bundle.js` when distributing or publishing the site. Do not edit
the generated bundle by hand.

Other gameplay, city simulation, translation and style files load directly and
do not need rebuilding.

## Editing the music

Music is generated, not recorded. `scripts/build-ambient.py` renders two moods
from one eight-bar score: `career-district-theme-day.flac` (96 BPM, full bossa
groove) and `career-district-theme-night.flac` (78 BPM, no percussion, longer
mallet decay). Run `python scripts/build-ambient.py` after editing the score;
NumPy and either macOS `afconvert` or `ffmpeg` (for the lossless FLAC encode) are required. It is an original city-lounge piece with no sampled or
transcribed soundtrack material, and the script asserts that every melody note,
chord voicing and bass tone belongs to the bar's harmony, that neither render is
silent, and that neither clips.

`quest-audio.js` picks the track from the visitor's local clock — day and dusk
get the day render, night and dawn the night one — and crossfades when the phase
turns. Interaction sounds are synthesised from the same mallet voice, in the
same key, so they sit inside the music rather than on top of it.

## Checks

Run `node --experimental-vm-modules tests/world-smoke.cjs` for gameplay and scene
checks, and `node tests/file-entry.cjs` for the direct-file script entry point.
These checks do not test GPU rendering in a browser.

The six-mission journey ends at the construction site with an opportunity and
CV popup. `assets/Affan-Hasby-CV.pdf` is the original supplied CV; its PNG is a
local preview. Keep the `assets` folder alongside the HTML. Local visitor time
controls dawn/day/dusk/night lighting without requesting location permission.
Music begins after interaction and pauses when the page is hidden.

Company logos are raised geometry embedded in the bundle. Asset sources and
attribution are recorded in `assets/logos/SOURCES.md`. The Telkom University
relief adapts Hilfans' Wikimedia image under CC BY-SA 4.0; that adaptation keeps
the same license. Logo artwork remains subject to its owners' trademark rights.

Three.js license: `vendor/THREE-LICENSE.txt`.

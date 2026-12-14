# Second Look — Human vs Robot

## Publish

1. Extract the ZIP. Open index.html for a local preview in Chrome.
2. In a GitHub repository, upload all extracted files and both folders together. Keep index.html at the repository root. Commit to main.
3. In Settings → Pages, choose Deploy from a branch, then main and / (root). Save.
4. Open the site link shown in Pages once deployment completes.

If replacing the older Second Look project, disable the old scheduled publishing workflow first or use a fresh repository. This edition uses no build process, paid generation, or API keys.

## Daily game

Four points per day. The app uses the browser clock and resets at midnight UTC. It cycles through ten sets, with the AI side determined separately for each date and round. This is a finite library. It does not fetch fresh material. Results live in local storage on this device. Like other client-side games, it exposes answers to anyone who inspects the code.


## Media edition

Replace all files and folders together, including rounds.js. Existing scores and progress persist until the next UTC reset.

The Credits panel and rounds.js include sources, artists and license terms for all 40 excerpts. Credits reflect published source descriptions. AI music can include human lyrics, editing or production. Some videos display branding.

Video clips are muted, reframed and encoded as five-second H.264 excerpts. Music clips are stereo ten-second WAV excerpts with loudness normalization and fades. Each clip retains its source license, including ShareAlike where applicable. Keep all credits and licenses with the game. Mixkit clips are included under https://mixkit.co/license/modal/videoFree/ for this project. Do not redistribute as standalone stock.

Files 0–9 are human examples and 10–19 are their AI counterparts. When changing a pair, replace the files and the corresponding entry in rounds.js including the two 63-value waveform arrays for music. photos.js and content.js contain the image and literature pairs. The ids array in game.js controls daily ordering.

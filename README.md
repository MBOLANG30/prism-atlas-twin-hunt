# Prism Atlas — Twin Worlds Hunt

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/MBOLANG30/prism-atlas-twin-hunt/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/MBOLANG30/prism-atlas-twin-hunt/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game of six hand-painted procedural worlds, entered in
the [make.fun](https://make.fun/) best spot-the-difference game bounty.

Every world is drawn twice — the **ORIGINAL** and its altered **TWIN** —
side by side, animated in lock-step: aurora ribbons drift, jellyfish pulse,
a scientist waves from her reef laboratory, shadow puppets sway before the
screen, and a clockwork peacock fans its tail. Somewhere in each pair,
8–10 differences hide by design. Click one on either picture and a ticked
ring marks it on both, while the big **LEFT** counter and progress pips
always show how many remain.

## The six worlds

1. **Alpine Observatory** — aurora, a comet, an owl and a snowman (9 differences)
2. **Coral Reef Laboratory** — a glass lab, turtle, clownfish and treasure (9)
3. **Desert Oasis Caravan** — a resting camel, tea on a carpet, a goat kid (8)
4. **Orbital Greenhouse** — a garden dome, ringed planet and astronaut gardener (10)
5. **Wayang Carnival Theatre** — shadow puppets, gamelan gongs and garlands (9)
6. **Clockwork Aviary** — brass gears, a parrot, a caged songbird and the peacock finale (9)

54 differences in all, with rising difficulty and stars to chase per world.

## How to play

- **Mouse:** click a difference on either picture. Wrong clicks cost 25 points.
- **Keyboard:** arrow keys move the golden crosshair, Enter marks,
  Tab switches between panels.
- **H** — hint (3 per world, a pulsing ring on both pictures, −40 points)
- **L** — magnifier lens that zooms either picture 2.3×
- **P** — pause · **M** — mute · **?** — help
- Streaks pay bonus points, beating par time earns a time bonus, and
  solving a world unlocks the next in the atlas gallery bar.
- All sound is synthesized with WebAudio — finds climb a pentatonic scale
  as your streak grows. No audio files, no network, fully offline.

## Run it

The game is static files under `game/` with no build step. Serve that
folder with any static HTTP server and open `index.html` in desktop Chrome:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

`main.ts` is the competition hand-in program: it copies `game/` and
`screenshots/` to the output directory (`MAKEFUN_OUTPUT_DIR`, default
`/output`) and writes `dossier.json` with the kit's `buildDossier`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Structure

- `game/index.html` + `game/style.css` — HUD, panels, atlas gallery
- `game/src/main.js` — hunt state, markers, input, lens, progression
- `game/src/scenes.js` — the atlas index and every planted difference
- `game/src/worlds-sky.js` — Observatory, Orbital Greenhouse, Clockwork Aviary
- `game/src/worlds-earth.js` — Reef Laboratory, Oasis Caravan, Wayang Theatre
- `game/src/paint-kit.js` — shared seeded brushes (identical scatter on both panels)
- `game/src/audio.js` — synthesized WebAudio sound
- `vendor/makefun-game.ts` — the competition kit's dossier library, unchanged

## License

MIT — see [LICENSE](LICENSE).

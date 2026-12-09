<p align="center">
  <a href="https://www.livive.net/">
    <img src="docs/assets/livive-banner.png" alt="Livive — interactive portfolio of games, AI/ML, vision, language, and dev tools" width="100%">
  </a>
</p>

# rj-livive-net

**Rooftop Rush** — a zero-dependency, single-file HTML5 Canvas endless runner.
Switch lanes across procedural rooftops, jump gaps and vents, duck under bars,
and spend coins on seven stackable power-ups.

[![CI](https://github.com/jpeckenpaugh/rj-livive-net/actions/workflows/ci.yml/badge.svg)](https://github.com/jpeckenpaugh/rj-livive-net/actions/workflows/ci.yml)
[![Live](https://img.shields.io/badge/live-rj.livive.net-5cc8ff.svg)](https://rj.livive.net/)

**▶ [Play in the browser](https://rj.livive.net/)** — no install, no build step;
the whole game is one `index.html`.

<p align="center">
  <a href="https://rj.livive.net/">
    <img src="docs/assets/screenshot.png" alt="Rooftop Rush title screen: three tiled rooftops against a parallax city skyline, with Play and Secret Mode buttons" width="100%">
  </a>
</p>
<p align="center"><sub>Title screen · <a href="https://rj.livive.net/">Play live</a> · <a href="https://www.livive.net/p/rj-livive-net/">Livive project page</a></sub></p>

## What it is

- **One file, zero dependencies.** Markup, CSS, and the Canvas 2D engine all live
  in `index.html` — no framework, bundler, or CDN at runtime.
- **Three-lane rooftop gauntlet.** Procedural roofs rise and fall, speed ramps
  from 270 to 470, and obstacles arrive as vents, gaps, and overhead bars.
- **Seven power-ups and an in-game shop.** Extra Life, Jet Pack, Shield, Coin
  Magnet, Double Points, Super Jump, and Slow Motion, buyable mid-run with coins.
- **Persistent wallet.** Coins and tutorial state survive reloads via
  `localStorage`; Extra Life also doubles as a run-over continue.
- **Plays everywhere.** Keyboard and touch-swipe controls, a DPR-aware responsive
  canvas, and static hosting with an optional nginx/Docker image.

## Quick start

```sh
# Serve the static site locally
python3 -m http.server 8080     # → http://localhost:8080

# Run the smoke tests
python3 -m unittest discover -s tests -v
```

Or serve it in a container:

```sh
docker compose -f docker/compose.yaml up --build
```

**Controls:** ← → switch roofs · ↑ / Space jump · ↓ crouch · P shop.

## Documentation

| Doc | Contents |
| --- | --- |
| [index.html](index.html) | the entire game: Canvas rendering, physics, spawning, shop, persistence |
| [config/default.toml](config/default.toml) | site name, domain, default port, and entry point |
| [docker/](docker/) | nginx `Dockerfile` and Compose service on port 8080 |
| [tests/test_site.py](tests/test_site.py) | smoke tests for markup, CNAME, and deploy files |
| [.github/workflows/ci.yml](.github/workflows/ci.yml) | CI: Python 3.12 plus unittest on pushes and pull requests |

## Project layout

```
index.html          self-contained game (HTML, CSS, Canvas 2D)
CNAME               GitHub Pages custom domain: rj.livive.net
config/             site metadata (default.toml)
docker/             nginx Dockerfile and Compose service
docs/assets/        Livive banner and title-screen screenshot
tests/              unittest smoke tests
.github/workflows/  CI pipeline
```

## License

No license file is included in this repository; all rights reserved.

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/rj-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/rj-livive-net)

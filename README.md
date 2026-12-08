[![Livive](docs/assets/livive-banner.png)](https://www.livive.net/)

# Rooftop Rush (`rj.livive.net`)

A browser-based endless rooftop runner game built as a self-contained HTML5 Canvas application.

Play live at **[rj.livive.net](https://rj.livive.net/)**.

## Quick Start

Serve the static site locally or via Docker:

```bash
python3 -m http.server 8080
```

Or with Docker Compose:

```bash
docker compose -f docker/compose.yaml up --build
```

## Project Structure

- `index.html` — Self-contained game (HTML, CSS, Canvas 2D engine)
- `CNAME` — Custom domain configuration (`rj.livive.net`)
- `config/default.toml` — Site metadata and default port
- `docker/` — `Dockerfile` and `compose.yaml` for containerized serving
- `tests/` — Smoke tests (`python3 -m unittest discover -s tests -v`)

-----

[![Mapped by AI-Atlas](https://getaiatlas.com/api/badge/jpeckenpaugh/rj-livive-net)](https://getaiatlas.com/projects/jpeckenpaugh/rj-livive-net)

# 2cStuTeam portfolio

One-page bilingual (VI/EN) portfolio site. Plain HTML, CSS and JS, no build step.

- `index.html` is the whole site (styles and script are inline).
- `portfolio-assets/` holds the screenshots and app icons.
- Edit the team name in the script at the bottom of `index.html` (`TEAM_NAME`).

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000

## Publish on GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. Repository Settings, Pages, Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/`.

All asset paths are relative, so it works under a sub-path.

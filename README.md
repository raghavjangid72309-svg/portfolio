# Raghav Jangid — portfolio

A static portfolio site: plain HTML, CSS and JavaScript with no build step.

- **Hero:** WebGL ink you can stir with the mouse; click to drop more ink.
- **Intro:** a statement that lights up word by word as you scroll.
- **Selected work:** a pinned, scroll-driven section where each project appears through an ink wash.
- **Playground, skills strip, About** (a "developing tray" picture) and a **contact** footer.
- Paper (light) and champagne (dark) themes, and a Motion on/off switch.

## Run it locally

```bash
python3 -m http.server 8137
```

Then open http://localhost:8137.

## Editing

- **Projects, roles, skills, portrait:** the `CONTENT` object at the top of [`main.js`](main.js).
- **Text on the page** (intro statement, about, contact rows): [`index.html`](index.html).
- **Colors and type:** the tokens at the top of [`styles.css`](styles.css).
- **Your photo:** save it as `assets/portrait.jpg` and set `portrait: 'assets/portrait.jpg'` in `main.js`.
- **LinkedIn:** uncomment the LinkedIn row in the footer of `index.html` and paste your URL.

## Deploying

[`render.yaml`](render.yaml) deploys the repo as a free Render static site. Every push to `main` redeploys it.

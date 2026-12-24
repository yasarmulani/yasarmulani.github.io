# yasarmulani.github.io

Research portfolio of **Yasar Mulani — LLM & Quantum Computing Researcher**.
Built with React + Vite + React Router; deployed to GitHub Pages by GitHub Actions.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
```

## Deploy (one-time setup)
1. Create a public repo named exactly **`yasarmulani.github.io`** on GitHub.
2. Push this folder to its `main` branch:
   ```bash
   git init && git add . && git commit -m "Portfolio site"
   git branch -M main
   git remote add origin https://github.com/yasarmulani/yasarmulani.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` rebuilds and publishes to https://yasarmulani.github.io (about 1 minute).

## Where to edit content
Links inside any text use `[label](url)`: `[LRQR](/projects/lrqr)` for a page on the site,
`[video](https://…)` for an outside link.

All text lives in `src/data/` — you never need to touch the page code.

| File | Controls |
|---|---|
| `src/data/profile.js` | Name block (title, affiliation, email, links), photo and which side it sits on (`photoSide`), bio, application note, news, education, experience, honors |
| `src/data/projects.js` | Projects. `status: 'completed'` → **Projects**, `status: 'ongoing'` → **Ongoing Projects** |
| `src/data/publications.js` | Publications, abstracts, BibTeX |

### Adding images (placeholders show until you do)
| Image | Put it at |
|---|---|
| Profile photo | `public/images/profile.jpg` (portrait, 4:5) |
| Project diagram | `public/images/projects/<slug>.png` — e.g. `amrpa.png`, `lrqr.png` |
| Publication figure | `public/images/publications/<slug>.png` |
| CV | `public/cv.pdf` |

Diagrams on a white background look best. List thumbnails are cropped to 16:10; project pages show the full image.

Until an image exists, an empty frame keeps its place.

### Paper / Code buttons
Every project page shows the same two buttons under the image. Fill `links.paper` and
`links.code` in `projects.js`; an empty string `''` shows the button greyed out.

### Colour
Links and buttons use one accent colour: change `--accent` at the top of `src/styles.css`.
The small paper links (abstract, arXiv, pdf, code, talk) have their own soft colours further down in the same file.

### Adding a project
Copy an existing entry in `projects.js`, give it a new unique `slug`, and its page appears
automatically at `/projects/<slug>`.

# Harish Kumar M — Portfolio

A responsive, static portfolio built with HTML, CSS and JavaScript. The site has no server or paid dependencies.

## Preview locally

From this directory, run `python -m http.server 8000` and open `http://localhost:8000`.

## Publish

The `dist` folder contains the complete deployable site. Upload that folder in Cloudflare Pages using Direct Upload, or publish its contents from a public GitHub repository using GitHub Pages.

Cloudflare Pages guide: https://developers.cloudflare.com/pages/get-started/direct-upload/

GitHub Pages guide: https://docs.github.com/en/pages/quickstart

## Edit and rebuild

Edit `index.html` for the introduction and contact details. Edit `modules/content.mjs` for projects, gallery captions and distinctions. Edit `modules/render.mjs` for experience, skills and highlights. Styles are separated into `styles/base.css`, `hero.css`, `sections.css` and `motion.css`. Gallery images live in `assets`.

The site uses JavaScript modules. Preview it through the local HTTP server described above.

Run `python build.py` to refresh `dist` and the deployment ZIP. The optional asset preparation script needs Pillow and expects the original images in the parent directory. The optional résumé generator needs ReportLab.

The public résumé preserves the supplied PDF and removes its phone text and telephone link. To regenerate it from the original in Downloads, run `python redact_resume.py` with pypdf installed. Avoid running the older `create_resume.py` script, which generates a different layout.

The private funding email and student leaderboard screenshot are omitted from the public gallery. Grant figures are rounded to approximately $3.5k because the source materials differ.

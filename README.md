# Hygiene Well

Hygiene Well is an interactive guide to everyday adult hygiene. It has separate Women and Men views, a body-area explorer, searchable guides, and daily checklists. References for the guidance are linked in the site.

## Run locally

Clone or download the repository, open a terminal in the project folder, and start a local web server.

```powershell
py -m http.server 8000
```

On macOS or Linux, use `python3 -m http.server 8000`.

Open [http://localhost:8000](http://localhost:8000) in your browser. The site uses HTML, CSS, and JavaScript modules and requires a web server to load. There are no packages to install or build commands to run.

## Project files

- `index.html` contains the page and layout.
- `styles.css` controls the dark theme and responsive design.
- `app.js` handles interaction, search, and routine progress.
- `content.js` contains the guides, checklists, and source references.
- `assets/` contains the body avatars and site graphics.

Checklist progress is stored in the current browser for the day. The guide is educational. For personal health concerns, speak with a qualified health professional.

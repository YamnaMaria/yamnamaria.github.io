# Yamna Maria — Portfolio

A static portfolio website built with HTML, Tailwind CSS v4, and vanilla JavaScript. It is suitable for GitHub Pages.

## Project structure

```text
portfolio/
├── index.html
├── project.html
├── package.json
├── package-lock.json        # created after npm install
├── src/
│   └── input.css
└── assets/
    ├── css/
    │   └── output.css       # generated; commit this for GitHub Pages
    └── js/
        ├── main.js
        ├── projects.js
        └── project-page.js
```

## Run locally

1. Install Node.js (LTS) if it is not already installed.
2. In this folder run:

   ```bash
   npm install
   npm run build
   ```

3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. While editing CSS or HTML, run `npm run watch` in a terminal to rebuild the stylesheet automatically.

## Project detail pages

Every project card links to the same reusable `project.html` page with a project ID, for example:

- `project.html?id=flow-diary`
- `project.html?id=all-devices-finder`
- `project.html?id=qr-code-kit`

Edit the project information in `assets/js/projects.js`. The detail page reads the ID from the URL and displays the matching data.

## Deploy to GitHub Pages

Commit both the source and generated stylesheet. GitHub Pages serves the static files; it does not run the Tailwind build command for this simple setup.

```bash
git add .
git commit -m "feat: add portfolio project detail pages"
git push origin main
```

Then enable GitHub Pages from **Repository Settings → Pages**, selecting the `main` branch and `/ (root)` if it is not already configured.

## Before publishing

- Verify all portfolio statements and dates.
- Add real screenshots in the project detail page if you have them; this starter uses abstract icon visuals rather than fabricated app screenshots.
- Add individual repository/store links only when you have verified URLs for them.
- Update contact links if needed.

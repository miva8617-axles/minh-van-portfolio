# MINH VAN® — Portfolio 1.0

A bilingual Vietnamese/English personal portfolio built with plain HTML, CSS and JavaScript. The visual identity is Dark Executive: deep black, crimson red and metallic silver, with a sporty geometric ribbon motif and GSAP motion.

## Files

- `index.html` — page structure and editable content
- `styles.css` — layout, responsive design, colors, typography and ribbon artwork
- `script.js` — language switch, mobile navigation, scroll progress and GSAP animations
- `assets/` — reserved for your own portrait, project photos, CV PDF and future assets

## Preview locally

1. Extract the ZIP.
2. Open the folder in VS Code.
3. Run `index.html` with the Live Server extension, or open it directly in a browser.

GSAP and Google Fonts load from CDNs, so internet access is needed for those enhancements. The site still has its core layout and CSS ribbon artwork without GSAP.

## Publish with GitHub Pages (free)

1. Sign in to GitHub and create a **Public** repository named `minh-van-portfolio` (or any name you prefer).
2. Upload `index.html`, `styles.css`, `script.js`, `README.md` and the `assets` folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`, then Save.
6. Wait for the deployment. Your site URL will be `https://YOUR-USERNAME.github.io/minh-van-portfolio/`.

For a user-site URL `https://YOUR-USERNAME.github.io/`, name the repository exactly `YOUR-USERNAME.github.io`.

## Edit content

- Most visible text is in `index.html`.
- Vietnamese and English strings are in the `translations` object at the top of `script.js`.
- Colors are CSS variables at the top of `styles.css` (`--red`, `--bg`, etc.).
- Replace the CSS-built project artwork with real photos by adding image files to `assets/` and updating each `.project-visual` in `index.html`.
- Add your portrait and downloadable CV in `assets/` when ready.

## Important content notes

- The project cards are visual case-study placeholders, not verified performance claims.
- The timeline is based on the career details currently available. Verify dates, company names and role titles before publishing publicly.
- Social links and email are editable in `index.html`.

## Suggested next improvements

1. Add a professional portrait and 3–5 approved project screenshots.
2. Add a downloadable PDF CV and a detailed case-study page for each project.
3. Add a LinkedIn URL once the preferred public profile URL is confirmed.
4. Add privacy-friendly analytics only if needed.

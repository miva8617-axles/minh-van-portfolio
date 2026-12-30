# MINH VAN® — Portfolio 2.0

Bilingual personal portfolio for Văn Công Minh, built with HTML, CSS and vanilla JavaScript, with GSAP enhancements. Designed for GitHub Pages and aligned with the white / crimson / black / silver Sporty Executive identity.

## Stack

- HTML5 + CSS3 + vanilla JavaScript
- GSAP 3 + ScrollTrigger via CDN
- Responsive layouts and reduced-motion support
- GitHub Pages static hosting (no build step)

## Files

- `index.html` — page structure and portfolio sections
- `styles.css` — design tokens, responsive layout, ribbon and interaction styles
- `script.js` — Vietnamese/English content, navigation, GSAP motion and project case-study modal
- `editor.js` — optional local visual content editor
- `assets/` — add approved portrait, project imagery and downloadable CV here

## Preview

Open `index.html` directly or use VS Code Live Server. GSAP and Google Fonts require an internet connection; the page retains its core layout and CSS artwork if the CDN is unavailable.

## Visual editor

Open the deployed site with `?edit=1`, for example:

`https://miva8617-axles.github.io/minh-van-portfolio/?edit=1`

1. Select **EDIT** in the header.
2. Choose **Bật sửa chữ**.
3. Click text elements that have a language key and edit them inline.
4. Choose **Lưu thay đổi** to save overrides in this browser's local storage.
5. Choose **Tải JSON** to export the edited content.

Important: the editor is a browser-local helper, not a CMS. It does not write to GitHub or publish changes. To make edits public, use the exported JSON as a reference and update the source translations in `script.js`, then commit and push.

## Bilingual content

Vietnamese and English copy is maintained in the `translations` object in `script.js`. Text elements use `data-i18n` keys. Update both language entries when editing shared content.

## Projects and case studies

Project cards open a case-study dialog. Descriptions are qualitative and based on the current portfolio content. Add only approved, verifiable performance metrics and screenshots; do not publish confidential client information.

## GitHub Pages

1. Open repository **Settings → Pages**.
2. Choose **Deploy from a branch**.
3. Select `main` and `/(root)`.
4. Save and wait for the Pages deployment workflow.

The current development branch is `portfolio-v2-executive`. Merge its pull request into `main` to publish Portfolio 2.0.

## Accessibility and performance

- Responsive breakpoints for desktop, tablet and mobile.
- Keyboard-accessible project dialogs.
- `prefers-reduced-motion` handling.
- No framework or build dependency.
- GSAP and fonts are loaded from third-party CDNs.

## Content verification checklist

Before public release, verify role titles, employer names, dates, social URLs and email address. Replace illustrative project artwork with approved images when available. Add a PDF CV and portrait under `assets/` only after selecting the final files.

# YESPORT – Landing page

Landing page for YESPORT (textile products, knitwear specialists). Bilingual (English / Spanish), responsive.

## Sections

- **Home** – Hero and call-to-action
- **About Us** – Company description
- **Products** – Blouses, cuffs, collars (images from `images/blusas/`, `images/puños/`, `images/cuellos/`)
- **Contact** – Contact form (mailto) and location

## Run locally

1. Open the project folder.
2. Serve the files with a local server (required for correct paths and optional for CORS). Examples:
   - **Node:** `npx serve .` or `npx http-server .`
   - **Python 3:** `python -m http.server 8000` then open `http://localhost:8000`
   - Or open `index.html` directly in the browser (some features may vary).

## Deploy

Upload the project to any static host (GitHub Pages, Netlify, Vercel, etc.). No build step required.

## Customize

- **Hero background:** The home section uses a professional knitwear image from Unsplash. To use your own image, save it as `images/hero-bg.jpg` and in `css/styles.css` replace the `url('https://images.unsplash.com/...')` in the `.hero` rule with `url('images/hero-bg.jpg')`.
- **Contact form (Formspree):** So that "Send" submits without opening the user's mail app, the form uses [Formspree](https://formspree.io). 1) Sign up at formspree.io. 2) Create a new form and set the notification email to your address (e.g. edisonjavi@gmail.com). 3) Copy the form ID (the part after `/f/` in the form URL). 4) In `js/main.js`, set `FORMSPREE_FORM_ID` to that ID (replace `YOUR_FORMSPREE_FORM_ID`). After deploying to Vercel, submissions will be sent to your email by Formspree.
- **Contact email:** Edit `CONTACT_EMAIL` in `js/main.js` (used for fallback or display).
- **Address / Maps:** Edit the location block in `index.html` and the “View on Google Maps” link.
- **Product images:** Add or remove filenames in the `PRODUCT_IMAGES` object in `js/main.js`; place files in `images/blusas/`, `images/puños/`, or `images/cuellos/`.
- **Texts:** Edit `js/i18n.js` for both English and Spanish.

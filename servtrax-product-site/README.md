# ServTrax Product Website

This is the static product marketing website for ServTrax. It is built to be extremely lightweight, fast, and easy to deploy.

## Architecture
- **No Build Step:** This is a pure static HTML, CSS, and JS website. There is no React, Node.js, Webpack, or Tailwind build process.
- **Ready to Go:** You can double-click `index.html` to view it locally, or drag and drop these files onto any basic web host.

## How to Deploy
You can host this site almost anywhere.
- **Drag-and-Drop:** Services like Netlify drop, Vercel, or Cloudflare Pages let you drag and drop this entire folder directly to deploy.
- **Standard Hosting:** Upload `index.html`, `styles.css`, `script.js` and any `/assets` to `public_html` via FTP on traditional hosts (GoDaddy, Bluehost, etc).

## Assets & Images
Right now, the logo is an embedded inline SVG. If you want to use the official PNG/SVG image for the logo:
1. Place `logo.png` or `logo.svg` inside an `assets/` folder.
2. Open `index.html` and replace the `<svg class="logo-icon">...` block with: `<img src="assets/logo.png" alt="ServTrax Logo" height="24">`.

**Image Compression Recommendation:** Before uploading any actual photo assets, please run them through a compressor like [TinyPNG](https://tinypng.com/) or export them as WebP to keep the site loading blazingly fast on mobile connections.

## Updating Pricing
Pricing cards are hardcoded in `index.html` under the `<section id="pricing">` element. 
If prices change, locate the `id="pricing"` block in `index.html` and update the `plan-price` and `plan-desc` elements.

## Updating Colors
All brand colors are centralized in `styles.css` using CSS Variables. 
To modify the site's colors throughout the entire page, open `styles.css` and edit the `:root` block at the very top:
```css
:root {
  --primary: #2563EB;   /* Main Brand Blue */
  --navy: #0f172a;      /* Dark text and footer */
  --success: #22c55e;   /* Green accents */
  /* ... */
}
```

## Connecting the Lead Form
The "Early Access" form currently uses local JavaScript to validate fields, store the lead in the browser's `localStorage` (for prototyping purposes), and show a success popup. 
To send this data to a real backend (like a CRM, Zapier webhook, or Netlify Forms):
1. Open `script.js`.
2. Locate the form submission block: `form.addEventListener('submit', ...)`.
3. Replace the `localStorage` prototype logic with an actual `fetch()` request (e.g. POST to an API or webhook).

## Browser Compatibility
This site uses modern semantic CSS (Grids, Flexbox, Custom Properties) supported by all modern browsers:
- **Desktop:** Chrome, Edge, Firefox, Safari (last 3 versions).
- **Mobile:** Mobile Safari (iOS 14+), Android Chrome.
The layout is fully responsive down to 360px viewport widths with minimum 44px touch targets.

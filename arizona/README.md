# ARIZONA — digital QR menu

Live: https://besirbio.github.io/my-personal-website/arizona/

Plain HTML, CSS and JavaScript — no build step. Works on GitHub Pages, Netlify or Vercel as it is.

| What you want to change | File |
| --- | --- |
| Prices, products, descriptions, labels | `js/menu-data.js` |
| Product photos | `js/images.js` (put photos in `images/products/`) |
| Address, Google Maps, Instagram, phone, hours | `js/config.js` |
| Interface text in AL / EN / MK | `js/translations.js` |
| Colours, fonts, layout | `css/styles.css` |

- Default language: Albanian. The chosen language is remembered for the browsing session.
- A link can open a language directly: `?lang=en` or `?lang=mk`.
- A product with `price: null` shows "price coming soon".
- If a photo fails to load, a branded illustration is shown instead.

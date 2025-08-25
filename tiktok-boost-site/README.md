# TokBoost – TikTok Growth Landing Page

A modern, responsive landing page to market TikTok growth services (followers, views, likes, comments, favorites). Built with plain HTML, CSS, and JavaScript. No frameworks or external dependencies.

## Quick start

- Open `index.html` directly in a browser, or
- Serve locally for best results:

```bash
cd tiktok-boost-site
python3 -m http.server 5173
# Visit http://localhost:5173
```

## Structure

- `index.html` – Markup for sections: hero, features, pricing with calculator, reviews, FAQ, contact form.
- `styles.css` – Modern dark/light theme, responsive layouts, small animations.
- `script.js` – Mobile nav, smooth scroll, active link on scroll, counter up, FAQ accordion, calculator, form validation.

## Customize

- Branding: Edit the brand name/logo in `index.html` header.
- Colors: Adjust CSS variables in `styles.css` under `:root`.
- Pricing: Update per-unit prices in `script.js` (the `basePrices` map) and plan copy under the Pricing cards in `index.html`.
- Copy: Update text in each section as needed.

## Notes

- The contact form performs front-end validation only. Wire it up to your backend or a form service to receive submissions.
- Calculator prices are estimates for demonstration. Replace with your own pricing model.
- Disclaimer text is included for platform compliance. Please review your local laws and the platform Terms before using growth services.

## License

MIT – do anything, just keep the copyright.


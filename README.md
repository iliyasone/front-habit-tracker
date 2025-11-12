# Habit Tracker Mini App

This project is a Cloudflare Pages friendly front-end for a Telegram Mini App habit tracker. The goal is to provide a simple "hello world" that already proves the core ideas: include the Telegram Web Apps script, render one habit ("Заправил кровать") with a weekly grid and "+" button, expose the Telegram username when available, and talk to a Google Sheet that the user selects at runtime so their data always lives with them.

## What you get
- Static site ready for deployment to Cloudflare Pages (or any static host)
- Telegram Web App integration that expands the viewport and displays the signed-in username while still working in a regular browser
- A single habit card with a horizontal weekly checklist and an action button to mark the next day
- A "Google Sheet bridge" form that pulls any seven-cell range via the Sheets public API (Sheet ID, range, and API key are provided by the visitor)
- Clean styling and zero back-end dependencies, making it ideal for iterating toward a richer habit tracker

## Local development
1. Install dependencies you prefer for serving static files (for example `npm install -g serve`).
2. Run a static file server from the repository root (e.g. `serve .` or `python -m http.server`).
3. Open the site in a browser. For Telegram testing, load the built page inside your bot using the [Web Apps API](https://core.telegram.org/bots/webapps).

## Deploying to Cloudflare Pages
1. Create a new Pages project and connect this repository.
2. Set the build command to `npm run build` (not needed) or leave blank and use the `public directory` as `/`.
3. Deploy—Cloudflare serves `index.html` together with the bundled assets automatically.

## Next steps
- Extend the Sheet integration to write changes back via the Sheets API (requires OAuth token flow or a Cloudflare Worker proxy).
- Add multiple habits with their own sheet ranges.
- Synchronize state changes via Telegram bot backend for secure updates directly from chat context.

# Travel History of GK

## Run it (once Node.js 18+ is installed)
    npm install
    npm run dev        # open the address it prints

The site starts empty. Click **✎ Admin** (bottom-right, only on your computer) to:
1. **Landing page** – title, subtitle and 4–5 photos.
2. **Add a trip** – dates, photos, description, ratings, stories, best memory, people, closing thoughts.
3. **Manage trips** – delete a trip (moved to `.trash/`, not erased).

Trips sort by start date automatically. Everything lives in `data/` (one JSON per trip in `data/places/`) and `public/photos/`.

## Publish
Push to GitHub (branch `main`), then Settings → Pages → Source: GitHub Actions. The admin button and API never exist in the published site.

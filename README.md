# Things a Man Should Know

A static GitHub Pages site with practical skills and good habits.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## Add content

Add an entry (`n`, `category`, `title`, `text`) to `ITEMS` in [js/data.js](js/data.js). New categories appear as filters automatically, in the order they first appear in the list.

## Deploy

Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site to GitHub Pages.

# Things a Man Should Know

A static GitHub Pages site with practical skills and good habits.

## Run locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

## Add content

Add an entry (`icon`, `category`, `title`, `text`) to `ITEMS` in [js/data.js](js/data.js). Cards are numbered and counted automatically from their position in the list. New categories appear as filters automatically, in the order they first appear in the list. Give each new category an emoji in `CATEGORY_ICONS`.

## Deploy

Push to `main`. The workflow in `.github/workflows/pages.yml` publishes the site to GitHub Pages.

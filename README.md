# azutreo.com

Professional portfolio: a short intro and a grid of every game I have worked on. A static SvelteKit site (Svelte 5, Tailwind CSS v4, adapter-static), fully prerendered to `build/`. It is built from the same base as [nicholasforeman.com](https://github.com/nicholasforeman/nicholasforeman.github.io).

## Editing content

All content lives in `src/lib/data/`:

- `profile.ts`: name, title, intro paragraphs, hero stats, and social links.
- `experience.ts`: the same file as on nicholasforeman.com, so changes can be copied across as-is. The games grid flattens every organization's `items` into cards, newest first. A game shows its organization's period unless it sets its own `period`.

Game icons live in `static/games/`.

## Scripts

```sh
bun install
bun run dev        # local dev server
bun run check      # svelte-check type check
bun run lint       # oxlint
bun run fmt        # oxfmt (fmt:check to verify)
bun run build      # static site in build/
```

## Deploying

Every push to `main` builds the site and deploys `build/` to GitHub Pages through `.github/workflows/deploy.yml`. The repository's Pages source must be set to GitHub Actions, and the custom domain (azutreo.com) is set in the Pages settings, so no `CNAME` file is needed.

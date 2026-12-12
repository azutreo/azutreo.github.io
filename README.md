# azutreo.com

Azutreo's game portfolio is a static SvelteKit site built with Svelte 5 and Tailwind CSS v4. The page is prerendered to `build/` and works without JavaScript.

## Editing content

Edit the organizations and games in `src/lib/data/experience.ts`. The grid shows each organization's games in source order, with the title, role, and studio. Add cover art to `static/games/`. Games without artwork use initials, and only games with a URL are linked.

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

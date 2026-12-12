# azutreo.com

Azutreo's game portfolio is a static SvelteKit site built with Svelte 5 and Tailwind CSS v4. The page is prerendered to `build/` with current visit counts added in the browser.

## Editing content

Edit the games in `src/lib/data/experience.ts`. The grid follows the order of the list. Keep the data limited to public credits because the list is included in the browser bundle. Add cover art to `static/games/`. Games without artwork use initials.

Roblox cards link to each game's place and its publishing group, which may differ from the employer. Store the universe ID and a verified visit total with each game. The page renders that total with a plus sign, then requests fresh totals from RoProxy in one batch per page load. The saved figure stays visible if the request fails or JavaScript is off. Games without a Roblox listing omit both links and visit counts.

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

# Using your theme in game

## Building

```bash
npm run build
```

This type-checks the code and builds the theme into `dist/`. `fxmanifest.lua` already points MISS-ELS-UI at `dist/index.html` and lists `dist/**/*` under `files`.

## Installing it on a server

1. Name your theme. The resource's folder name is the theme's name in `Config.Theme` and `/elsui`, so pick something short like `my-theme` (letters, digits, `-`, `_` or `.`; players type it in lower case).
2. Set `name` (shown to players in `/elsui`), `author`, `version` and `description` in `fxmanifest.lua`.
3. Copy the folder into your server's `resources`, at least `fxmanifest.lua` and `dist/`. Leave out `node_modules` and `src/`; they aren't needed in game.
4. Start it in `server.cfg`. MISS-ELS-UI finds it by the `miss_els_ui_theme '1'` line, whatever the order:

   ```cfg
   ensure MISS-ELS
   ensure MISS-ELS-UI
   ensure my-theme
   ```

5. Pick it in MISS-ELS-UI's `config.lua`:

   ```lua
   Config.Theme = 'my-theme'                       -- everyone
   Config.VehicleThemes = { police3 = 'my-theme' } -- or only some vehicle models
   ```

   Or, when players may pick their own theme, type `/elsui theme my-theme` in game.

The server console lists the themes MISS-ELS-UI found when it starts, and says why it skipped one. See [MISS-ELS-UI's troubleshooting page](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/troubleshooting.md#a-theme-is-skipped-or-missing-from-elsui) for what each message means.

## Changing it while the server runs

Run `npm run build`, then `restart my-theme` in the server console. MISS-ELS-UI notices the restart and reloads the theme for everyone who sees it.

To look inside the running theme, run `nui_devtools` in the F8 console. The theme is an iframe inside the MISS-ELS-UI page.

## Updating the SDK

The template depends on `@justinrijsdijk/miss-els-ui-theme-sdk` `^1.0.0`. Every 1.x version works with MISS-ELS-UI's theme API 1, so updating is safe:

```bash
npm update @justinrijsdijk/miss-els-ui-theme-sdk
```

Then build again.

## Sharing your theme

Others install your theme the same way: put the resource in `resources` and `ensure` it. Share the built theme (`fxmanifest.lua` and `dist/`), for example as a zip in a GitHub release, so they don't need Node.js.

If something only works with a newer MISS-ELS-UI, say which version in your README.

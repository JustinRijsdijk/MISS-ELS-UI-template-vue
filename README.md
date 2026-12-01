# MISS-ELS-UI theme template: Vue

A starting point for a [MISS-ELS-UI](https://github.com/JustinRijsdijk/MISS-ELS-UI) theme in Vue, on the theme SDK [`@justinrijsdijk/miss-els-ui-theme-sdk`](https://www.npmjs.com/package/@justinrijsdijk/miss-els-ui-theme-sdk). It shows the light stages, siren tones, high beams and horn of the vehicle, and switches them while the control panel is open. Change it into your own look.

## Getting started

Click **Use this template** on GitHub (or download it), then:

```bash
npm install
npm run dev      # the theme in a browser, with a demo vehicle
```

- `src/App.vue`: the HUD and the control panel
- `src/useEls.ts`: the MISS-ELS-UI state as a ref
- `src/els.ts`: the connection, and the actions (in `npm run dev` they change the demo vehicle in `src/demo.ts`)
- `src/style.css`: the look

## Using it in game

```bash
npm run build    # into dist/
```

Copy the folder (with `fxmanifest.lua` and `dist/`; `node_modules` isn't needed) into your server's `resources`, named after your theme, e.g. `my-theme`, and start it after MISS-ELS-UI:

```cfg
ensure MISS-ELS
ensure MISS-ELS-UI
ensure my-theme
```

Pick it with `Config.Theme = 'my-theme'` in MISS-ELS-UI's `config.lua`, or in game with `/elsui theme my-theme` when players may pick their own. Set the name, author and description in `fxmanifest.lua`.

## The SDK

```ts
import { connect } from "@justinrijsdijk/miss-els-ui-theme-sdk";

const els = connect();
els.subscribe((state) => render(state)); // vehicle, canControl, panelOpen, settings
els.toggleStage(1);
els.setSiren(2); // 0 = off
```

See the [SDK's README](https://github.com/JustinRijsdijk/MISS-ELS-UI/tree/main/packages/theme-sdk) for everything it does, and [docs/themes.md](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/themes.md) for how themes work.

## Documentation

- [Making your theme](docs/making-your-theme.md): the files, the state, the actions, and the rules a theme follows
- [Using your theme in game](docs/in-game.md): building, installing on a server, updating the SDK and sharing your theme
- [Theme SDK reference](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/theme-sdk.md) and [MISS-ELS-UI's theme docs](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/themes.md)

## License

MIT

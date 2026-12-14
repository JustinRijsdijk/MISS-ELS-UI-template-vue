# Making your theme

This template is a working MISS-ELS-UI theme in Vue. This page explains its parts, so you can change it into your own look. For everything the SDK can do, see the [theme SDK reference](https://github.com/JustinRijsdijk/MISS-ELS-UI/blob/main/docs/theme-sdk.md).

## How a theme runs

MISS-ELS-UI loads your page in a full-screen, transparent iframe on top of the game. The theme SDK (`@justinrijsdijk/miss-els-ui-theme-sdk`) connects it: it tells MISS-ELS-UI the theme is loaded, keeps a `state` up to date as the vehicle changes, and sends your actions to MISS-ELS.

Two things decide what a theme shows:

- **The HUD**: always visible in an ELS vehicle, unless the server turned it off (`settings.showHud`). It never gets clicks.
- **The control panel**: when the player presses the panel key, `panelOpen` becomes `true` and the theme gets the mouse and keyboard until it closes.

This template uses one element for both: the HUD becomes clickable while the panel is open. You can also draw a separate panel, like MISS-ELS-UI's default theme does.

## Files

| Path | |
| --- | --- |
| `index.html` | The page Vite builds from. |
| `src/main.ts` | Mounts the Vue app. |
| `src/App.vue` | The HUD and the control panel. Start here. |
| `src/useEls.ts` | `useEls()`: the MISS-ELS-UI state as a read-only ref. |
| `src/els.ts` | The SDK connection (`els`) and the actions `toggleStage`, `setSiren`, `toggleHighBeam` and `horn`. Also closes the panel on Esc. |
| `src/demo.ts` | A demo vehicle for `npm run dev`. Not in the build. |
| `src/style.css` | The look. |
| `src/env.d.ts` | Types for `.vue` imports. |
| `vite.config.ts` | `base: "./"` keeps paths relative, so the theme works from `dist/` in any resource. |
| `fxmanifest.lua` | Makes the folder a FiveM resource and a MISS-ELS-UI theme. |

## Trying it in a browser

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173) for the theme, with a demo vehicle and the panel open. Clicks change the demo vehicle the way MISS-ELS would, so you can style every state without starting FiveM. Change the vehicle in `src/demo.ts` to try others: more stages, `key: null`, `canControl: false`, `detailed: false`, fewer `sirens`, or `hornAllowed: false`.

The demo only runs outside FiveM (when the page isn't in an iframe and has no `GetParentResourceName`), and only in `npm run dev`.

## The state

```vue
<script setup lang="ts">
import { computed } from "vue";
import { useEls } from "./useEls";

const state = useEls(); // state.value.vehicle, .canControl, .panelOpen, .settings, .indicators
const vehicle = computed(() => state.value.vehicle); // null outside an ELS vehicle
</script>
```

The SDK makes a new state object on every change, so `useEls` uses a `shallowRef`: anything that reads `state.value` updates by itself.

| Field | |
| --- | --- |
| `vehicle` | The vehicle, or `null` outside an ELS vehicle. Show nothing then. |
| `vehicle.stages` | The light stages: `number`, `name`, `key` (the key the player bound, or `null`), `on` and `isEmergency`. |
| `vehicle.siren` | `0` = off, `1` to `4` = the tone that is on. |
| `vehicle.sirens` | The tones this vehicle may use. |
| `vehicle.sirenNeedsStage` | The siren only works with stage 1 on. |
| `vehicle.highBeam`, `vehicle.horn` | Flashing high beams and the horn. |
| `vehicle.hornAllowed` | Hide the horn button when `false`. |
| `vehicle.detailed` | Names and tones come from the vehicle's VCF. When `false`, names are *Stage 1, Stage 2, …*. |
| `canControl` | The player may change the lights (the driver, or a passenger when MISS-ELS allows it). |
| `panelOpen` | The control panel is open: the theme has the mouse and keyboard. |
| `indicators` | `{ left, right }`: the vehicle's indicators. The template doesn't show them yet. |
| `settings` | The server's `showHud`, `position` (`"bottom-right"`, `"bottom-left"`, `"top-right"` or `"top-left"`) and `scale`. |

## Actions

```vue
<script setup lang="ts">
import { horn, setSiren, toggleHighBeam, toggleStage } from "./els";
</script>

<template>
  <button @click="toggleStage(stage.number)">{{ stage.name }}</button>
  <button @click="setSiren(0)">Siren off</button>
  <button @click="toggleHighBeam">High beams</button>
  <button
    @pointerdown="horn(true)"
    @pointerup="horn(false)"
    @pointerleave="vehicle.horn && horn(false)"
  >
    Horn
  </button>
</template>
```

MISS-ELS applies the same rules as for its own keys: only the driver (or an allowed passenger) can change anything, and only what the vehicle's VCF allows. You don't need to check that yourself, but disabling buttons when `canControl` is `false` makes it clear to the player.

Always send `horn(false)` when the button is released or the pointer leaves it, or the horn keeps going.

## Rules for a theme

- **Keep the page transparent.** It's drawn over the game. The template's `src/style.css` sets `background: transparent` on `html` and `body`.
- **Let clicks through outside the panel.** The template sets `pointer-events: none` on the HUD and only turns it on while the panel is open (the `interactive` class).
- **Close on Escape.** Call `els.closePanel()` when the player presses Esc, or they're stuck with the mouse. The template does this already.
- **Show names as text.** Stage names come from VCF files. `{{ stage.name }}` is escaped, so this is safe; never use `v-html` for a name.
- **Follow the server's settings** where it makes sense: `settings.position` for the corner, `settings.scale` for the size (the template uses a `--scale` CSS variable), and `settings.showHud`.
- **Don't load from the internet.** Ship fonts, images and scripts with the theme; Vite bundles everything you import.

## Ideas

**A button for a specific light.** Find a stage by name or number:

```ts
import { findStage } from "@justinrijsdijk/miss-els-ui-theme-sdk";

const takedown = computed(() => findStage(vehicle.value, "takedown")); // by name, case-insensitive
const primary = computed(() => findStage(vehicle.value, 1));           // by number
```

**Indicators.** `indicators.left` and `indicators.right` are already in the state; add two arrows to `src/App.vue`.

**Siren only with stage 1.** When `vehicle.sirenNeedsStage` is `true` and stage 1 is off, MISS-ELS ignores siren requests. Grey out the tone buttons then, so players know why.

**A different layout per corner.** Use `settings.position` to flip the layout, for example icons on the left in the right-hand corners.

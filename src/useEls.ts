import { readonly, shallowRef } from "vue";
import type { ThemeState } from "@justinrijsdijk/miss-els-ui-theme-sdk";
import { els } from "./els";

// the SDK gives a new state object on every change, so a shallowRef is enough
const state = shallowRef<ThemeState>(els.state);
els.subscribe((next) => (state.value = next));

/** The MISS-ELS-UI state, as a ref. */
export const useEls = () => readonly(state);

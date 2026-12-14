import { connect, type ElsAction } from "@justinrijsdijk/miss-els-ui-theme-sdk";

/** The connection to MISS-ELS-UI: the state, and a function for every action. */
export const els = connect();

// in a normal browser (npm run dev) there is no MISS-ELS: use a demo vehicle
let demo: ((action: ElsAction) => void) | null = null;
if (
  import.meta.env.DEV &&
  window.parent === window &&
  !("GetParentResourceName" in window)
) {
  void import("./demo").then(({ startDemo }) => (demo = startDemo(els)));
}

const act = (action: ElsAction) =>
  demo ? demo(action) : void els.action(action);

export const toggleStage = (number: number) => act({ type: "stage", number });
export const setSiren = (tone: number) => act({ type: "siren", tone });
export const toggleHighBeam = () => act({ type: "highBeam" });
export const horn = (down: boolean) => act({ type: "horn", down });

addEventListener("keydown", (event) => {
  if (event.key === "Escape" && els.state.panelOpen) void els.closePanel();
});

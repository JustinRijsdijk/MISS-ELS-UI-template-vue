import type {
  ElsAction,
  ThemeClient,
  VehicleView,
} from "@justinrijsdijk/miss-els-ui-theme-sdk";

/**
 * Development only: a vehicle to style the theme in a normal browser
 * (npm run dev). Actions change the demo vehicle, like MISS-ELS would.
 */
export const startDemo = (els: ThemeClient) => {
  const vehicle: VehicleView = {
    stages: [
      { number: 1, name: "Primary", key: "Q", on: true, isEmergency: true },
      { number: 2, name: "Secondary", key: "K", on: false, isEmergency: false },
      { number: 3, name: "Warning", key: "L", on: false, isEmergency: true },
      {
        number: 4,
        name: "Scene lights",
        key: null,
        on: false,
        isEmergency: false,
      },
    ],
    siren: 0,
    sirens: [1, 2, 3],
    sirenNeedsStage: true,
    horn: false,
    hornAllowed: true,
    highBeam: false,
    detailed: true,
  };

  const send = () =>
    els.receive({
      type: "vehicle",
      view: structuredClone(vehicle),
      canControl: true,
    });

  els.receive({
    type: "settings",
    showHud: true,
    position: "bottom-right",
    scale: 1,
  });
  send();
  els.receive({ type: "panel", open: true });

  return (action: ElsAction) => {
    if (action.type === "stage") {
      const stage = vehicle.stages.find((s) => s.number === action.number);
      if (stage) stage.on = !stage.on;
    } else if (action.type === "siren") {
      vehicle.siren = action.tone;
    } else if (action.type === "highBeam") {
      vehicle.highBeam = !vehicle.highBeam;
    } else if (action.type === "horn") {
      vehicle.horn = action.down;
    }
    send();
  };
};

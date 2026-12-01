<script setup lang="ts">
import { computed } from "vue";
import { horn, setSiren, toggleHighBeam, toggleStage } from "./els";
import { useEls } from "./useEls";

const state = useEls();

// nothing outside an ELS vehicle, or when the server hides the HUD
const vehicle = computed(() => state.value.vehicle);
const visible = computed(
  () =>
    vehicle.value && (state.value.settings.showHud || state.value.panelOpen),
);

// the mouse only reaches the theme while the control panel is open
const interactive = computed(
  () => state.value.panelOpen && state.value.canControl,
);
</script>

<template>
  <div
    v-if="visible && vehicle"
    :class="['hud', `pos-${state.settings.position}`, { interactive }]"
    :style="{ '--scale': state.settings.scale }"
  >
    <div class="row">
      <button
        v-for="stage in vehicle.stages"
        :key="stage.number"
        :class="{ emergency: stage.isEmergency }"
        :aria-pressed="stage.on"
        :disabled="!interactive"
        @click="toggleStage(stage.number)"
      >
        <kbd v-if="stage.key">{{ stage.key }}</kbd>{{ stage.name }}
      </button>
    </div>

    <div class="row">
      <button
        v-for="tone in [0, ...vehicle.sirens]"
        :key="tone"
        :aria-pressed="vehicle.siren === tone"
        :disabled="!interactive"
        @click="setSiren(tone)"
      >
        {{ tone === 0 ? "Siren off" : `Tone ${tone}` }}
      </button>
    </div>

    <div class="row">
      <button
        :aria-pressed="vehicle.highBeam"
        :disabled="!interactive"
        @click="toggleHighBeam"
      >
        High beams
      </button>
      <button
        v-if="vehicle.hornAllowed"
        :aria-pressed="vehicle.horn"
        :disabled="!interactive"
        @pointerdown="horn(true)"
        @pointerup="horn(false)"
        @pointerleave="vehicle.horn && horn(false)"
      >
        Horn
      </button>
    </div>
  </div>
</template>

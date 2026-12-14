import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [vue()],
  // relative paths: FiveM serves the theme from nui://<resource>/dist/
  base: "./",
  build: { target: "chrome103" },
});

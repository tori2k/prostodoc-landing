import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://tori2k.github.io",
  base: "/prostodoc-landing",
  vite: { plugins: [tailwindcss()] },
});

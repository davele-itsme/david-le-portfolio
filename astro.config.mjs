import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://davele-itsme.github.io",
  base: "/david-le-portfolio",
  integrations: [react(), sitemap()],
});

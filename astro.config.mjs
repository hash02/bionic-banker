import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://bionicbanker.tech",
  build: {
    format: 'directory',
    assets: 'assets'
  }
});

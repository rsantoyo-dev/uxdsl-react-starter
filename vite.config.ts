import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import vitePluginUxdsl from "vite-plugin-uxdsl";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vitePluginUxdsl()],
});

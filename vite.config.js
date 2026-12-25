import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Site is served from https://<user>.github.io/invitation/
export default defineConfig({
  plugins: [react()],
  base: "/invitation/",
});

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Served from https://chiranshmehra.github.io/invitation/chiransh-wedding-invitation/
export default defineConfig({
  plugins: [react()],
  base: "/invitation/chiransh-wedding-invitation/",
});

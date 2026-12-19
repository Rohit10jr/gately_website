import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// https://vite.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  resolve: {
    // Path aliases (@, @components) come from tsconfig.json
    tsconfigPaths: true,
  },
  plugins: [
    // Generates src/routeTree.gen.ts from the files in src/routes, and
    // splits each route's component into its own chunk loaded on visit
    tanstackRouter({ target: "react", autoCodeSplitting: true }),
    react(),
  ],
});

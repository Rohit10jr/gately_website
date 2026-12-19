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
    // Generates src/routeTree.gen.ts from the files in src/routes
    tanstackRouter({ target: "react", autoCodeSplitting: false }),
    react(),
  ],
});

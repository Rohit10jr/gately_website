import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { TanStackRouterVite } from "@tanstack/router-plugin/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
    host: true,
  },
  plugins: [
    // Generates src/routeTree.gen.ts from the files in src/routes
    TanStackRouterVite({ target: "react", autoCodeSplitting: false }),
    react(),
    // Path aliases (@, @components, @catalyst) come from tsconfig.json
    tsconfigPaths(),
  ],
});

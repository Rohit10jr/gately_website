import { defineMain } from "@storybook/react-vite/node";

// Plugin names start "tanstack:router-" or "tanstack-router:"
const isRouterPlugin = (plugin: unknown) =>
  typeof plugin === "object" &&
  plugin !== null &&
  "name" in plugin &&
  typeof plugin.name === "string" &&
  /^tanstack[:-]router/.test(plugin.name);

export default defineMain({
  framework: "@storybook/react-vite",
  stories: ["../src/**/*.stories.@(ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-themes"],
  // No backgrounds tool: index.css paints the page with the theme's background token
  features: { backgrounds: false },
  // No usage data sent to Storybook (the site itself has no analytics either)
  core: { disableTelemetry: true },
  // vite.config.ts is reused (tsconfig aliases, React plugin). The TanStack Router
  // plugin is dropped: it would regenerate src/routeTree.gen.ts, which stories don't use.
  viteFinal: (config) => ({
    ...config,
    plugins: config.plugins
      ?.flat(Infinity)
      .filter((plugin) => !isRouterPlugin(plugin)),
  }),
});

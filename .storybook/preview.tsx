import type { Decorator, Preview } from "@storybook/react-vite";
import { withThemeByClassName } from "@storybook/addon-themes";
import { StoryRouter } from "./StoryRouter";
import "../src/index.css";
import "./preview.css";

// Components with TanStack <Link> or useLocation need a router (see StoryRouter)
const withRouter: Decorator = (Story) => (
  <StoryRouter>
    <Story />
  </StoryRouter>
);

// addon-themes sets the class in an effect that runs only when Storybook reports the story
// rendered, which came ~3 s late for Pricing/Yearly and TestimonialSection: they showed
// the light theme meanwhile. Setting the class before the story renders avoids that.
const withThemeClassFirst: Decorator = (Story, { globals }) => {
  document.documentElement.classList.toggle("dark", globals.theme !== "light");
  return <Story />;
};

const preview: Preview = {
  decorators: [
    withRouter,
    withThemeClassFirst,
    // Toolbar theme switch: puts the "dark" class on <html>, like the site's toggle
    withThemeByClassName({
      themes: { light: "", dark: "dark" },
      defaultTheme: "dark",
    }),
  ],
  parameters: {
    layout: "fullscreen",
  },
};

export default preview;

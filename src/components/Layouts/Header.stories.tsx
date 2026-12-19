import type { Meta, StoryObj } from "@storybook/react-vite";
import Header from "./Header";

const meta = {
  title: "Layouts/Header",
  component: Header,
  // The header is fixed to the top: give the canvas some height behind it
  decorators: [
    (Story) => (
      <div className="min-h-48 bg-background">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

// Below lg: "Get Started" + menu button; the button opens the slide-over menu
export const Mobile: Story = {
  globals: { viewport: { value: "mobile2", isRotated: false } },
};

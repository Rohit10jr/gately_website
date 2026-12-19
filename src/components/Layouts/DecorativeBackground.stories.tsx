import type { Meta, StoryObj } from "@storybook/react-vite";
import { DecorativeBackground } from "./DecorativeBackground";

const meta = {
  title: "Layouts/DecorativeBackground",
  component: DecorativeBackground,
  tags: ["autodocs"],
  // The layers are absolute -z-10, so they need a `relative isolate` parent
  decorators: [
    (Story) => (
      <div className="relative isolate flex h-[600px] items-center justify-center overflow-hidden bg-background">
        <Story />
        <p className="text-lg font-semibold text-foreground">Section content</p>
      </div>
    ),
  ],
} satisfies Meta<typeof DecorativeBackground>;

export default meta;
type Story = StoryObj<typeof meta>;

// Home hero, Blog, 404
export const FineGridHeroBlob: Story = {
  args: { grid: "fine", blob: "hero" },
};

// Home "Invite, Check-in…"
export const CoarseGridCenterBlob: Story = {
  args: { grid: "coarse", blob: "center" },
};

// Home newsletter + Footer
export const CoarseGridFromBottomRight: Story = {
  args: { grid: "coarse", fadeFrom: "bottom-right" },
};

// About
export const TopBlob: Story = { args: { blob: "top" } };

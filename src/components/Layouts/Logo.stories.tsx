import type { Meta, StoryObj } from "@storybook/react-vite";
import { Logo } from "./Logo";

const meta = {
  title: "Layouts/Logo",
  component: Logo,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

// Header and Footer
export const Small: Story = {};

export const Large: Story = { args: { size: "lg" } };

// Mark only
export const MarkOnly: Story = { args: { showName: false } };

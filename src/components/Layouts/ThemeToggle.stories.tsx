import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeToggle } from "./ThemeToggle";

// Clicking switches the "dark" class on <html> like on the site (the toolbar's theme
// menu won't follow it); the toolbar switch flips it back.
const meta = {
  title: "Layouts/ThemeToggle",
  component: ThemeToggle,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof ThemeToggle>;

export default meta;
type Story = StoryObj<typeof meta>;

// Desktop nav: icon button
export const Icon: Story = {};

// Mobile menu: icon + label
export const WithLabel: Story = { args: { showLabel: true } };

import type { Meta, StoryObj } from "@storybook/react-vite";
import Pricing from "./Pricing";

const meta = {
  title: "Pages/Pricing",
  component: Pricing,
} satisfies Meta<typeof Pricing>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Monthly: Story = {};

export const Yearly: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Yearly/ }));
  },
};

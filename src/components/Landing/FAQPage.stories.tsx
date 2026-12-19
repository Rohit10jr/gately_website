import type { Meta, StoryObj } from "@storybook/react-vite";
import FAQPage from "./FAQPage";

const meta = {
  title: "Pages/FAQPage",
  component: FAQPage,
} satisfies Meta<typeof FAQPage>;

export default meta;
type Story = StoryObj<typeof meta>;

// Tabs per topic; each tab remembers its open question
export const Default: Story = {};

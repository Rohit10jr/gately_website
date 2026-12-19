import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { EmailSignupForm } from "./EmailSignupForm";

const meta = {
  title: "Sections/EmailSignupForm",
  component: EmailSignupForm,
  tags: ["autodocs"],
  args: {
    title: "Stay in the loop",
    description:
      "Product updates and visitor-management tips, about once a month.",
  },
  decorators: [
    (Story) => (
      <div className="px-6 py-16">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EmailSignupForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

// Demo form: submitting only shows the thank-you line
export const Submitted: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(
      canvas.getByLabelText("Email address"),
      "visitor@example.com",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Subscribe" }));
    await expect(canvas.getByText("Thanks for subscribing!")).toBeVisible();
  },
};

import type { Meta, StoryObj } from "@storybook/react-vite";
import TestimonialSection from "./TestimonialSection";

const meta = {
  title: "Sections/TestimonialSection",
  component: TestimonialSection,
  decorators: [
    (Story) => (
      <div className="pb-24">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof TestimonialSection>;

export default meta;
type Story = StoryObj<typeof meta>;

// Advances every 3 s; hover or focus pauses it
export const Default: Story = {};

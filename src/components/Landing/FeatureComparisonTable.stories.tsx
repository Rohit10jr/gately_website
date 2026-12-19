import type { Meta, StoryObj } from "@storybook/react-vite";
import FeatureComparisonTable from "./FeatureComparisonTable";

const meta = {
  title: "Sections/FeatureComparisonTable",
  component: FeatureComparisonTable,
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FeatureComparisonTable>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

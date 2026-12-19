import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteLayout } from "./SiteLayout";

const meta = {
  title: "Layouts/SiteLayout",
  component: SiteLayout,
} satisfies Meta<typeof SiteLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// A short page: flex-1 on the page's root pushes the Footer to the bottom
export const ShortPage: Story = {
  args: {
    children: (
      <main className="flex flex-1 items-center justify-center px-6 pt-32">
        <div className="rounded-2xl border border-dashed border-overlay/20 p-10 text-center">
          <h1 className="text-2xl font-semibold text-foreground">
            Page content
          </h1>
          <p className="mt-2 text-secondary-foreground">
            Each _landing page renders here, between Header and Footer.
          </p>
        </div>
      </main>
    ),
  },
};

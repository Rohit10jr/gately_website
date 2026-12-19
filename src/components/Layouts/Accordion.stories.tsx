import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Accordion } from "./Accordion";

const items = [
  {
    question: "Is there a free trial?",
    answer:
      "Every new account gets a 14-day Premium trial. No card is needed to start.",
  },
  {
    question: "Can I change plans later?",
    answer:
      "Upgrades apply immediately; downgrades take effect at the end of the billing cycle.",
  },
  {
    question: "Where is visitor data stored?",
    answer:
      "Gately is hosted only. Visitor records stay in your workspace and are never sold.",
  },
];

const meta = {
  title: "Layouts/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  args: { items },
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-2xl p-10">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

// Pricing: several answers open at once
export const CardMultiple: Story = {
  args: { variant: "card", multiple: true },
};

// Opening one closes the other
export const CardSingle: Story = { args: { variant: "card" } };

export const PlainSingle: Story = { args: { variant: "plain" } };

// FAQ page: the caller keeps the open indexes, first question open
export const PlainControlled: Story = {
  args: { variant: "plain" },
  render: function Render(args) {
    const [open, setOpen] = useState([0]);
    return <Accordion {...args} open={open} onOpenChange={setOpen} />;
  },
};

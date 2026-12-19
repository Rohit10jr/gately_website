import { useId, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

// Question/answer list where each question is a button that shows or hides its answer.
//
// variant:  "card" = rounded bordered box, small text, answer appears at once (Pricing)
//           "plain" = divided list, large questions, answer slides open (FAQ page)
// multiple: several answers may be open at once; otherwise opening one closes the other
// open + onOpenChange: indexes of the open items, kept by the caller (FAQPage, to
//           remember the open item per tab). Leave both out and the list keeps its own
//           state, starting with every item closed (Pricing).

const variants = {
  card: {
    list: "divide-y divide-overlay/5 rounded-2xl border border-overlay/10 bg-surface/30 px-6",
    item: "border-b border-overlay/5 last:border-0",
    button:
      "group flex w-full items-center justify-between gap-4 py-5 text-left",
    question:
      "text-sm font-medium text-foreground transition-colors group-hover:text-accent-hover",
    chevron:
      "h-4 w-4 flex-shrink-0 text-muted-foreground transition-transform duration-200",
    chevronOpen: "rotate-180",
    chevronClosed: "",
    answer: "pb-5 pr-8 text-sm leading-relaxed text-muted-foreground",
  },
  plain: {
    list: "divide-y divide-gray-200 dark:divide-gray-800",
    item: "py-6",
    button: "group flex w-full items-center justify-between text-left",
    question:
      "pr-4 text-lg font-semibold text-foreground transition group-hover:text-accent",
    chevron:
      "h-5 w-5 flex-shrink-0 text-muted-foreground transition-all duration-300",
    chevronOpen: "rotate-180 text-accent",
    chevronClosed: "group-hover:text-accent",
    answer: "leading-7 text-muted-foreground",
  },
};

interface AccordionProps {
  items: { question: string; answer: string }[];
  variant: keyof typeof variants;
  multiple?: boolean;
  open?: number[];
  onOpenChange?: (open: number[]) => void;
}

export const Accordion = ({
  items,
  variant,
  multiple = false,
  open: openProp,
  onOpenChange,
}: AccordionProps) => {
  const [ownOpen, setOwnOpen] = useState<number[]>([]);
  const open = openProp ?? ownOpen;
  const id = useId();
  const v = variants[variant];

  const toggled = (current: number[], index: number) => {
    if (current.includes(index)) return current.filter((i) => i !== index);
    return multiple ? [...current, index] : [index];
  };
  const toggle = (index: number) => {
    if (openProp) onOpenChange?.(toggled(openProp, index));
    // Updater, so two clicks before a re-render both count
    else setOwnOpen((prev) => toggled(prev, index));
  };

  return (
    <div className={v.list}>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const buttonId = `${id}-button-${index}`;
        const panelId = `${id}-panel-${index}`;
        const panel = {
          id: panelId,
          role: "region",
          "aria-labelledby": buttonId,
        };
        return (
          // Index keys: FAQPage swaps the items when the tab changes, and reusing the
          // elements lets an open answer slide shut instead of vanishing
          <div key={index} className={v.item}>
            <button
              id={buttonId}
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className={v.button}
            >
              <span className={v.question}>{item.question}</span>
              <ChevronDownIcon
                className={`${v.chevron} ${isOpen ? v.chevronOpen : v.chevronClosed}`}
              />
            </button>
            {variant === "plain" ? (
              // Animates to the answer's natural height (height: auto can't be animated)
              <div
                {...panel}
                aria-hidden={!isOpen}
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen
                    ? "mt-4 grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className={v.answer}>{item.answer}</p>
                </div>
              </div>
            ) : (
              <p {...panel} hidden={!isOpen} className={v.answer}>
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

import React, { useState, useId } from 'react';

export interface AccordionItemData {
  title: string;
  content: React.ReactNode;
}

interface AccordionProps {
  items: AccordionItemData[];
  itemRefs?: React.MutableRefObject<(HTMLDivElement | null)[]>;
  onItemToggle?: (index: number, isOpen: boolean) => void;
  className?: string;
}

/**
 * Accordion component — ARIA authoring practices 1.2 compliant.
 * Uses CSS grid-template-rows for animation (no max-height hacks,
 * no layout thrash). Each item has a unique stable id via useId.
 */
export default function Accordion({
  items,
  itemRefs,
  onItemToggle,
  className = '',
}: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<Record<number, boolean>>({});
  const uid = useId();

  const handleToggle = (index: number) => {
    const nextOpen = !openIndexes[index];
    setOpenIndexes((prev) => ({ ...prev, [index]: nextOpen }));
    onItemToggle?.(index, nextOpen);

    if (itemRefs?.current?.[index]) {
      itemRefs.current[index]!.dataset.open = nextOpen ? 'true' : 'false';
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {items.map((item, index) => {
        const isOpen = !!openIndexes[index];
        const triggerId = `${uid}-trigger-${index}`;
        const panelId = `${uid}-panel-${index}`;

        return (
          <div
            key={index}
            ref={(el) => {
              if (itemRefs?.current) itemRefs.current[index] = el;
            }}
            className="accordion-item border-b border-text-muted/10 py-4"
            data-open={isOpen ? 'true' : 'false'}
          >
            <h3 className="m-0">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(index)}
                className="w-full flex items-center justify-between text-left font-semibold text-text-primary hover:text-accent focus:text-accent font-heading text-sm md:text-base py-2 cursor-pointer transition-colors duration-[var(--dur-micro)] focus:outline-none focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span>{item.title}</span>
                <svg
                  aria-hidden="true"
                  focusable="false"
                  className={`w-4 h-4 text-accent shrink-0 transform transition-transform duration-[var(--dur-layout)] ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            </h3>

            <div
              role="region"
              id={panelId}
              aria-labelledby={triggerId}
              className="accordion-content text-text-muted/80 text-xs md:text-sm"
            >
              <div className="pt-2 pb-4 pr-4 leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

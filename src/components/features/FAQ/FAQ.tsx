import { useState } from "react";
import { FAQItem } from "./FAQItem";
import { cn } from "../../../utils/cn";
import { Button } from "../../ui";

export interface FAQProps {
  title?: string;
  subtitle?: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
  className?: string;
  categories?: Array<{
    name: string;
    label: string;
  }>;
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const FAQ = ({
  title = "FAQ",
  subtitle = "Your questions answered here.",
  items,
  className,
  categories,
  activeCategory,
  onCategoryChange,
}: FAQProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div
      className={cn(
        "w-full bg-gradient-to-b from-slate-900 to-zinc-950 text-white py-12 md:py-16",
        className
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{title}</h2>
          <p className="text-lg text-gray-400">{subtitle}</p>
        </div>

        {/* Categories */}
        {categories && categories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <Button
                key={category.name}
                onClick={() => onCategoryChange?.(category.name)}
                variant={activeCategory === category.name ? "solid" : "ghost"}
                colorScheme="primary"
                size="sm"
                className={
                  activeCategory === category.name
                    ? "bg-primary-200 text-gray-900 hover:bg-primary-300"
                    : ""
                }
              >
                {category.label}
              </Button>
            ))}
          </div>
        )}

        {/* FAQ Items */}
        <div className="max-w-3xl mx-auto">
          {items.map((item, index) => (
            <FAQItem
              key={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

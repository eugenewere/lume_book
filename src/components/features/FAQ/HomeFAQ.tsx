import { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { FAQ } from "./FAQ";

export const HomeFAQ = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState("general");

  // Get categories from translations
  const faqCategories = useMemo(() => {
    return [
      { name: "general", label: t("faq.categories.general") },
      { name: "whimsyAI+", label: t("faq.categories.whimsyAI+") },
      { name: "purchasing", label: t("faq.categories.purchasing") },
      { name: "shipping", label: t("faq.categories.shipping") },
    ];
  }, [t]);

  // Get the current FAQ items based on the active category
  const currentFaqItems = useMemo(() => {
    const categoryPath = `faq.${activeCategory}.questions`;
    const questions = t(categoryPath, { returnObjects: true });

    // If questions is an array, return it, otherwise return an empty array
    return Array.isArray(questions) ? questions : [];
  }, [activeCategory, t]);

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  return (
    <FAQ
      title={t("faq.title")}
      subtitle={t("faq.subtitle")}
      items={currentFaqItems}
      categories={faqCategories}
      activeCategory={activeCategory}
      onCategoryChange={handleCategoryChange}
    />
  );
};

import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { HomeFAQ } from "../components/features/FAQ/HomeFAQ";
import { MetaTags } from "../components/seo/MetaTags";

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQPage = () => {
  const { t, i18n } = useTranslation("faq");

  // Get general FAQ items for structured data
  const getFaqItems = () => {
    const questions = t("faq.general.questions", { returnObjects: true });
    if (Array.isArray(questions)) {
      return questions.map((item: any) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      }));
    }
    return [];
  };

  return (
    <>
      <MetaTags
        title={t("meta.title")}
        description={t("meta.description")}
        canonicalUrl="/faq"
        type="article"
      />

      {/* Add structured data for FAQ page */}
      <Helmet>
        <html lang={i18n.language} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: getFaqItems(),
          })}
        </script>
      </Helmet>

      <div className="bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 mt-16">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white">
              {t("pageTitle")}
            </h1>
            <p className="mt-4 text-xl text-gray-500 dark:text-gray-300">
              {t("pageSubtitle")}
            </p>
          </div>

          <HomeFAQ />
        </div>
      </div>
    </>
  );
};

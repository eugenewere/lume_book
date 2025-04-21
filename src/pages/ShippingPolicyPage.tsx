import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { MetaTags } from "../components/seo/MetaTags";

export const ShippingPolicyPage = () => {
  const { t, i18n } = useTranslation("shipping-policy");

  // Get last updated date in ISO format for structured data
  const lastUpdatedDate = "2025-02-21"; // Extracted from translation data

  return (
    <>
      <MetaTags
        title={t("shippingPolicy.title")}
        description="Learn about Whimsy-AI's shipping policies, including delivery timeframes, shipping methods, international shipping, and return procedures for physical children's books and merchandise."
        canonicalUrl="/shipping-policy"
        type="article"
        modifiedTime={lastUpdatedDate}
      />

      {/* Add JSON-LD structured data for legal document */}
      <Helmet>
        <html lang={i18n.language} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            speakable: {
              "@type": "SpeakableSpecification",
              cssSelector: ["h1", "h2", "h3"],
            },
            name: t("shippingPolicy.title"),
            dateModified: lastUpdatedDate,
            mainEntity: {
              "@type": "WebContent",
              about: {
                "@type": "Thing",
                name: "Shipping Policy",
              },
            },
          })}
        </script>
      </Helmet>

      <main
        className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8"
        id="main-content"
      >
        <article className="prose prose-slate max-w-none dark:prose-invert">
          <header>
            <h1 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
              {t("shippingPolicy.title")}
            </h1>

            <p className="mb-8 text-sm text-gray-500">
              {t("shippingPolicy.lastUpdated")}
            </p>
          </header>

          {/* Introduction */}
          <section className="mb-8" aria-labelledby="introduction">
            <h2
              id="introduction"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.introduction.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.introduction.text")}
            </p>
          </section>

          {/* Processing Times */}
          <section className="mb-8" aria-labelledby="processing-times">
            <h2
              id="processing-times"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.processingTimes.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.processingTimes.processingTime")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.processingTimes.trackingInfo")}
            </p>
          </section>

          {/* Shipping Methods and Timeframes */}
          <section className="mb-8" aria-labelledby="shipping-methods">
            <h2
              id="shipping-methods"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.shippingMethods.title")}
            </h2>
            <div className="mb-4">
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t("shippingPolicy.shippingMethods.domestic.title")}
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300">
                <li className="mb-2">
                  <span className="font-medium">
                    {t(
                      "shippingPolicy.shippingMethods.domestic.standardShipping"
                    )}
                  </span>
                </li>
                <li className="mb-2">
                  <span className="font-medium">
                    {t(
                      "shippingPolicy.shippingMethods.domestic.expeditedShipping"
                    )}
                  </span>
                </li>
                <li>
                  <span className="font-medium">
                    {t(
                      "shippingPolicy.shippingMethods.domestic.priorityShipping"
                    )}
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t("shippingPolicy.shippingMethods.international.title")}
              </h3>
              <p className="mb-4 text-gray-700 dark:text-gray-300">
                {t("shippingPolicy.shippingMethods.international.deliveryTime")}
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                {t("shippingPolicy.shippingMethods.international.customsFees")}
              </p>
            </div>
          </section>

          {/* Shipping Rates */}
          <section className="mb-8" aria-labelledby="shipping-rates">
            <h2
              id="shipping-rates"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.shippingRates.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.shippingRates.rateInfo")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.shippingRates.freeShipping")}
            </p>
          </section>

          {/* Tracking Orders */}
          <section className="mb-8" aria-labelledby="tracking">
            <h2
              id="tracking"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.trackingOrders.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.trackingOrders.trackingInfo")}
            </p>
          </section>

          {/* Delivery Issues */}
          <section className="mb-8" aria-labelledby="delivery-issues">
            <h2
              id="delivery-issues"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.deliveryIssues.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.deliveryIssues.reportingIssues")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.deliveryIssues.lostPackages")}
            </p>
          </section>

          {/* Returns and Exchanges */}
          <section className="mb-8" aria-labelledby="returns">
            <h2
              id="returns"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.returnsAndExchanges.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.returnsAndExchanges.returnPolicy")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.returnsAndExchanges.customItems")}
            </p>
          </section>

          {/* Changes to Shipping Policy */}
          <section className="mb-8" aria-labelledby="changes">
            <h2
              id="changes"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.changes.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.changes.text")}
            </p>
          </section>

          {/* Contact Us */}
          <section aria-labelledby="contact-us">
            <h2
              id="contact-us"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("shippingPolicy.contactUs.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("shippingPolicy.contactUs.text")}
            </p>

            <div className="mt-4 rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
              <div className="mb-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                  {t("shippingPolicy.contactUs.email")}
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  {t("shippingPolicy.contactUs.whatsapp")}
                </span>
              </div>
            </div>
          </section>
        </article>
      </main>

      {/* Gradient transition to footer - positioned outside the main container */}
      <div
        className="w-full h-24 bg-gradient-to-b from-transparent to-gray-900 dark:to-black"
        aria-hidden="true"
      ></div>
    </>
  );
};

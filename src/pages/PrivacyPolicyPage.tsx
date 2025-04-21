import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { MetaTags } from "../components/seo/MetaTags";

export const PrivacyPolicyPage = () => {
  const { t, i18n } = useTranslation("privacyPolicy");

  // Generate Terms Definition List
  const renderDefinitionTerms = () => {
    const terms = [
      "account",
      "affiliate",
      "application",
      "company",
      "cookies",
      "country",
      "device",
      "personalData",
      "service",
      "serviceProvider",
      "thirdPartySocialMediaService",
      "usageData",
      "website",
      "you",
    ];

    return terms.map((term) => (
      <div key={term} className="mb-4">
        <dt className="mb-1 font-semibold text-gray-900 dark:text-gray-100">
          {t(
            `privacyPolicy.interpretationAndDefinitions.definitions.terms.${term}.term`
          )}
        </dt>
        <dd className="pl-4 text-gray-700 dark:text-gray-300">
          {t(
            `privacyPolicy.interpretationAndDefinitions.definitions.terms.${term}.definition`
          )}
        </dd>
      </div>
    ));
  };

  // Get last updated date in ISO format for structured data
  const lastUpdatedDate = "2025-02-21"; // Extracted from translation data

  return (
    <>
      <MetaTags
        title={t("privacyPolicy.title")}
        description={`Learn how Whimsy-AI collects, uses, and protects your personal information. Our Privacy Policy explains your rights regarding your data and how we safeguard children's privacy in compliance with COPPA.`}
        canonicalUrl="/privacy-policy"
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
            name: t("privacyPolicy.title"),
            dateModified: lastUpdatedDate,
            mainEntity: {
              "@type": "WebContent",
              about: {
                "@type": "Thing",
                name: "Privacy Policy",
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
              {t("privacyPolicy.title")}
            </h1>

            <p className="mb-8 text-sm text-gray-500">
              {t("privacyPolicy.lastUpdated")}
            </p>
          </header>

          {/* Introduction */}
          <section className="mb-8" aria-labelledby="introduction">
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.introduction.text")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.introduction.consent")}
            </p>
          </section>

          {/* Interpretation and Definitions */}
          <section
            className="mb-8"
            aria-labelledby="interpretation-definitions"
          >
            <h2
              id="interpretation-definitions"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.interpretationAndDefinitions.title")}
            </h2>

            <div className="mb-6">
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.interpretationAndDefinitions.interpretation.title"
                )}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.interpretationAndDefinitions.interpretation.text"
                )}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.interpretationAndDefinitions.definitions.title"
                )}
              </h3>
              <p className="mb-4 text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.interpretationAndDefinitions.definitions.subtitle"
                )}
              </p>

              <dl className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
                {renderDefinitionTerms()}
              </dl>
            </div>
          </section>

          {/* Collecting and Using Personal Data */}
          <section className="mb-8" aria-labelledby="collecting-data">
            <h2
              id="collecting-data"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.collectingAndUsingYourPersonalData.title")}
            </h2>

            <div className="mb-6">
              <h3 className="mb-3 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.title"
                )}
              </h3>

              <div className="mb-4">
                <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.personalData.title"
                  )}
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.personalData.text"
                  )}
                </p>
              </div>

              <div className="mb-4">
                <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.usageData.title"
                  )}
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.usageData.text"
                  )}
                </p>
              </div>

              <div className="mb-4">
                <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.informationFromThirdPartySocialMediaServices.title"
                  )}
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.informationFromThirdPartySocialMediaServices.text"
                  )}
                </p>
              </div>

              <div>
                <h4 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.informationCollectedWhileUsingTheApplication.title"
                  )}
                </h4>
                <p className="text-gray-700 dark:text-gray-300">
                  {t(
                    "privacyPolicy.collectingAndUsingYourPersonalData.typesOfDataCollected.informationCollectedWhileUsingTheApplication.text"
                  )}
                </p>
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.collectingAndUsingYourPersonalData.trackingTechnologiesAndCookies.title"
                )}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.collectingAndUsingYourPersonalData.trackingTechnologiesAndCookies.text"
                )}
              </p>
            </div>
          </section>

          {/* Use of Personal Data */}
          <section className="mb-8" aria-labelledby="use-data">
            <h2
              id="use-data"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.useOfYourPersonalData.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.useOfYourPersonalData.text")}
            </p>
          </section>

          {/* Retention of Personal Data */}
          <section className="mb-8" aria-labelledby="retention-data">
            <h2
              id="retention-data"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.retentionOfYourPersonalData.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.retentionOfYourPersonalData.text")}
            </p>
          </section>

          {/* Transfer of Personal Data */}
          <section className="mb-8" aria-labelledby="transfer-data">
            <h2
              id="transfer-data"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.transferOfYourPersonalData.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.transferOfYourPersonalData.text")}
            </p>
          </section>

          {/* Delete Personal Data */}
          <section className="mb-8" aria-labelledby="delete-data">
            <h2
              id="delete-data"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.deleteYourPersonalData.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.deleteYourPersonalData.text")}
            </p>
          </section>

          {/* Disclosure of Personal Data */}
          <section className="mb-8" aria-labelledby="disclosure-data">
            <h2
              id="disclosure-data"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.disclosureOfYourPersonalData.title")}
            </h2>

            <div className="mb-4">
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.businessTransactions.title"
                )}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.businessTransactions.text"
                )}
              </p>
            </div>

            <div className="mb-4">
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.lawEnforcement.title"
                )}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.lawEnforcement.text"
                )}
              </p>
            </div>

            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.otherLegalRequirements.title"
                )}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t(
                  "privacyPolicy.disclosureOfYourPersonalData.otherLegalRequirements.text"
                )}
              </p>
            </div>
          </section>

          {/* Security of Personal Data */}
          <section className="mb-8" aria-labelledby="security-data">
            <h2
              id="security-data"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.securityOfYourPersonalData.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.securityOfYourPersonalData.text")}
            </p>
          </section>

          {/* Children's Privacy */}
          <section className="mb-8" aria-labelledby="children-privacy">
            <h2
              id="children-privacy"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.childrenPrivacy.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.childrenPrivacy.text")}
            </p>
          </section>

          {/* Links to Other Websites */}
          <section className="mb-8" aria-labelledby="links-websites">
            <h2
              id="links-websites"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.linksToOtherWebsites.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.linksToOtherWebsites.text")}
            </p>
          </section>

          {/* Changes to This Privacy Policy */}
          <section className="mb-8" aria-labelledby="changes-policy">
            <h2
              id="changes-policy"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.changesToThisPrivacyPolicy.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.changesToThisPrivacyPolicy.text")}
            </p>
          </section>

          {/* Contact Us */}
          <section aria-labelledby="contact-us">
            <h2
              id="contact-us"
              className="mb-3 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("privacyPolicy.contactUs.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("privacyPolicy.contactUs.text")}
            </p>

            <div className="mt-4 rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
              <div className="mb-2">
                <span className="font-semibold text-gray-900 dark:text-white">
                  Email:{" "}
                </span>
                <span className="text-gray-700 dark:text-gray-300">
                  support@whimsy-ai.com
                </span>
              </div>
              <div>
                <span className="font-semibold text-gray-900 dark:text-white">
                  WhatsApp:{" "}
                </span>
                <span className="text-gray-700 dark:text-gray-300">
                  +1-415-523-8886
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

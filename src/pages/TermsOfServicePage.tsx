import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { MetaTags } from "../components/seo/MetaTags";
import { Link } from "react-router-dom";

export const TermsOfServicePage = () => {
  const { t, i18n } = useTranslation("termsOfService");

  // Get last updated date in ISO format for structured data
  const lastUpdatedDate = "2025-02-21"; // Extracted from translation data

  return (
    <>
      <MetaTags
        title={t("termsOfService.title")}
        description={`Learn about the rules governing your use of Whimsy-AI services. Our Terms of Service outline user responsibilities, intellectual property rights, and important legal information.`}
        canonicalUrl="/terms-of-service"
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
            name: t("termsOfService.title"),
            dateModified: lastUpdatedDate,
            mainEntity: {
              "@type": "WebContent",
              about: {
                "@type": "Thing",
                name: "Terms of Service",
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
              {t("termsOfService.title")}
            </h1>

            <p className="mb-8 text-sm text-gray-500">
              {t("termsOfService.lastUpdated")}
            </p>
          </header>

          {/* Introduction */}
          <section className="mb-8" aria-labelledby="introduction">
            <h2
              id="introduction"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.introduction.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.introduction.content")}
            </p>
          </section>

          {/* Account Registration */}
          <section className="mb-8" aria-labelledby="account-registration">
            <h2
              id="account-registration"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.accountRegistration.title")}
            </h2>
            <p className="mb-4 text-gray-700 dark:text-gray-300">
              {t("termsOfService.accountRegistration.oneAccountPerUser")}
            </p>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.accountRegistration.passwordSecurity")}
            </p>
          </section>

          {/* Usage of Services */}
          <section className="mb-8" aria-labelledby="usage-of-services">
            <h2
              id="usage-of-services"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.usageOfServices.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.usageOfServices.description")}
            </p>
          </section>

          {/* Intellectual Property */}
          <section className="mb-8" aria-labelledby="intellectual-property">
            <h2
              id="intellectual-property"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.intellectualProperty.title")}
            </h2>
            <div className="mb-4">
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                Our Content
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t("termsOfService.intellectualProperty.serviceContent")}
              </p>
            </div>
            <div>
              <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
                Your Content
              </h3>
              <p className="text-gray-700 dark:text-gray-300">
                {t("termsOfService.intellectualProperty.userContent")}
              </p>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section className="mb-8" aria-labelledby="limitation-of-liability">
            <h2
              id="limitation-of-liability"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.limitationOfLiability.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.limitationOfLiability.content")}
            </p>
          </section>

          {/* Privacy */}
          <section className="mb-8" aria-labelledby="privacy">
            <h2
              id="privacy"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.privacy.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.privacy.content")}{" "}
              <Link
                to="/privacy-policy"
                className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </section>

          {/* Governing Law */}
          <section className="mb-8" aria-labelledby="governing-law">
            <h2
              id="governing-law"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.governingLaw.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.governingLaw.content")}
            </p>
          </section>

          {/* Amendments */}
          <section className="mb-8" aria-labelledby="amendments">
            <h2
              id="amendments"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.amendments.title")}
            </h2>
            <p className="text-gray-700 dark:text-gray-300">
              {t("termsOfService.amendments.content")}
            </p>
          </section>

          {/* Contact Information */}
          <section className="mb-8" aria-labelledby="contact-information">
            <h2
              id="contact-information"
              className="mb-4 text-2xl font-bold text-gray-900 dark:text-white"
            >
              {t("termsOfService.contactInformation.title")}
            </h2>
            <div className="rounded-lg bg-gray-50 p-6 dark:bg-gray-800">
              <p className="mb-4 text-gray-700 dark:text-gray-300">
                {t("termsOfService.contactInformation.content")}
              </p>
              <ul className="list-none space-y-2 pl-0">
                <li className="flex items-center">
                  <span className="mr-2 font-semibold">Email:</span>
                  <a
                    href={`mailto:${t(
                      "termsOfService.contactInformation.email"
                    )}`}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    {t("termsOfService.contactInformation.email")}
                  </a>
                </li>
                <li className="flex items-center">
                  <span className="mr-2 font-semibold">Phone:</span>
                  <a
                    href={`tel:${t("termsOfService.contactInformation.phone")}`}
                    className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                  >
                    {t("termsOfService.contactInformation.phone")}
                  </a>
                </li>
              </ul>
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

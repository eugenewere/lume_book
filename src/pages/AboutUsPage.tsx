import { MetaTags } from "../components/seo/MetaTags";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { Card, CardBody } from "../components/ui";

// Import images
import TeamMember1 from "../assets/images/hero/1.png";
import TeamMember2 from "../assets/images/hero/2.png";
import TeamMember3 from "../assets/images/hero/3.png";

export const AboutUsPage = () => {
  const { t, i18n } = useTranslation("about");

  return (
    <>
      <MetaTags
        title={t("meta.title")}
        description={t("meta.description")}
        canonicalUrl="/about"
        type="article"
      />

      {/* Add structured data for about page */}
      <Helmet>
        <html lang={i18n.language} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: t("meta.title"),
            description: t("meta.description"),
            mainEntity: {
              "@type": "Organization",
              name: "Whimsy-AI",
              description: t("hero.description"),
            },
          })}
        </script>
      </Helmet>

      <main className="bg-white dark:bg-gray-900">
        {/* Hero section */}
        <div className="relative py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
                <span className="block">{t("hero.title")}</span>
                <span className="block text-primary-600 mt-2">
                  {t("hero.subtitle")}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
                {t("hero.description")}
              </p>
            </div>
          </div>
        </div>

        {/* How It Works section */}
        <div className="bg-gray-50 dark:bg-gray-900 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {t("process.title")}
              </h2>
              <p className="mt-4 text-lg text-gray-500 dark:text-gray-300">
                {t("process.description")}
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card variant="filled" className="text-center">
                <CardBody className="px-6 py-8">
                  <div className="h-12 w-12 mx-auto flex items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900">
                    <span className="text-xl font-bold">1</span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium text-gray-900 dark:text-white">
                    {t("process.step1.title")}
                  </h3>
                  <p className="mt-2 text-base text-gray-500 dark:text-gray-300">
                    {t("process.step1.description")}
                  </p>
                </CardBody>
              </Card>
              <Card variant="filled" className="text-center">
                <CardBody className="px-6 py-8">
                  <div className="h-12 w-12 mx-auto flex items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900">
                    <span className="text-xl font-bold">2</span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium text-gray-900 dark:text-white">
                    {t("process.step2.title")}
                  </h3>
                  <p className="mt-2 text-base text-gray-500 dark:text-gray-300">
                    {t("process.step2.description")}
                  </p>
                </CardBody>
              </Card>
              <Card variant="filled" className="text-center">
                <CardBody className="px-6 py-8">
                  <div className="h-12 w-12 mx-auto flex items-center justify-center rounded-full bg-primary-100 text-primary-600 dark:bg-primary-900">
                    <span className="text-xl font-bold">3</span>
                  </div>
                  <h3 className="mt-6 text-xl font-medium text-gray-900 dark:text-white">
                    {t("process.step3.title")}
                  </h3>
                  <p className="mt-2 text-base text-gray-500 dark:text-gray-300">
                    {t("process.step3.description")}
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>

        {/* Our Mission & Values section */}
        <div className="bg-white dark:bg-gray-800 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {t("mission.title")}
              </h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-500 dark:text-gray-300">
                {t("mission.description")}
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card
                variant="elevated"
                isHoverable
                className="border-t-4 border-primary-500"
              >
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {t("mission.value1.title")}
                  </h3>
                  <div className="w-12 h-1 bg-primary-500 my-4"></div>
                  <p className="mt-4 text-base text-gray-600 dark:text-gray-300">
                    {t("mission.value1.description")}
                  </p>
                </CardBody>
              </Card>
              <Card
                variant="elevated"
                isHoverable
                className="border-t-4 border-primary-500"
              >
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {t("mission.value2.title")}
                  </h3>
                  <div className="w-12 h-1 bg-primary-500 my-4"></div>
                  <p className="mt-4 text-base text-gray-600 dark:text-gray-300">
                    {t("mission.value2.description")}
                  </p>
                </CardBody>
              </Card>
              <Card
                variant="elevated"
                isHoverable
                className="border-t-4 border-primary-500"
              >
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {t("mission.value3.title")}
                  </h3>
                  <div className="w-12 h-1 bg-primary-500 my-4"></div>
                  <p className="mt-4 text-base text-gray-600 dark:text-gray-300">
                    {t("mission.value3.description")}
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>

        {/* Team section */}
        <div className="bg-gray-50 dark:bg-gray-900 py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                {t("team.title")}
              </h2>
              <p className="mt-4 max-w-3xl mx-auto text-lg text-gray-500 dark:text-gray-300">
                {t("team.description")}
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              <Card variant="filled" className="overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src={TeamMember1}
                    alt={t("team.member1.name")}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                    {t("team.member1.name")}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-600 dark:text-primary-500">
                    {t("team.member1.role")}
                  </p>
                  <p className="mt-4 text-base text-gray-500 dark:text-gray-300">
                    {t("team.member1.bio")}
                  </p>
                </CardBody>
              </Card>
              <Card variant="filled" className="overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src={TeamMember2}
                    alt={t("team.member2.name")}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                    {t("team.member2.name")}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-600 dark:text-primary-500">
                    {t("team.member2.role")}
                  </p>
                  <p className="mt-4 text-base text-gray-500 dark:text-gray-300">
                    {t("team.member2.bio")}
                  </p>
                </CardBody>
              </Card>
              <Card variant="filled" className="overflow-hidden">
                <div className="aspect-[4/3]">
                  <img
                    src={TeamMember3}
                    alt={t("team.member3.name")}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardBody className="px-6 py-8">
                  <h3 className="text-xl font-medium text-gray-900 dark:text-white">
                    {t("team.member3.name")}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary-600 dark:text-primary-500">
                    {t("team.member3.role")}
                  </p>
                  <p className="mt-4 text-base text-gray-500 dark:text-gray-300">
                    {t("team.member3.bio")}
                  </p>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>
      </main>

      {/* Gradient transition to footer - positioned outside the main container */}
      <div
        className="w-full h-24 bg-gradient-to-b from-transparent to-gray-900 dark:to-black"
        aria-hidden="true"
      ></div>
    </>
  );
};

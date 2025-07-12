import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { appConfigSelectors } from "../store/appConfig/appConfig.selectors";
import { MetaTags } from "../components/seo/MetaTags";
import { Button, Card, CardBody } from "../components/ui";
import whimsyLogo from "../assets/images/logos/Whimsy_logo_squre_transparent_2.png";

export const NotFoundPage = () => {
  const { t } = useTranslation();
  const supportContact = useSelector(appConfigSelectors.selectSupportContact);

  return (
    <>
      <MetaTags
        title={t("notFound.title")}
        description={t("notFound.message")}
        noIndex={true}
      />
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-4 py-16 text-center">
        <div className="max-w-md">
          <h1 className="mb-6 text-3xl font-bold text-primary-400">
            Oops! Something went wonky!
          </h1>

          <div className="mb-6">
            <img
              src={whimsyLogo}
              alt="Whimsy AI Mascot"
              className="mx-auto h-32 w-32"
            />
          </div>

          <Card variant="filled" className="mb-8 bg-gray-800">
            <CardBody className="p-6 text-left">
              <p className="mb-4 text-lg text-white">
                Our magical robots are having a little hiccup! Don't worry, it
                happens to the best of us.
              </p>
              <p className="text-gray-300">
                You can try going back home. If the problem continues, our
                friendly support team would love to help!
              </p>
            </CardBody>
          </Card>

          <Card variant="filled" className="mb-8 bg-gray-800">
            <CardBody className="p-6 text-left">
              <div className="mb-2">
                <span className="mr-2 text-primary-400">WhatsApp:</span>
                <span className="text-white">+1-415-523-8886</span>
              </div>
              <div>
                <span className="mr-2 text-primary-400">Email:</span>
                <span className="text-white">{supportContact?.email}</span>
              </div>
            </CardBody>
          </Card>

          <Link to="/">
            <Button size="lg" className="w-full sm:w-auto">
              Back to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </>
  );
};

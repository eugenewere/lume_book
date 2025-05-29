import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { MetaTags } from "../components/seo/MetaTags";
import { useCallback, useMemo, useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  contactFormSchema,
  type ContactFormValues,
} from "../types/schemas/contact.schema";
import {
  ControlledInput,
  ControlledSelect,
  ControlledCheckbox,
} from "../components/forms/controllers";
import { ControlledTextArea } from "../components/forms/controllers/ControlledTextArea";
import { Button, Card, CardBody } from "../components/ui";
import { Link } from "react-router-dom";
import { ReactNode } from "react";
import { emailApiService } from "../services/http/email.service";

export const ContactUsPage = () => {
  const { t, i18n } = useTranslation("contactUs");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const formMethods = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phoneNumber: "",
      inquiryType: "",
      message: "",
      gdprConsent: false,
    },
  });

  const inquiryTypeOptions = useMemo(() => {
    return Object.keys(
      t("form.fields.inquiryType.options", { returnObjects: true }) as Record<
        string,
        string
      >
    ).map((key) => ({
      value: key,
      label: t(`form.fields.inquiryType.options.${key}`),
    }));
  }, []);

  const onSubmit = useCallback(async (data: ContactFormValues) => {
    setIsSubmitting(true);

    const sendContactResponse = await emailApiService.sendContactUsEmail(data);

    if (!sendContactResponse.isSucceeded && !sendContactResponse.data) {
      setIsSubmitting(false);
      return;
    }

    formMethods.reset();
    setIsSubmitting(false);
    setIsSuccess(true);
  }, []);

  const renderGdprText = useCallback((): ReactNode => {
    const consentText = t("form.fields.gdprConsent.text");
    const parts = consentText.split("privacy policy");

    return (
      <>
        {parts[0]}
        <Link
          to="/privacy-policy"
          className="text-purple-600 hover:text-purple-800 underline"
        >
          privacy policy
        </Link>
        {parts[1]}
      </>
    );
  }, []);

  return (
    <>
      <MetaTags
        title={t("title")}
        description={t("description")}
        canonicalUrl="/contact-us"
        type="website"
      />

      {/* Add structured data for contact page */}
      <Helmet>
        <html lang={i18n.language} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: t("title"),
            description: t("description"),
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
              {t("title")}
            </h1>

            <p className="mb-8 text-gray-700 dark:text-gray-300">
              {t("description")}
            </p>
          </header>

          {isSuccess ? (
            <Card variant="filled" className="bg-green-50 dark:bg-green-900/30">
              <CardBody className="p-6">
                <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white">
                  {t("successMessage.title")}
                </h2>
                <p className="text-gray-700 dark:text-gray-300">
                  {t("successMessage.content")}
                </p>
                <div className="mt-6 text-center">
                  <Button
                    variant="solid"
                    colorScheme="primary"
                    onClick={() => setIsSuccess(false)}
                    className="bg-gradient-to-r from-purple-500 to-indigo-600"
                  >
                    Send Another Message
                  </Button>
                </div>
              </CardBody>
            </Card>
          ) : (
            <Card variant="filled">
              <CardBody className="p-6">
                <h2 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">
                  {t("form.title")}
                </h2>

                <FormProvider {...formMethods}>
                  <form onSubmit={formMethods.handleSubmit(onSubmit)}>
                    <div className="space-y-6">
                      <ControlledInput
                        name="fullName"
                        label={t("form.fields.fullName.label")}
                        placeholder={t("form.fields.fullName.placeholder")}
                        required
                      />

                      <ControlledInput
                        name="email"
                        label={t("form.fields.email.label")}
                        placeholder={t("form.fields.email.placeholder")}
                        type="email"
                        required
                      />

                      <ControlledInput
                        name="phoneNumber"
                        label={t("form.fields.phoneNumber.label")}
                        placeholder={t("form.fields.phoneNumber.placeholder")}
                        type="tel"
                        required
                      />

                      <ControlledSelect
                        name="inquiryType"
                        label={t("form.fields.inquiryType.label")}
                        options={inquiryTypeOptions}
                        placeholder="Select an option"
                        required
                      />

                      <ControlledTextArea
                        name="message"
                        label={t("form.fields.message.label")}
                        placeholder={t("form.fields.message.placeholder")}
                        rows={5}
                        required
                      />

                      <ControlledCheckbox
                        name="gdprConsent"
                        label={renderGdprText()}
                      />

                      <div className="flex justify-center mt-8">
                        <Button
                          type="submit"
                          variant="solid"
                          colorScheme="primary"
                          isLoading={isSubmitting}
                          className="px-8 py-3 text-lg bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                        >
                          {t("form.submitButton")}
                        </Button>
                      </div>
                    </div>
                  </form>
                </FormProvider>
              </CardBody>
            </Card>
          )}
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

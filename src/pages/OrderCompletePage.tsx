import React, { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useSelector } from "react-redux";
import { editorSelectors } from "../store/editor/editor.selectors";
import { appConfigSelectors } from "../store/appConfig/appConfig.selectors";
import { useAppDispatch } from "../store";
import { editorActions } from "../store/editor/editor.actions";
import { cartActions } from "../store/cart/cart.slice";
import {
  Card,
  CardBody,
  Button,
  H1,
  Paragraph,
  Text,
  Span,
} from "../components/ui";

export const OrderCompletePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const order = useSelector(editorSelectors.order);
  const supportContact = useSelector(appConfigSelectors.selectSupportContact);
  const navigate = useNavigate();

  const clearOrder = useCallback(() => {
    dispatch(editorActions.clearOrder());
    dispatch(cartActions.clearCart());
  }, []);

  const handleCreateAnotherBook = useCallback(() => {
    clearOrder();
    navigate("/");
  }, [clearOrder]);

  return (
    <>
      <Helmet>
        <title>Order Complete - Your Book is Ready!</title>
        <meta
          name="description"
          content="Your personalized children's book has been successfully created and sent to your email."
        />
        <link rel="canonical" href="/order-complete" />
      </Helmet>

      <div className="min-h-screen bg-gradient-to-b from-white via-white to-transparent dark:from-gray-800 dark:via-gray-800 dark:to-transparent pt-12 pb-32">
        <div className="container mx-auto px-4 text-center">
          <Card variant="elevated" className="max-w-md mx-auto">
            <CardBody className="p-8">
              <div className="mb-6 relative">
                {/* Main success check icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-16 h-16 mx-auto text-primary-600"
                >
                  <path
                    fillRule="evenodd"
                    d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
                    clipRule="evenodd"
                  />
                </svg>

                {/* Small book icon in the corner */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-8 h-8 absolute -top-1 -right-1 text-yellow-500"
                >
                  <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z" />
                </svg>

                {/* Small star icon */}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-7 h-7 absolute -bottom-1 -left-1 text-yellow-500"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>

              <H1
                size="2xl"
                weight="bold"
                align="center"
                className="mb-4 text-gray-900 dark:text-white"
              >
                Your Book is Ready!
              </H1>

              <div className="mb-8">
                <Paragraph className="mb-4 text-gray-700 dark:text-gray-300">
                  Thank you for creating your personalized children's book!
                  We've sent the PDF to your email.
                </Paragraph>
                <Paragraph className="text-gray-700 dark:text-gray-300">
                  Order #<Span weight="medium">{order?._id}</Span> has been
                  confirmed.
                </Paragraph>
              </div>

              <div className="mb-8 p-4 bg-gray-100 dark:bg-gray-700 rounded-md">
                <Paragraph
                  weight="medium"
                  className="mb-2 text-gray-700 dark:text-gray-300"
                >
                  What happens next?
                </Paragraph>
                <ul className="text-left list-disc list-inside">
                  <Text as="div" className="text-gray-700 dark:text-gray-300">
                    <li>Check your email for the PDF download link</li>
                    <li>The book will arrive within a few minutes</li>
                    <li>Need help? Contact our support team</li>
                  </Text>
                </ul>
              </div>

              <div className="flex flex-col space-y-4">
                <Button
                  onClick={handleCreateAnotherBook}
                  variant="solid"
                  colorScheme="primary"
                  fullWidth
                  className="bg-primary-600 hover:bg-primary-700"
                >
                  Create Another Book
                </Button>
              </div>
            </CardBody>
          </Card>

          <div className="mt-8">
            <Paragraph className="text-gray-600 dark:text-gray-400">
              Questions? Contact us at{" "}
              <a
                href={`mailto:${supportContact?.email}`}
                className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 hover:underline"
              >
                {supportContact?.email}
              </a>
            </Paragraph>
          </div>
        </div>
      </div>
    </>
  );
};

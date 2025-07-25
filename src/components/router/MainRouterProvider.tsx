import { Route, Routes, Outlet } from "react-router-dom";
import { Layout } from "../layout/Layout";
import { ProtectedRoute } from "./ProtectedRoute";
import { HomePage } from "../../pages/HomePage";
import { NotFoundPage } from "../../pages/NotFoundPage";
import { LoginPage } from "../../pages/LoginPage";
import { EditorPreviewPage } from "../../pages/EditorPreviewPage";
import { OrderCompletePage } from "../../pages/OrderCompletePage";
import { PrivacyPolicyPage } from "../../pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "../../pages/TermsOfServicePage";
import { RoutesWrapper } from "./RouterWrapper/RouterWrapper";
import { ShippingPolicyPage } from "../../pages/ShippingPolicyPage";
import { ContactUsPage } from "../../pages/ContactUsPage";
import { AboutUsPage } from "../../pages/AboutUsPage";
import { ROUTES } from "../../constants/app.constants";
import { EditorRouterWrapper } from "./RouterWrapper/EditorRouterWrapper";
import { EditStoryPage } from "../../pages/EditStoryPage";
import { FAQPage } from "../../pages/FAQPage";
import { lazy, Suspense } from "react";
import { LoginSuccessRedirect } from "../auth/LoginSuccessRedirect";
import { CategoryBooksPage } from "../../pages/CategoryBooksPage";
import {MyOrderPage} from "../../pages/MyOrders.tsx";
import {useSelector} from "react-redux";
import {authSelectors} from "../../store/auth/auth.selectors.ts";

// Conditionally import SandboxPage only in development using lazy loading
const SandboxPage = import.meta.env.DEV
  ? lazy(() =>
      import("../../pages/SandboxPage").then((module) => ({
        default: module.SandboxPage,
      }))
    )
  : null;

const AppRoutes = () => {

  return (
    <Routes>
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />

      <Route element={<EditorRouterWrapper />}>
        <Route
          path={`${ROUTES.EDITOR_PREVIEW}/:orderId`}
          element={<EditorPreviewPage />}
        />
        <Route
          path={`${ROUTES.EDITOR_EDIT}/:orderId`}
          element={<EditStoryPage />}
        />
      </Route>

      <Route
        path={ROUTES.HOME}
        element={
          <Layout>
            <Outlet />
          </Layout>
        }
      >
        <Route index element={<HomePage />} />
        <Route path="login-success" element={<LoginSuccessRedirect />} />

        {/* Development-only Sandbox route */}
        {import.meta.env.DEV && SandboxPage && (
          <Route
            path={ROUTES.SANDBOX}
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen flex items-center justify-center bg-black">
                    <div className="text-white">Loading Sandbox...</div>
                  </div>
                }
              >
                <SandboxPage />
              </Suspense>
            }
          />
        )}

        {/* About Us page */}
        <Route path={ROUTES.ABOUT} element={<AboutUsPage />} />

        {/* Order complete page */}
        <Route path={ROUTES.ORDER_COMPLETE} element={<OrderCompletePage />} />

        {/* Privacy Policy page */}
        <Route path={ROUTES.PRIVACY_POLICY} element={<PrivacyPolicyPage />} />

        {/* Shipping Policy page */}
        <Route path={ROUTES.SHIPPING_POLICY} element={<ShippingPolicyPage />} />

        {/* Terms of Service page */}
        <Route
          path={ROUTES.TERMS_OF_SERVICE}
          element={<TermsOfServicePage />}
        />

        {/* FAQ page */}
        <Route path={ROUTES.FAQ} element={<FAQPage />} />

        {/* Contact Us page */}
        <Route path={ROUTES.CONTACT} element={<ContactUsPage />} />

        {/* Category Books page */}
        <Route path={ROUTES.BOOKS} element={<CategoryBooksPage />} />

        {/* My Orders page */}
         <Route
            path={ROUTES.MY_ORDERS}
            element={
             // <ProtectedRoute>
                 <MyOrderPage />
             // </ProtectedRoute>
            }
          />

        {/* Protected routes example */}
        <Route
          path="profile"
          element={
            <ProtectedRoute>
              <div className="container mx-auto py-8">
                <h1 className="text-2xl font-bold">Protected Profile Page</h1>
              </div>
            </ProtectedRoute>
          }
        />

        {/* 404 page */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

// MainRouterProvider combines them
export const MainRouterProvider = () => {
  return (
    <RoutesWrapper>
      <AppRoutes />
    </RoutesWrapper>
  );
};

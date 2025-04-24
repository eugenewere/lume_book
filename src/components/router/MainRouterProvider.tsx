import { Route, Routes, Outlet } from "react-router-dom";
import { Layout } from "../layout/Layout";
import { EditorLayout } from "../layout/EditorLayout";
import { ProtectedRoute } from "../layout/ProtectedRoute";
import { HomePage } from "../../pages/HomePage";
import { NotFoundPage } from "../../pages/NotFoundPage";
import { LoginPage } from "../../pages/LoginPage";
import { EditorPage } from "../../pages/EditorPage";
import { OrderCompletePage } from "../../pages/OrderCompletePage";
import { PrivacyPolicyPage } from "../../pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "../../pages/TermsOfServicePage";
import { RoutesWrapper } from "./RouterWrapper/RouterWrapper";
import { ShippingPolicyPage } from "../../pages/ShippingPolicyPage";
import { ContactUsPage } from "../../pages/ContactUsPage";
import { AboutUsPage } from "../../pages/AboutUsPage";
import { ROUTES } from "../../constants/app";

// AppRoutes contains just the route definitions
const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth routes - outside main layout */}
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />

      {/* Editor page - custom layout with footer but no header */}
      <Route
        path={ROUTES.EDITOR}
        element={
          <EditorLayout>
            <EditorPage />
          </EditorLayout>
        }
      />

      <Route
        path={ROUTES.HOME}
        element={
          <Layout>
            <Outlet />
          </Layout>
        }
      >
        <Route index element={<HomePage />} />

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

        {/* Contact Us page */}
        <Route path={ROUTES.CONTACT} element={<ContactUsPage />} />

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

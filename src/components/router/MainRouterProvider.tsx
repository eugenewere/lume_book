import { Route, Routes, Outlet } from "react-router-dom";
import { Layout } from "../layout/Layout";
import { EditorLayout } from "../layout/EditorLayout";
import { ProtectedRoute } from "../layout/ProtectedRoute";
import { HomePage } from "../../pages/HomePage";
import { NotFoundPage } from "../../pages/NotFoundPage";
import { TestPage } from "../../pages/TestPage";
import { LoginPage } from "../../pages/LoginPage";
import { EditorPage } from "../../pages/EditorPage";
import { OrderCompletePage } from "../../pages/OrderCompletePage";
import { RoutesWrapper } from "./RouterWrapper/RouterWrapper";

// AppRoutes contains just the route definitions
const AppRoutes = () => {
  return (
    <Routes>
      {/* Auth routes - outside main layout */}
      <Route path="login" element={<LoginPage />} />

      {/* Editor page - custom layout with footer but no header */}
      <Route
        path="editor"
        element={
          <EditorLayout>
            <EditorPage />
          </EditorLayout>
        }
      />

      <Route
        path="/"
        element={
          <Layout>
            <Outlet />
          </Layout>
        }
      >
        <Route index element={<HomePage />} />

        {/* Order complete page */}
        <Route path="order-complete" element={<OrderCompletePage />} />

        {/* Test page for Tailwind */}
        <Route path="test" element={<TestPage />} />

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

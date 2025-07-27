import socketIOService from "./socketIO/socketIOService";
import { useEffect } from "react";
import { MainRouterProvider } from "./components/router/MainRouterProvider";
import { reportWebVitals } from "./utils/webVitals";
import { useRefreshToken } from "./hooks/useRefreshToken";
import { useAppDispatch } from "./store";
import { appConfigActions } from "./store/appConfig/appConfig.actions";
import { ToastContainer } from "./components/ui/ToastContainer";
import { StagewiseToolbar } from "@stagewise/toolbar-react";
import { ReactPlugin } from "@stagewise-plugins/react";
import { useSelector } from "react-redux";
import { authSelectors } from "./store/auth/auth.selectors";
import { useGuestFlowRestoration } from "./hooks/useGuestFlowRestoration";

import "./i18n/i18n";
import "@stripe/stripe-js";

function App() {
  const dispatch = useAppDispatch();
  const userId = useSelector(authSelectors.userId);

  useEffect(() => {
    reportWebVitals();
    dispatch(appConfigActions.initialAppConfigThunk());

    return () => {
      socketIOService.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!userId) return;
    socketIOService.identifyUser(userId);
  }, [userId]);

  useRefreshToken();
  useGuestFlowRestoration();

  return (
    <>
      {/* {import.meta.env.DEV && (
        <StagewiseToolbar
          enabled={true}
          config={{
            plugins: [ReactPlugin],
          }}
        />
      )} */}
      <MainRouterProvider />
      <ToastContainer />
    </>
  );
}

export default App;

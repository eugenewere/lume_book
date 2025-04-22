import socketIOService from "./socketIO/socketIOService";
import { useEffect } from "react";
import { MainRouterProvider } from "./components/router/MainRouterProvider";
import { reportWebVitals } from "./utils/webVitals";
import { useRefreshToken } from "./hooks/useRefreshToken";
import { useAppDispatch } from "./store";
import { appConfigActions } from "./store/appConfig/appConfig.actions";
import { ToastContainer } from "./components/ui/ToastContainer";

import "./i18n/i18n";
import "@stripe/stripe-js";
import { useSelector } from "react-redux";
import { authSelectors } from "./store/auth/auth.selectors";

function App() {
  const dispatch = useAppDispatch();
  const user = useSelector(authSelectors.selectUser);

  useEffect(() => {
    reportWebVitals();
    dispatch(appConfigActions.initialAppConfigThunk());

    return () => {
      socketIOService.disconnect();
    };
  }, []);

  // Identify user to socket server when app initializes
  useEffect(() => {
    if (!user || !user.appUserId) return;
    socketIOService.identifyUser(user.appUserId);
  }, [user]);

  useRefreshToken();
  return (
    <>
      <MainRouterProvider />
      <ToastContainer />
    </>
  );
}

export default App;

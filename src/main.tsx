import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import store from "./store/index.ts";
import { HelmetProvider } from "react-helmet-async";
import { GlobalLoader } from "./components/features/GlobalLoader/GlobalLoader.tsx";

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <HelmetProvider>
      <App />
      <GlobalLoader />
    </HelmetProvider>
  </Provider>
);

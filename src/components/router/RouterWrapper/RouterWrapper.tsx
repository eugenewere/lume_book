import { ReactNode } from "react";
import { ErrorBoundary } from "../../ui/ErrorBoundary";
import { BrowserRouter } from "react-router-dom";
import { FlowsContainer } from "../FlowsContainer";
import { ScrollToTop } from "../ScrollToTop";
import { DrawerContainer } from "../DrawerContainers";

interface RoutesWrapperProps {
  children: ReactNode;
}

export const RoutesWrapper = ({ children }: RoutesWrapperProps) => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ScrollToTop />
        {children}
        <FlowsContainer />
        <DrawerContainer />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

import { ReactNode } from "react";
import { ErrorBoundary } from "../../ui/ErrorBoundary";
import { BrowserRouter } from "react-router-dom";
import { FlowsContainer } from "../FlowsContainer";

interface RoutesWrapperProps {
  children: ReactNode;
}

export const RoutesWrapper = ({ children }: RoutesWrapperProps) => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        {children}
        <FlowsContainer />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

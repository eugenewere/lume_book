import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store/root.reducer";
import { StoryCreationFlow } from "../features/StoryCreation/StoryCreationFlow";

export const FlowsContainer: React.FC = () => {
  const bookCreationActive = useSelector<RootState, boolean>(
    (state) => state.flows.bookCreation.active
  );

  return <>{bookCreationActive && <StoryCreationFlow />}</>;
};

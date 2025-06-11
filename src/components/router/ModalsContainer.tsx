import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../store/root.reducer";
import { BeforeLeavingWarningModal } from "../ui/modals";

export const ModalsContainer: React.FC = () => {
  const isBeforeLeavingWarningModalOpen = useSelector<RootState, boolean>(
    (state) => state.modals.beforeLeavingWarningModalInfo.isOpen
  );

  return (
    <>{isBeforeLeavingWarningModalOpen && <BeforeLeavingWarningModal />}</>
  );
};

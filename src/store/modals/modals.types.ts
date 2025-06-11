export interface ModalsState {
  beforeLeavingWarningModalInfo: BeforeLeavingWarningModal;
}

export type BeforeLeavingWarningModal = {
  onConfirm?: () => void;
} & ModalsBase;

export type ModalsBase = {
  isOpen: boolean;
};

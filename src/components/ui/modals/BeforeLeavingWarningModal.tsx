import { AlertTriangle } from "lucide-react";
import { ModalBase } from "./ModalBase";
import { Button, H2 } from "../";
import { ModalsBase } from "../../../store/modals/modals.types";

type BeforeLeavingWarningModalProps = {
  onConfirm?: () => void;
  onClose?: () => void;
} & ModalsBase;

export const BeforeLeavingWarningModal = ({
  isOpen,
  onConfirm,
  onClose,
}: BeforeLeavingWarningModalProps) => {
  const handleConfirm = () => {
    onConfirm?.();
  };

  const handleClose = () => {
    onClose?.();
  };

  return (
    <ModalBase
      isOpen={isOpen}
      onClose={handleClose}
      maxWidth="max-w-md"
      height="h-auto"
    >
      <div className="p-6">
        {/* Warning Icon */}
        <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-amber-100 rounded-full">
          <AlertTriangle className="w-6 h-6 text-amber-600" />
        </div>

        {/* Title */}
        <div className="text-center mb-4">
          <H2 size="lg" weight="semibold" className="text-white mb-3">
            Are you sure you want to leave?
          </H2>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse sm:flex-row gap-3 mt-6">
          <Button
            variant="outline"
            size="md"
            colorScheme="neutral"
            fullWidth
            onClick={handleClose}
            className="border-gray-600 text-gray-300 hover:bg-gray-700 hover:border-gray-500"
          >
            Continue Working
          </Button>
          <Button
            variant="solid"
            size="md"
            colorScheme="danger"
            fullWidth
            onClick={handleConfirm}
          >
            Yes, Leave
          </Button>
        </div>
      </div>
    </ModalBase>
  );
};

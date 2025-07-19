import React from "react";
import { AlertTriangle } from "lucide-react";
import { Modal, ModalContent, ModalHeader, ModalBody, Button } from "../../ui";
import { Text } from "../../ui/atoms/Text/Text";
import { Heading } from "../../ui/atoms/Heading/Heading";

interface OrderCompletionConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isLoading?: boolean;
}

export const OrderCompletionConfirmDialog: React.FC<
  OrderCompletionConfirmDialogProps
> = ({ isOpen, onClose, onConfirm, isLoading = false }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md">
      <ModalContent className="bg-white dark:bg-gray-800">
        <ModalHeader className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-full">
              <AlertTriangle
                size={20}
                className="text-amber-600 dark:text-amber-400"
              />
            </div>
            <Heading
              as="h3"
              size="lg"
              weight="semibold"
              className="text-gray-900 dark:text-gray-100"
            >
              Complete Order?
            </Heading>
          </div>
        </ModalHeader>

        <ModalBody className="px-6 py-6">
          <div className="space-y-4">
            <Text
              as="p"
              className="text-gray-700 dark:text-gray-300 leading-relaxed"
            >
              Are you sure you want to complete this order? Once completed,{" "}
              <strong>no further editing will be available</strong> for this
              book.
            </Text>

            <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
              <Text
                as="p"
                size="sm"
                className="text-amber-800 dark:text-amber-200"
              >
                <strong>Important:</strong> Please make sure you have reviewed
                all pages and are satisfied with the content, as changes cannot
                be made after completion.
              </Text>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 mt-6">
            <Button
              onClick={onClose}
              variant="outline"
              colorScheme="secondary"
              size="md"
              className="px-6 py-2"
              disabled={isLoading}
            >
              Cancel
            </Button>

            <Button
              onClick={onConfirm}
              variant="solid"
              colorScheme="primary"
              size="md"
              className="px-6 py-2"
              isLoading={isLoading}
              disabled={isLoading}
            >
              Yes, Complete Order
            </Button>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

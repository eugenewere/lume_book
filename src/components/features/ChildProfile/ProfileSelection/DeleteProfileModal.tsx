import React from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Card,
} from "../../../ui";
import { ChildProfile } from "../../../../types/child/child.types";

interface DeleteProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ChildProfile | null;
  onConfirm: () => void;
}

export const DeleteProfileModal: React.FC<DeleteProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onConfirm,
}) => {
  if (!profile) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="sm"
      closeOnOverlayClick={true}
      closeOnEsc={true}
    >
      <ModalHeader onClose={onClose}>Delete Profile</ModalHeader>

      <ModalBody>
        <p className="text-gray-600 dark:text-gray-300 mb-4">
          Are you sure you want to delete this profile?
        </p>

        <Card variant="filled" className="mb-4">
          <div className="flex items-center p-3">
            <div className="h-12 w-12 overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-800 border-2 border-indigo-200 dark:border-indigo-700 mr-3">
              {profile.originalChildImageUrl ? (
                <img
                  src={profile.originalChildImageUrl}
                  alt={profile.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-xl font-medium text-indigo-600 dark:text-indigo-400">
                    {profile.name?.charAt(0) || "?"}
                  </span>
                </div>
              )}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">
                {profile.name}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {profile.age} years old
              </p>
            </div>
          </div>
        </Card>

        <p className="text-red-600 dark:text-red-400 text-sm">
          This action cannot be undone. All data associated with this profile
          will be permanently removed.
        </p>
      </ModalBody>

      <ModalFooter>
        <Button variant="ghost" onClick={onClose} colorScheme="neutral">
          Cancel
        </Button>
        <Button variant="solid" onClick={onConfirm} colorScheme="danger">
          Delete Profile
        </Button>
      </ModalFooter>
    </Modal>
  );
};

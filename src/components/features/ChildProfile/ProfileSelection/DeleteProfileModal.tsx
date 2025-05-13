import React from "react";
import { ModalBase } from "../../../ui/modals/ModalBase";
import { Button } from "../../../ui/Button";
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
    <ModalBase
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="max-w-md"
      height="auto"
    >
      <div className="p-6">
        <h2 className="text-xl font-semibold text-white mb-4">
          Delete Profile
        </h2>

        <div className="mb-6">
          <p className="text-gray-300 mb-2">
            Are you sure you want to delete this profile?
          </p>
          <div className="flex items-center p-3 bg-gray-800 rounded-lg">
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
              <p className="font-medium text-white">{profile.name}</p>
              <p className="text-sm text-gray-400">{profile.age} years old</p>
            </div>
          </div>
          <p className="text-red-400 text-sm mt-3">
            This action cannot be undone. All data associated with this profile
            will be permanently removed.
          </p>
        </div>

        <div className="flex justify-end space-x-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 focus-visible:ring-red-500"
          >
            Delete Profile
          </Button>
        </div>
      </div>
    </ModalBase>
  );
};

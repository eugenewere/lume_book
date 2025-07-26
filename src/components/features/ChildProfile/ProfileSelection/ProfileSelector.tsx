import React, { useState, useEffect, useCallback } from "react";
import { Button } from "../../../ui";
import { ChildProfile } from "../../../../types/child/child.types";
import { userApiService } from "../../../../services/http/user.service";
import { ProfileCard } from "./ProfileCard";
import { useSelector } from "react-redux";
import { flowsActions } from "../../../../store/flows/flows.actions";
import { flowsSelectors } from "../../../../store/flows/flows.selectors";
import { useAppDispatch } from "../../../../store";
import { DeleteProfileModal } from "./DeleteProfileModal";
import { BookCreationStepEnum } from "../../../../enums/bookCreationFlow.enum";

interface ProfileSelectorProps {
  onCreateNewProfileClick: () => void;
  onNavigateToNextStep: (step: BookCreationStepEnum) => void;
  onResetForm: () => void;
}

export const ProfileSelector: React.FC<ProfileSelectorProps> = ({
  onCreateNewProfileClick,
  onNavigateToNextStep,
  onResetForm,
}) => {
  const dispatch = useAppDispatch();
  const childProfile = useSelector(flowsSelectors.childProfile);
  const selectedStoryId = useSelector(flowsSelectors.selectedStoryId);
  const [profiles, setProfiles] = useState<ChildProfile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(
    null
  );
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [profileToDelete, setProfileToDelete] = useState<ChildProfile | null>(
    null
  );

  useEffect(() => {
    fetchProfiles();
  }, []);

  useEffect(() => {
    if (!childProfile?._id) return;

    // Update the specific profile in the local state if it exists
    setProfiles((prevProfiles) =>
      prevProfiles.map((profile) =>
        profile._id === childProfile._id ? childProfile : profile
      )
    );
  }, [childProfile]);

  const fetchProfiles = async () => {
    const response = await userApiService.getUserChildProfiles();

    if (!response.isSucceeded || !response.data) {
      return;
    }

    setSelectedProfileId(childProfile?._id || null);
    setProfiles(response.data);
  };

  const updateSelectedProfile = useCallback(
    (profileId: string) => {
      const selectedProfile = profiles.find(
        (profile) => profile._id === profileId
      );

      if (!selectedProfile) return;

      dispatch(flowsActions.setBookCreationChildProfile(selectedProfile));
    },
    [profiles]
  );

  const handleProfileSelect = useCallback(
    (profileId: string) => {
      setSelectedProfileId(profileId);
      updateSelectedProfile(profileId);
    },
    [updateSelectedProfile]
  );

  const handleConfirmSelection = useCallback(() => {
    if (!selectedProfileId) return;

    updateSelectedProfile(selectedProfileId);

    // Check if a story is already selected and skip STORY_SELECTION if so
    if (selectedStoryId) {
      onNavigateToNextStep &&
        onNavigateToNextStep(BookCreationStepEnum.STORY_PREVIEW);
    } else {
      onNavigateToNextStep &&
        onNavigateToNextStep(BookCreationStepEnum.STORY_SELECTION);
    }
  }, [
    selectedProfileId,
    onNavigateToNextStep,
    updateSelectedProfile,
    selectedStoryId,
  ]);

  const handleClearSelection = useCallback(() => {
    setSelectedProfileId(null);
    onCreateNewProfileClick();
  }, [onCreateNewProfileClick]);

  const handleDeleteClick = useCallback((profile: ChildProfile) => {
    setProfileToDelete(profile);
    setIsDeleteModalOpen(true);
  }, []);

  const handleDeleteModalClose = useCallback(() => {
    setIsDeleteModalOpen(false);
    setProfileToDelete(null);
  }, []);

  const handleDeleteConfirm = useCallback(async () => {
    if (!profileToDelete || !profileToDelete._id) return;

    await userApiService.removeUserChildProfile({
      childProfileId: profileToDelete._id,
    });

    setProfiles(
      profiles.filter((profile) => profile._id !== profileToDelete._id)
    );

    onResetForm();
    handleDeleteModalClose();
  }, [profileToDelete, handleDeleteModalClose, onResetForm]);

  if (profiles.length === 0) {
    return (
      <div className="w-full mb-4 p-4 text-gray-500 dark:text-gray-400">
        No saved profiles yet. Fill out the form below to create a new profile.
      </div>
    );
  }

  return (
    <div className="w-full">
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-300">
        Select an existing profile:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {profiles.map((profile) => (
          <div key={profile._id} className="group relative">
            <ProfileCard
              profile={profile}
              isSelected={selectedProfileId === profile._id}
              onClick={() => handleProfileSelect(profile._id || "")}
              onDeleteClick={handleDeleteClick}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        {selectedProfileId && (
          <Button
            type="button"
            variant="ghost"
            colorScheme="secondary"
            onClick={handleClearSelection}
            size="sm"
            className="text-xs sm:text-sm"
          >
            Clear Selection
          </Button>
        )}
        <Button
          type="button"
          variant="solid"
          colorScheme="primary"
          disabled={!selectedProfileId}
          onClick={handleConfirmSelection}
          size="sm"
          className="text-xs sm:text-sm"
        >
          Use Selected Profile
        </Button>
      </div>

      <DeleteProfileModal
        isOpen={isDeleteModalOpen}
        onClose={handleDeleteModalClose}
        profile={profileToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};

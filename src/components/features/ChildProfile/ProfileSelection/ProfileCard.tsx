import React, { useCallback } from "react";
import { ChildProfile } from "../../../../types/child/child.types";
import { CheckCircleIcon } from "../../../ui/icons";
import { Trash2 } from "lucide-react";
import { Image } from "../../../ui/images/Image";

interface ProfileCardProps {
  profile: ChildProfile;
  isSelected: boolean;
  onClick: () => void;
  onDeleteClick?: (childProfile: ChildProfile) => void;
  showTags?: boolean;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({
  profile,
  isSelected,
  onClick,
  onDeleteClick,
  showTags = false,
}) => {
  const handleDeleteClick = useCallback(() => {
    onDeleteClick && onDeleteClick(profile);
  }, [onDeleteClick, profile]);

  return (
    <div
      className={`group flex flex-col cursor-pointer items-center rounded-lg border p-3 transition-all duration-200 ${
        isSelected
          ? "border-indigo-500 bg-indigo-50 dark:border-indigo-400 dark:bg-indigo-900/20"
          : "border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700/20"
      }`}
      onClick={onClick}
    >
      <div className="relative w-full flex justify-center mb-2">
        <div className="h-16 w-16 overflow-hidden rounded-full bg-indigo-100 dark:bg-indigo-800 border-2 border-indigo-200 dark:border-indigo-700">
          {profile.originalChildImageUrl ? (
            <Image
              src={profile.originalChildImageUrl}
              alt={profile.name}
              className="h-full w-full object-cover"
              aspectRatio="1:1"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <span className="text-2xl font-medium text-indigo-600 dark:text-indigo-400">
                {profile.name?.charAt(0) || "?"}
              </span>
            </div>
          )}
        </div>
        {isSelected && (
          <div className="absolute top-0 right-0">
            <CheckCircleIcon className="w-6 h-6 text-indigo-500 dark:text-indigo-400" />
          </div>
        )}

        {onDeleteClick && (
          <div
            className="absolute top-0 right-0 p-1 bg-white dark:bg-gray-800 rounded-full shadow-sm sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
            onClick={handleDeleteClick}
          >
            <Trash2 className="w-4 h-4 text-red-500 hover:text-red-600" />
          </div>
        )}
      </div>

      <div className="text-center w-full">
        <p className="font-medium text-gray-900 dark:text-white truncate">
          {profile.name}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {profile.age} years old
        </p>
        {showTags && (
          <div className="mt-2 flex flex-wrap justify-center gap-1">
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-700 dark:text-indigo-200">
              {profile.hairColor} hair
            </span>
            <span className="inline-flex items-center rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-medium text-indigo-800 dark:bg-indigo-700 dark:text-indigo-200">
              {profile.eyeColor} eyes
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

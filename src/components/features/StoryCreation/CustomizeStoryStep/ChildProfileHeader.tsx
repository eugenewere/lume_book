import React from "react";
import { ChildProfile } from "../../../../types/child/child.types";

interface ChildProfileHeaderProps {
  childProfile: ChildProfile;
  uploadedImageSrc?: string;
}

export const ChildProfileHeader: React.FC<ChildProfileHeaderProps> = ({
  childProfile,
  uploadedImageSrc = "",
}) => {
  return (
    <div className="mb-6 flex items-center bg-slate-700/40 backdrop-blur-sm rounded-xl p-4 shadow-md border border-slate-600/30 w-full">
      <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-amber-300/70 mr-4">
        <img
          src={uploadedImageSrc}
          alt={`${childProfile.name}'s profile`}
          className="h-full w-full object-cover"
          onError={(e) => console.error("Error displaying customize image:", e)}
        />
      </div>
      <div>
        <p className="text-white text-sm mb-1">Creating a story for:</p>
        <p className="text-amber-300 font-semibold">
          {childProfile.name}, {childProfile.age} years old
        </p>
      </div>
    </div>
  );
};

import React from "react";
import { Card, CardBody } from "../../../../components/ui";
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
    <Card
      variant="filled"
      className="bg-slate-700/40 backdrop-blur-sm border-slate-600/30 w-full mb-6"
    >
      <CardBody className="flex flex-col sm:flex-row items-center p-4 gap-4">
        <div className="h-16 w-16 overflow-hidden rounded-full border-2 border-amber-300/70">
          <img
            src={uploadedImageSrc}
            alt={`${childProfile.name}'s profile`}
            className="h-full w-full object-cover"
            onError={(e) =>
              console.error("Error displaying customize image:", e)
            }
          />
        </div>
        <div className="text-center sm:text-left">
          <p className="text-white text-sm mb-1">Creating a story for:</p>
          <p className="text-amber-300 font-semibold">
            {childProfile.name}, {childProfile.age} years old
          </p>
        </div>
      </CardBody>
    </Card>
  );
};

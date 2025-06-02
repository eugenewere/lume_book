import React from "react";
import { ExternalLink } from "../../ui/icons";
import { Button, Image } from "../../ui";

interface ProfileImageOverlayProps {
  childImageUrl: string;
}

export const ProfileImageOverlay: React.FC<ProfileImageOverlayProps> = ({
  childImageUrl,
}) => {
  return (
    <div className="absolute -top-3 -right-3 md:-right-5 z-10">
      <div className="relative group">
        <div className="h-16 w-16 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-lg">
          <Image
            src={childImageUrl}
            alt="Original uploaded photo"
            className="h-full w-full object-cover rounded-full"
          />
        </div>
        <Button
          variant="solid"
          colorScheme="primary"
          size="xs"
          isRound
          className="absolute -bottom-1 -right-1 h-6 w-6 p-0"
          onClick={() => window.open(childImageUrl, "_blank")}
          title="View original photo"
          aria-label="View original photo"
        >
          <ExternalLink className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
};

import { cn } from "../../../utils/cn";

// Helper function to get initials from name
const getInitials = (name: string): string => {
  return name
    .split(" ")
    .map((part) => part.charAt(0))
    .join("")
    .toUpperCase()
    .substring(0, 2);
};

// Helper function to generate consistent color based on name
const getAvatarColor = (name: string): string => {
  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-yellow-500",
    "bg-indigo-500",
    "bg-red-500",
    "bg-teal-500",
  ];

  // Simple hash function to pick a color based on name
  const hash = name
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return colors[hash % colors.length];
};

interface AvatarProps {
  name: string;
  imageUrl?: string;
}

export const Avatar = ({ name, imageUrl }: AvatarProps) => {
  if (imageUrl) {
    return (
      <div className="h-10 w-10 rounded-full overflow-hidden">
        <img
          src={imageUrl}
          alt={name}
          className="h-full w-full object-cover"
          onError={(e) => {
            // Hide broken image and show fallback
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement?.classList.add(getAvatarColor(name));
            e.currentTarget.parentElement!.setAttribute(
              "data-initials",
              getInitials(name)
            );
          }}
        />
      </div>
    );
  }

  // Initials fallback
  return (
    <div
      className={cn(
        "h-10 w-10 rounded-full flex items-center justify-center text-white font-medium",
        getAvatarColor(name)
      )}
    >
      {getInitials(name)}
    </div>
  );
};

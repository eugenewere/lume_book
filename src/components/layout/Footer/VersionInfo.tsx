import React from "react";

export const VersionInfo: React.FC = () => {
  const version = import.meta.env.VITE_APP_VERSION;

  return (
    <div className="flex justify-center">
      <div className="text-sm text-gray-400">
        <span>v{version || "1.0.0"}</span>
      </div>
    </div>
  );
};

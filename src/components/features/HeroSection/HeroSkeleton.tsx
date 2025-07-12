import { FC } from "react";
import { Skeleton } from "../../ui";

export const HeroSkeleton: FC = () => {
  return (
    <div className="relative w-full h-full">
      {/* Animated gradient background matching hero aesthetics */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black">
        {/* Subtle floating elements for visual interest */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-primary-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/3 right-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-2000" />
        </div>
      </div>

      {/* Main skeleton overlay */}
      <Skeleton
        variant="rectangular"
        aspectRatio="16:9"
        animation="wave"
        className="absolute inset-0 w-full h-full bg-gradient-to-r from-slate-700/20 via-slate-600/20 to-slate-700/20"
      />

      {/* Bottom gradient overlay - same as final design */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0) 50%, rgb(0, 0, 0) 95%)",
        }}
      />
    </div>
  );
};

import { FC, useCallback } from "react";
import { useSelector } from "react-redux";
import i18next from "i18next";
import { Carousel } from "../../ui/Carousel";
import { Button, H1, Paragraph, Image } from "../../ui";
import { ArrowLeft } from "../../ui/icons";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { useSkeletonLoader } from "../../../hooks/useSkeletonLoader";
import { HeroSkeleton } from "./HeroSkeleton";

export interface HeroSectionProps {
  onCreateBook?: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({ onCreateBook }) => {
  const heroImages = useSelector(appConfigSelectors.heroImages);
  const isRtl = i18next.dir() === "rtl";

  const { showSkeleton } = useSkeletonLoader({
    images: heroImages,
  });

  const renderContent = useCallback(() => {
    if (showSkeleton) {
      return <HeroSkeleton />;
    }

    // Show actual carousel when images are loaded (or after timeout/retries)
    return (
      <Carousel className="h-full w-full" showArrows={false}>
        {heroImages.map((image, index) => (
          <Image
            key={index}
            src={image}
            alt={`Hero image ${index + 1}`}
            className="w-full h-full object-cover object-center"
            aspectRatio="16:9"
            fallback="/images/hero/hero-fallback.jpg" // Image component handles errors
          />
        ))}
      </Carousel>
    );
  }, [showSkeleton, heroImages]);

  return (
    <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden">
      {renderContent()}

      {/* Bottom gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0) 50%, rgb(0, 0, 0) 95%)",
        }}
      />

      {/* Content Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent flex items-end">
        <div className="container mx-auto px-4 md:px-6 lg:px-12 text-white max-w-4xl pb-16 sm:pb-20 md:pb-24">
          <H1 size="2xl" weight="bold" className="mb-2 md:mb-3 text-shadow-lg">
            Make Your Child the Hero <br className="hidden sm:block" />
            <span className="text-primary-200">of Their Story</span>
          </H1>
          <Paragraph size="md" className="max-w-xl mb-4 md:mb-6 text-shadow">
            Create and personalize their bedtime story in minutes
          </Paragraph>
          <Button
            size="md"
            className="flex items-center text-sm sm:text-base relative overflow-hidden
                       bg-gradient-to-r from-primary-700 to-blue-700 
                       hover:from-primary-600 hover:to-blue-600 
                       backdrop-blur-sm border border-primary-600/30
                       shadow-lg shadow-primary-900/50 hover:shadow-primary-800/50
                       transform hover:scale-105 transition-all duration-300 ease-out
                       px-6 py-3 rounded-full font-semibold"
            onClick={onCreateBook}
            disabled={showSkeleton} // Disable button while skeleton is showing
          >
            <span className="relative z-10">Create My Book</span>
            <ArrowLeft
              className={`h-4 w-4 ml-2 rotate-180 relative z-10 ${
                isRtl ? "-rotate-180" : ""
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-blue-400/20 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </Button>
        </div>
      </div>
    </div>
  );
};

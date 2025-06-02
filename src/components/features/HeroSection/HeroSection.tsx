import { FC } from "react";
import i18next from "i18next";
import { Carousel } from "../../ui/Carousel";
import { Button, H1, Paragraph } from "../../ui";
import { ArrowLeft } from "../../ui/icons";

// Import hero images
import hero1 from "../../../assets/images/hero/1.png";
import hero2 from "../../../assets/images/hero/2.png";
import hero3 from "../../../assets/images/hero/3.png";
import hero4 from "../../../assets/images/hero/4.png";

export interface HeroSectionProps {
  onCreateBook?: () => void;
}

export const HeroSection: FC<HeroSectionProps> = ({ onCreateBook }) => {
  const heroImages = [hero1, hero2, hero3, hero4];
  const isRtl = i18next.dir() === "rtl";

  return (
    <div className="relative h-[600px] md:h-[700px] lg:h-[800px] w-full overflow-hidden">
      {/* Hero Carousel */}
      <Carousel className="h-full w-full" showArrows={false}>
        {heroImages.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`Hero image ${index + 1}`}
            className="w-full h-full object-cover object-center"
          />
        ))}
      </Carousel>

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
        <div className="container mx-auto px-4 md:px-6 lg:px-12 text-white max-w-5xl pb-20 sm:pb-24 md:pb-28 lg:pb-32">
          <H1 size="4xl" weight="extrabold" className="mb-2 md:mb-4">
            Make Your Child the Hero <br className="hidden sm:block" />
            <span className="text-primary-200">of Their Store</span>
          </H1>
          <Paragraph size="lg" className="max-w-2xl mb-4 md:mb-8">
            Create and personalize their bedtime story in minutes
          </Paragraph>
          <Button
            size="lg"
            className="flex items-center text-sm sm:text-base md:text-lg relative overflow-hidden
                       bg-gradient-to-r from-primary-700 to-blue-700 
                       hover:from-primary-600 hover:to-blue-600 
                       backdrop-blur-sm border border-primary-600/30
                       shadow-lg shadow-primary-900/50 hover:shadow-primary-800/50
                       transform hover:scale-105 transition-all duration-300 ease-out
                       px-8 py-4 rounded-full font-semibold"
            onClick={onCreateBook}
          >
            <span className="relative z-10">Create My Book</span>
            <ArrowLeft
              className={`h-4 w-4 sm:h-5 sm:w-5 ml-2 rotate-180 relative z-10 ${
                isRtl ? "-rotate-180" : ""
              }`}
            />
            {/* Subtle glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-blue-400/20 opacity-0 hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </Button>
        </div>
      </div>
    </div>
  );
};

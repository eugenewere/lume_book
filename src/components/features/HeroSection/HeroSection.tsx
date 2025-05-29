import { FC } from "react";
import i18next from "i18next";
import { Carousel } from "../../ui/Carousel";
import { Button } from "../../ui/Button";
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
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-2 md:mb-4">
            Make Your Child the Hero <br className="hidden sm:block" />
            <span className="text-primary-200">of Their Store</span>
          </h1>
          <p className="text-base sm:text-lg md:text-xl max-w-2xl mb-4 md:mb-8">
            Create and personalize their bedtime story in minutes
          </p>
          <Button
            size="lg"
            className="flex items-center text-sm sm:text-base md:text-lg bg-primary-500 hover:bg-primary-600"
            onClick={onCreateBook}
          >
            Create My Book
            <ArrowLeft
              className={`h-4 w-4 sm:h-5 sm:w-5 ml-2 rotate-180 ${
                isRtl ? "-rotate-180" : ""
              }`}
            />
          </Button>
        </div>
      </div>
    </div>
  );
};

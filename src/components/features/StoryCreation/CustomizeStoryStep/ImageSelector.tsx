import React, { useState, useMemo } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { Button, Image } from "../../../../components/ui";
import { cn } from "../../../../utils/cn";

interface ImageSelectorProps {
  generatedImages: string[];
  selectedImageIndex: number;
  onSelect: (index: number) => void;
}

export const ImageSelector: React.FC<ImageSelectorProps> = ({
  generatedImages,
  selectedImageIndex,
  onSelect,
}) => {
  const [currentPage, setCurrentPage] = useState(0);

  // Responsive items per page - 3 on desktop, 2 on mobile (reduced to make images bigger)
  const itemsPerPage = {
    mobile: 2,
    desktop: 3,
  };

  // Calculate pagination
  const totalPages = useMemo(() => {
    const desktopPages = Math.ceil(
      generatedImages.length / itemsPerPage.desktop
    );
    const mobilePages = Math.ceil(generatedImages.length / itemsPerPage.mobile);
    return { desktop: desktopPages, mobile: mobilePages };
  }, [generatedImages.length]);

  const shouldShowCarousel = generatedImages.length > itemsPerPage.desktop;

  // Get current page images
  const getCurrentPageImages = (isDesktop: boolean) => {
    const itemsCount = isDesktop ? itemsPerPage.desktop : itemsPerPage.mobile;
    const maxPages = isDesktop ? totalPages.desktop : totalPages.mobile;
    const safePage = Math.min(currentPage, maxPages - 1);
    const startIndex = safePage * itemsCount;
    const endIndex = Math.min(startIndex + itemsCount, generatedImages.length);

    return generatedImages.slice(startIndex, endIndex).map((image, index) => ({
      image,
      originalIndex: startIndex + index,
    }));
  };

  const handlePrevious = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1));
  };

  const handleNext = (isDesktop: boolean) => {
    const maxPages = isDesktop ? totalPages.desktop : totalPages.mobile;
    setCurrentPage((prev) => Math.min(maxPages - 1, prev + 1));
  };

  const renderImageGrid = (isDesktop: boolean) => {
    const pageImages = getCurrentPageImages(isDesktop);
    const maxPages = isDesktop ? totalPages.desktop : totalPages.mobile;

    return (
      <div className="relative px-8">
        {/* Navigation arrows for carousel mode */}
        {shouldShowCarousel && (
          <>
            <Button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              variant="solid"
              size="md"
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full",
                "bg-slate-800/80 hover:bg-slate-800 text-white shadow-xl",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                "transition-all duration-200 hover:shadow-2xl hover:scale-105"
              )}
              aria-label="Previous images"
            >
              <ChevronLeft size={24} />
            </Button>

            <Button
              onClick={() => handleNext(isDesktop)}
              disabled={currentPage >= maxPages - 1}
              variant="solid"
              size="md"
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 z-10 h-12 w-12 rounded-full",
                "bg-slate-800/80 hover:bg-slate-800 text-white shadow-xl",
                "disabled:opacity-40 disabled:cursor-not-allowed",
                "transition-all duration-200 hover:shadow-2xl hover:scale-105"
              )}
              aria-label="Next images"
            >
              <ChevronRight size={24} />
            </Button>
          </>
        )}

        {/* Images grid */}
        <div
          className={cn(
            "flex justify-center gap-4",
            isDesktop
              ? "max-w-2xl mx-auto" // Desktop: wider container
              : "max-w-lg mx-auto" // Mobile: smaller container
          )}
        >
          {pageImages.map(({ image, originalIndex }) => (
            <Button
              key={originalIndex}
              onClick={() => onSelect(originalIndex)}
              variant="ghost"
              className={cn(
                "relative rounded-xl overflow-hidden border-3 transition-all duration-300 p-0",
                "hover:shadow-xl transform-gpu",
                isDesktop
                  ? "h-32 w-24" // Desktop: much bigger size
                  : "h-28 w-20", // Mobile: bigger size
                selectedImageIndex === originalIndex
                  ? "border-amber-400 scale-105 shadow-2xl ring-2 ring-amber-200"
                  : "border-slate-300 hover:border-slate-400 hover:scale-102 shadow-lg"
              )}
              aria-label={`Select cover option ${originalIndex + 1}`}
            >
              <div className="w-full h-full">
                <Image
                  src={image}
                  alt={`Cover option ${originalIndex + 1}`}
                  className="w-full h-full rounded-lg"
                />
              </div>

              {/* Selection indicator */}
              {selectedImageIndex === originalIndex && (
                <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-2 shadow-lg border-2 border-white">
                  <Check size={16} className="text-white" />
                </div>
              )}

              {/* Overlay for better visual feedback */}
              <div
                className={cn(
                  "absolute inset-0 rounded-lg transition-all duration-300",
                  selectedImageIndex === originalIndex
                    ? "bg-amber-400/10"
                    : "bg-transparent hover:bg-slate-100/20"
                )}
              />
            </Button>
          ))}
        </div>

        {/* Page indicators for carousel mode */}
        {shouldShowCarousel && maxPages > 1 && (
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: maxPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index)}
                className={cn(
                  "h-3 rounded-full transition-all duration-300 cursor-pointer",
                  "hover:scale-110 focus:outline-none focus:ring-2 focus:ring-amber-300",
                  currentPage === index
                    ? "bg-amber-500 w-8 shadow-md"
                    : "bg-slate-300 hover:bg-slate-400 w-3"
                )}
                aria-label={`Go to page ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  // Reset current page when images change
  React.useEffect(() => {
    setCurrentPage(0);
  }, [generatedImages.length]);

  // Navigate to the page containing the selected image
  React.useEffect(() => {
    if (selectedImageIndex >= 0) {
      // Detect if we're on desktop or mobile based on window width
      const isDesktop = window.innerWidth >= 768; // md breakpoint
      const itemsCount = isDesktop ? itemsPerPage.desktop : itemsPerPage.mobile;
      const targetPage = Math.floor(selectedImageIndex / itemsCount);
      setCurrentPage(targetPage);
    }
  }, [selectedImageIndex]);

  if (generatedImages.length === 0) {
    return null;
  }

  return (
    <div className="mt-6">
      {/* Desktop version */}
      <div className="hidden md:block">{renderImageGrid(true)}</div>

      {/* Mobile version */}
      <div className="block md:hidden">{renderImageGrid(false)}</div>
    </div>
  );
};

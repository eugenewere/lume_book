import { FC, useState, useEffect, useRef } from "react";
import { cn } from "../../../utils/cn";
import { BookCard } from "./BookCard";
import { ChevronLeft, ChevronRight } from "../../ui/icons";
import { Button } from "../../ui";
import { BookTopicT } from "../../../models/bookTopic.model";

interface BookCarouselProps {
  topic: BookTopicT;
  autoSlide?: boolean;
  autoSlideInterval?: number;
  className?: string;
}

export const BookCarousel: FC<BookCarouselProps> = ({
  topic,
  autoSlide = true,
  autoSlideInterval = 5000,
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1); // Start with 1 to prevent layout issues
  const autoSlideTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Calculate how many books to show based on responsive design
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        // sm breakpoint
        setVisibleCount(1);
      } else if (width < 768) {
        // md breakpoint
        setVisibleCount(2);
      } else if (width < 1024) {
        // lg breakpoint
        setVisibleCount(3);
      } else {
        setVisibleCount(4);
      }
    };

    // Set initial value
    handleResize();

    // Update on resize
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const maxIndex = Math.max(0, topic.books.length - visibleCount);
  const showNavigation = topic.books.length > visibleCount;

  // Reset the auto slide timer
  const resetAutoSlideTimer = () => {
    if (!autoSlide || topic.books.length <= visibleCount) return;

    // Clear any existing timer
    if (autoSlideTimerRef.current) {
      clearInterval(autoSlideTimerRef.current);
      autoSlideTimerRef.current = null;
    }

    // Set up new timer
    autoSlideTimerRef.current = setInterval(() => {
      setActiveIndex((current) => {
        const nextIndex = current + 1;
        return nextIndex > maxIndex ? 0 : nextIndex;
      });
    }, autoSlideInterval);
  };

  // Initialize auto slide and handle cleanup
  useEffect(() => {
    resetAutoSlideTimer();

    // Cleanup function
    return () => {
      if (autoSlideTimerRef.current) {
        clearInterval(autoSlideTimerRef.current);
        autoSlideTimerRef.current = null;
      }
    };
  }, [
    autoSlide,
    autoSlideInterval,
    topic.books.length,
    maxIndex,
    visibleCount,
  ]);

  const prev = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
    resetAutoSlideTimer(); // Reset the auto slide timer when user navigates manually
  };

  const next = () => {
    setActiveIndex((current) => Math.min(maxIndex, current + 1));
    resetAutoSlideTimer(); // Reset the auto slide timer when user navigates manually
  };

  // No need for carousel if we have fewer books than visible count
  if (topic.books.length <= visibleCount) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
          className
        )}
      >
        {topic.books.map((book) => (
          <BookCard
            key={book.id}
            bookCatalogue={book}
            category={topic.category}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("relative group", className)}>
      {/* The carousel */}
      <div className="overflow-hidden px-12">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
          }}
        >
          {topic.books.map((book) => (
            <div
              key={book.id}
              className="flex-shrink-0 px-3 sm:px-2"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <BookCard bookCatalogue={book} category={topic.category} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      {showNavigation && (
        <>
          {/* Previous Button */}
          <Button
            onClick={prev}
            disabled={activeIndex === 0}
            variant="solid"
            size="sm"
            colorScheme="neutral"
            isRound
            className={cn(
              "absolute left-2 top-1/2 -translate-y-1/2 z-10",
              "bg-white/90 hover:bg-white text-gray-800 shadow-lg",
              "transition-all duration-300",
              "opacity-70 hover:opacity-100",
              activeIndex === 0
                ? "opacity-30 cursor-not-allowed"
                : "opacity-70 hover:opacity-100"
            )}
            aria-label="Previous books"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          {/* Next Button */}
          <Button
            onClick={next}
            disabled={activeIndex >= maxIndex}
            variant="solid"
            size="sm"
            colorScheme="neutral"
            isRound
            className={cn(
              "absolute right-2 top-1/2 -translate-y-1/2 z-10",
              "bg-white/90 hover:bg-white text-gray-800 shadow-lg",
              "transition-all duration-300",
              "opacity-70 hover:opacity-100",
              activeIndex >= maxIndex
                ? "opacity-30 cursor-not-allowed"
                : "opacity-70 hover:opacity-100"
            )}
            aria-label="Next books"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </>
      )}
    </div>
  );
};

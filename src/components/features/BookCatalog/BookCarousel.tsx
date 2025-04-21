import { FC, useState, useEffect } from "react";
import { cn } from "../../../utils/cn";
import { BookCard } from "./BookCard";
import { ChevronLeft, ChevronRight } from "../../ui/icons";
import { BookCatalogue } from "../../../models/bookCatalogue.model";

interface BookCarouselProps {
  books: BookCatalogue[];
  autoSlide?: boolean;
  autoSlideInterval?: number;
  className?: string;
}

export const BookCarousel: FC<BookCarouselProps> = ({
  books,
  autoSlide = true,
  autoSlideInterval = 5000,
  className,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(4);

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

  const maxIndex = Math.max(0, books.length - visibleCount);

  const prev = () => {
    setActiveIndex((current) => Math.max(0, current - 1));
  };

  const next = () => {
    setActiveIndex((current) => Math.min(maxIndex, current + 1));
  };

  // Auto slide effect
  useEffect(() => {
    if (!autoSlide || books.length <= visibleCount) return;

    const slideInterval = setInterval(() => {
      setActiveIndex((current) => {
        const nextIndex = current + 1;
        return nextIndex > maxIndex ? 0 : nextIndex;
      });
    }, autoSlideInterval);

    return () => clearInterval(slideInterval);
  }, [autoSlide, autoSlideInterval, books.length, maxIndex, visibleCount]);

  // No need for carousel if we have fewer books than visible count
  if (books.length <= visibleCount) {
    return (
      <div
        className={cn(
          "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4",
          className
        )}
      >
        {books.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("relative", className)}>
      {/* The carousel */}
      <div className="overflow-hidden px-2">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${activeIndex * (100 / visibleCount)}%)`,
          }}
        >
          {books.map((book) => (
            <div
              key={book.id}
              className="flex-shrink-0 px-2"
              style={{ width: `${100 / visibleCount}%` }}
            >
              <BookCard {...book} />
            </div>
          ))}
        </div>
      </div>

      {/* Navigation arrows */}
      <div className="absolute inset-0 flex items-center justify-between pointer-events-none">
        <button
          onClick={prev}
          disabled={activeIndex === 0}
          className={cn(
            "rounded-full bg-white/80 p-2 text-gray-800 shadow hover:bg-white pointer-events-auto ml-2",
            activeIndex === 0
              ? "opacity-50 cursor-not-allowed"
              : "opacity-100 cursor-pointer"
          )}
        >
          <ChevronLeft />
        </button>
        <button
          onClick={next}
          disabled={activeIndex >= maxIndex}
          className={cn(
            "rounded-full bg-white/80 p-2 text-gray-800 shadow hover:bg-white pointer-events-auto mr-2",
            activeIndex >= maxIndex
              ? "opacity-50 cursor-not-allowed"
              : "opacity-100 cursor-pointer"
          )}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
};

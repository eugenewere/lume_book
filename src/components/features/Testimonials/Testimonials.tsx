import { useState, useEffect } from "react";
import { TestimonialProps } from "./types";
import { TestimonialCard } from "./TestimonialCard";
import { cn } from "../../../utils/cn";

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const testimonials: TestimonialProps[] = [
    {
      author: "Sarah J.",
      role: "Mother of two",
      content:
        "OMG! My kids can't put these books down! They keep saying 'One more chapter, pleease!' Best bedtime ever! ❤️",
      time: "9:41 AM",
    },
    {
      author: "Mike C.",
      role: "Father",
      content:
        "My daughter's face lit up like a Christmas tree when she saw herself in the book!",
      time: "11:15 AM",
    },
    {
      author: "Emma D.",
      role: "Mother of three",
      content:
        "Finally found something that gets all my kids excited about reading!",
      time: "2:30 PM",
    },
    {
      author: "Robert T.",
      role: "Grandfather",
      content:
        "These books are pure magic! Sent one to each grandkid and now our calls are all about their stories!",
      time: "4:20 PM",
    },
    {
      author: "James P.",
      role: "Uncle",
      content:
        "Best uncle award goes to... ME! These books are my go-to gift now.",
      time: "6:18 PM",
    },
    {
      author: "Lisa M.",
      role: "Mother of one",
      content:
        "Creating the book together with my kid is true quality time. The process is just as fun as the bedtime story itself! ⭐️",
      time: "7:50 PM",
    },
  ];

  // Duration of the transition animation
  const transitionDuration = 400;

  // Auto-rotate testimonials every 5 seconds unless paused
  useEffect(() => {
    if (isPaused || isTransitioning) return;

    const interval = setInterval(() => {
      handleNavigation((activeIndex + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, isTransitioning, activeIndex, testimonials.length]);

  // Handle navigation with transition state
  const handleNavigation = (newIndex: number) => {
    if (isTransitioning || newIndex === activeIndex) return;

    setIsTransitioning(true);
    setActiveIndex(newIndex);

    // Reset transition state after animation completes
    setTimeout(() => {
      setIsTransitioning(false);
    }, transitionDuration);
  };

  // Go to next testimonial
  const goToNext = () => {
    handleNavigation((activeIndex + 1) % testimonials.length);
  };

  // Go to previous testimonial
  const goToPrev = () => {
    handleNavigation(
      (activeIndex - 1 + testimonials.length) % testimonials.length
    );
  };

  // Go to specific testimonial
  const goToTestimonial = (index: number) => {
    handleNavigation(index);
  };

  // Get the 3 consecutive testimonials to display on desktop
  const getDesktopTestimonials = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      const index = (activeIndex + i) % testimonials.length;
      result.push({ index, testimonial: testimonials[index] });
    }
    return result;
  };

  return (
    <section className="py-16 bg-zinc-950 relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            <span className="text-white">Made with </span>
            <span className="text-primary-600">Love</span>
            <span className="text-white">, Loved by Many</span>
          </h2>
        </div>

        {/* Desktop view with visible cards */}
        <div className="hidden md:block">
          <div className="max-w-6xl mx-auto relative">
            <div className="grid grid-cols-3 gap-6">
              {/* Show active testimonial and next two */}
              {getDesktopTestimonials().map(({ index, testimonial }, i) => (
                <div
                  key={`${index}-${i}`}
                  className={cn(
                    "h-full transition-opacity duration-400 ease-in-out",
                    isTransitioning ? "opacity-0" : "opacity-100"
                  )}
                  style={{
                    transitionDelay: isTransitioning ? `${i * 75}ms` : "0ms",
                    transitionDuration: `${transitionDuration}ms`,
                  }}
                >
                  <TestimonialCard testimonial={testimonial} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile view with single card */}
        <div className="md:hidden">
          <div className="max-w-sm mx-auto">
            <div
              className={cn(
                "transition-all duration-400 ease-in-out",
                isTransitioning
                  ? "opacity-0 transform translate-y-4"
                  : "opacity-100 transform translate-y-0"
              )}
              style={{ transitionDuration: `${transitionDuration}ms` }}
            >
              <TestimonialCard testimonial={testimonials[activeIndex]} />
            </div>
          </div>
        </div>

        {/* Navigation dots */}
        <div className="mt-10 flex justify-center items-center">
          <button
            onClick={goToPrev}
            disabled={isTransitioning}
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 mx-2 hover:bg-gray-800 transition-colors",
              isTransitioning && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Previous testimonial"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>

          <div
            className="flex items-center space-x-2"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goToTestimonial(i)}
                disabled={isTransitioning}
                className={cn(
                  "w-2 h-2 rounded-full transition-all",
                  activeIndex === i ? "bg-primary-600 w-4" : "bg-gray-700",
                  isTransitioning && "cursor-not-allowed"
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={goToNext}
            disabled={isTransitioning}
            className={cn(
              "w-10 h-10 flex items-center justify-center rounded-full border border-gray-700 text-gray-400 mx-2 hover:bg-gray-800 transition-colors",
              isTransitioning && "opacity-50 cursor-not-allowed"
            )}
            aria-label="Next testimonial"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

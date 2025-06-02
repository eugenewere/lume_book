import { useState, useEffect } from "react";
import { TestimonialProps } from "./types";
import { TestimonialCard } from "./TestimonialCard";
import { cn } from "../../../utils/cn";
import { Button, H2, Paragraph } from "../../ui";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      author: "Mike C.",
      role: "Father",
      content:
        "My daughter's face lit up like a Christmas tree when she saw herself in the book! The AI-generated illustrations are absolutely stunning.",
      time: "11:15 AM",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      author: "Emma D.",
      role: "Mother of three",
      content:
        "Finally found something that gets all my kids excited about reading! Each child has their own personalized story.",
      time: "2:30 PM",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      author: "Robert T.",
      role: "Grandfather",
      content:
        "These books are pure magic! Sent one to each grandkid and now our calls are all about their stories! Technology at its finest.",
      time: "4:20 PM",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      author: "James P.",
      role: "Uncle",
      content:
        "Best uncle award goes to... ME! These books are my go-to gift now. The kids love seeing themselves as the main character.",
      time: "6:18 PM",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
    {
      author: "Lisa M.",
      role: "Mother of one",
      content:
        "Creating the book together with my kid is true quality time. The process is just as fun as the bedtime story itself! ⭐️",
      time: "7:50 PM",
      rating: 5,
      avatar:
        "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80",
    },
  ];

  // Duration of the transition animation
  const transitionDuration = 500;

  // Auto-rotate testimonials every 5 seconds unless paused
  useEffect(() => {
    if (isPaused || isTransitioning) return;

    const interval = setInterval(() => {
      handleNavigation((activeIndex + 1) % testimonials.length);
    }, 6000); // Increased to 6 seconds for better readability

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
    <section className="relative py-24 overflow-hidden">
      {/* Enhanced background with animated elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-zinc-950 to-black">
        {/* Floating orbs */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/6 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl animate-pulse delay-0"></div>
          <div className="absolute bottom-1/3 right-1/5 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>

        {/* Geometric pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:32px_32px]"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Enhanced section header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-pink-500/10 border border-primary-500/20 mb-8">
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-primary-400 to-pink-400 animate-pulse"></div>
            <span className="text-sm font-medium text-primary-300">
              Real stories from happy families
            </span>
          </div>

          <H2
            size="4xl"
            weight="bold"
            align="center"
            className="mb-6 leading-tight"
          >
            <span className="text-white">Made with </span>
            <span className="bg-gradient-to-r from-primary-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-pulse">
              Love
            </span>
            <span className="text-white">, Loved by </span>
            <span className="bg-gradient-to-r from-blue-200 via-cyan-200 to-teal-200 bg-clip-text text-transparent">
              Many
            </span>
          </H2>

          <Paragraph
            size="lg"
            variant="muted"
            align="center"
            className="max-w-3xl mx-auto leading-relaxed"
          >
            Join thousands of families who have transformed bedtime stories into
            magical adventures where their children become the heroes of their
            own tales.
          </Paragraph>

          {/* Trust indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-8 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></div>
              <span>5,000+ Happy Families</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse delay-300"></div>
              <span>4.9★ Average Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse delay-700"></div>
              <span>50,000+ Books Created</span>
            </div>
          </div>
        </div>

        {/* Desktop view with enhanced 3D cards */}
        <div className="hidden md:block">
          <div className="max-w-7xl mx-auto relative">
            <div className="grid grid-cols-3 gap-8 lg:gap-12">
              {getDesktopTestimonials().map(({ index, testimonial }, i) => (
                <div
                  key={`${index}-${i}`}
                  className={cn(
                    "h-full transition-all duration-500 ease-out transform",
                    isTransitioning
                      ? "opacity-0 scale-95 translate-y-4"
                      : "opacity-100 scale-100 translate-y-0",
                    i === 1 ? "md:scale-105 md:-translate-y-4" : "", // Center card emphasis
                    i === 0 ? "md:rotate-1" : i === 2 ? "md:-rotate-1" : "" // Subtle rotation
                  )}
                  style={{
                    transitionDelay: isTransitioning ? `${i * 100}ms` : "0ms",
                  }}
                >
                  <TestimonialCard
                    testimonial={testimonial}
                    isCenter={i === 1}
                    index={i}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced mobile view */}
        <div className="md:hidden">
          <div className="max-w-lg mx-auto">
            <div
              className={cn(
                "transition-all duration-500 ease-out transform",
                isTransitioning
                  ? "opacity-0 scale-95 translate-y-8"
                  : "opacity-100 scale-100 translate-y-0"
              )}
            >
              <TestimonialCard
                testimonial={testimonials[activeIndex]}
                isCenter={true}
                index={0}
              />
            </div>
          </div>
        </div>

        {/* Enhanced navigation controls */}
        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-6">
          {/* Navigation arrows */}
          <div className="flex items-center gap-4">
            <Button
              onClick={goToPrev}
              disabled={isTransitioning}
              variant="outline"
              size="sm"
              className={cn(
                "group relative w-12 h-12 rounded-full transition-all duration-300",
                "bg-black/40 backdrop-blur-sm border-gray-700/50",
                "hover:bg-primary-500/20 hover:border-primary-500/50 hover:scale-110",
                "focus:ring-2 focus:ring-primary-500/50 focus:outline-none",
                isTransitioning && "opacity-50 cursor-not-allowed"
              )}
              aria-label="Previous testimonial"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <ChevronLeft className="h-5 w-5 text-gray-400 group-hover:text-primary-300 transition-colors" />
            </Button>

            <Button
              onClick={goToNext}
              disabled={isTransitioning}
              variant="outline"
              size="sm"
              className={cn(
                "group relative w-12 h-12 rounded-full transition-all duration-300",
                "bg-black/40 backdrop-blur-sm border-gray-700/50",
                "hover:bg-primary-500/20 hover:border-primary-500/50 hover:scale-110",
                "focus:ring-2 focus:ring-primary-500/50 focus:outline-none",
                isTransitioning && "opacity-50 cursor-not-allowed"
              )}
              aria-label="Next testimonial"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
            >
              <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-primary-300 transition-colors" />
            </Button>
          </div>

          {/* Enhanced pagination dots */}
          <div
            className="flex items-center gap-3"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goToTestimonial(i)}
                disabled={isTransitioning}
                className={cn(
                  "relative transition-all duration-300 focus:outline-none group",
                  isTransitioning && "cursor-not-allowed"
                )}
                aria-label={`Go to testimonial ${i + 1}`}
              >
                <div
                  className={cn(
                    "rounded-full transition-all duration-300",
                    activeIndex === i
                      ? "w-8 h-2 bg-gradient-to-r from-primary-400 to-pink-400"
                      : "w-2 h-2 bg-gray-600 hover:bg-gray-500 group-hover:scale-125"
                  )}
                />
                {activeIndex === i && (
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary-400/30 to-pink-400/30 blur-sm animate-pulse" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="mt-20 text-center">
          <Paragraph variant="muted" align="center" className="mb-6">
            Ready to create your own magical story?
          </Paragraph>
          <Button
            variant="solid"
            size="lg"
            className="bg-gradient-to-r from-primary-500 to-pink-500 hover:from-primary-600 hover:to-pink-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-primary-500/25 transform hover:scale-105 transition-all duration-300"
          >
            Start Creating Now
          </Button>
        </div>
      </div>
    </section>
  );
};

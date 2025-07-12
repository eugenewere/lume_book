import { useCallback, useState } from "react";
import { FAQItem } from "./FAQItem";
import { cn } from "../../../utils/cn";
import { Button, H2, H3, Paragraph } from "../../ui";
import { Helmet } from "react-helmet-async";
import { HelpCircle, MessageCircle, Sparkles, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../../constants/app.constants";

export interface FAQProps {
  title?: string;
  subtitle?: string;
  items: Array<{
    question: string;
    answer: string;
  }>;
  className?: string;
  categories?: Array<{
    name: string;
    label: string;
  }>;
  activeCategory?: string;
  onCategoryChange?: (category: string) => void;
}

export const FAQ = ({
  title = "FAQ",
  subtitle = "Your questions answered here.",
  items,
  className,
  categories,
  activeCategory,
  onCategoryChange,
}: FAQProps) => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleContactSupport = useCallback(() => {
    navigate(ROUTES.CONTACT);
  }, []);

  // Enhanced structured data for FAQ SEO
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      {/* Enhanced structured data for SEO */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(faqStructuredData)}
        </script>
        <meta
          name="description"
          content={`${title} - ${subtitle} Find answers to common questions about our AI-powered personalized children's books.`}
        />
        <meta
          property="og:title"
          content={`${title} - AI Children's Book Creator`}
        />
        <meta property="og:description" content={subtitle} />
      </Helmet>

      <section className={cn("relative py-24 overflow-hidden", className)}>
        {/* Enhanced animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-zinc-950 to-black">
          {/* Floating question mark shapes */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-1/6 left-1/6 w-64 h-64 bg-primary-500/20 rounded-full blur-3xl animate-pulse delay-0"></div>
            <div className="absolute bottom-1/4 right-1/5 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-purple-500/20 rounded-full blur-2xl animate-pulse delay-2000"></div>
            <div className="absolute top-3/4 right-1/6 w-56 h-56 bg-pink-500/15 rounded-full blur-2xl animate-pulse delay-3000"></div>
          </div>

          {/* Dynamic grid with question marks */}
          <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]"></div>

          {/* Subtle geometric overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(59,130,246,0.02)_25%,transparent_25%,transparent_75%,rgba(59,130,246,0.02)_75%),linear-gradient(-45deg,rgba(139,92,246,0.02)_25%,transparent_25%,transparent_75%,rgba(139,92,246,0.02)_75%)] bg-[length:60px_60px]"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
          {/* Enhanced header section */}
          <div className="text-center mb-20">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-blue-500/10 border border-primary-500/20 mb-8 backdrop-blur-sm">
              <HelpCircle className="w-4 h-4 text-primary-400 animate-pulse" />
              <span className="text-sm font-medium text-primary-300">
                Got Questions? We've Got Answers
              </span>
              <MessageCircle className="w-4 h-4 text-blue-400 animate-pulse delay-500" />
            </div>

            {/* Enhanced heading with gradient text */}
            <H2
              size="4xl"
              weight="bold"
              align="center"
              className="mb-6 leading-tight"
            >
              <span className="text-white">Frequently Asked </span>
              <span className="bg-gradient-to-r from-primary-200 via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Questions
              </span>
            </H2>

            <Paragraph
              size="lg"
              variant="muted"
              align="center"
              className="max-w-3xl mx-auto leading-relaxed"
            >
              Everything you need to know about creating magical, personalized
              books for your children. Can't find what you're looking for? Reach
              out to our friendly support team.
            </Paragraph>
          </div>

          {/* Enhanced categories with improved styling */}
          {categories && categories.length > 0 && (
            <div className="mb-16">
              <div className="flex flex-wrap justify-center gap-3 md:gap-4">
                {categories.map((category, index) => (
                  <Button
                    key={category.name}
                    onClick={() => onCategoryChange?.(category.name)}
                    variant={
                      activeCategory === category.name ? "solid" : "outline"
                    }
                    colorScheme="primary"
                    size="md"
                    className={cn(
                      "relative transition-all duration-300 transform",
                      "backdrop-blur-sm border border-gray-700/50",
                      activeCategory === category.name
                        ? "bg-gradient-to-r from-primary-600 to-blue-600 text-white shadow-lg shadow-primary-500/25 scale-105"
                        : "bg-black/20 text-gray-300 hover:bg-primary-500/10 hover:border-primary-500/50 hover:text-white hover:scale-105",
                      "animate-fade-in"
                    )}
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animationDuration: "400ms",
                      animationFillMode: "both",
                    }}
                  >
                    <span className="relative z-10">{category.label}</span>
                    {activeCategory === category.name && (
                      <div className="absolute inset-0 bg-gradient-to-r from-primary-400/20 to-blue-400/20 rounded-md blur-sm"></div>
                    )}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Enhanced FAQ container */}
          <div className="max-w-4xl mx-auto">
            {/* FAQ count and intro */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/40 backdrop-blur-sm border border-gray-700/30">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                <span className="text-sm text-gray-300">
                  {items.length} questions answered
                </span>
              </div>
            </div>

            {/* Enhanced FAQ items with staggered animation */}
            <div className="space-y-4">
              {items.map((item, index) => (
                <div
                  key={index}
                  className="animate-fade-in-up"
                  style={{
                    animationDelay: `${index * 100}ms`,
                    animationDuration: "500ms",
                    animationFillMode: "both",
                  }}
                >
                  <FAQItem
                    question={item.question}
                    answer={item.answer}
                    isOpen={openIndex === index}
                    onToggle={() => handleToggle(index)}
                  />
                </div>
              ))}
            </div>

            {/* Still have questions CTA */}
            <div className="mt-20 text-center">
              <div className="max-w-2xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary-500/5 to-blue-500/5 backdrop-blur-sm border border-gray-800/30">
                <MessageCircle className="w-12 h-12 mx-auto mb-4 text-primary-400" />
                <H3
                  size="xl"
                  weight="bold"
                  variant="default"
                  align="center"
                  className="mb-4"
                >
                  Still have questions?
                </H3>
                <Paragraph variant="muted" align="center" className="mb-6">
                  Our support team is here to help you create the perfect book
                  for your child.
                </Paragraph>
                <Button
                  onClick={handleContactSupport}
                  variant="solid"
                  colorScheme="primary"
                  size="lg"
                  className="bg-gradient-to-r from-primary-600 to-blue-600 hover:from-primary-500 hover:to-blue-500 text-white shadow-lg hover:shadow-primary-500/25 transform hover:scale-105 transition-all duration-300"
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

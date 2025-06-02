import { FC, useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { Helmet } from "react-helmet-async";
import { PricingTierType } from "../../../types/index.type";
import { PricingTier } from "./PricingTier";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";
import { H2, H3, H4, Paragraph } from "../../ui";
import { Star, Sparkles, Heart } from "lucide-react";

export const PricingTiers: FC = () => {
  const dispatch = useAppDispatch();
  const pricingTiers = useSelector(appConfigSelectors.pricingTiers);

  // If pricingTiers is undefined, provide default tiers based on the new tier types
  const tiersToDisplay = pricingTiers?.length
    ? pricingTiers
    : [
        {
          _id: "digital",
          type: "digital" as PricingTierType,
          title: "DIGITAL EDITION",
          price: "9.99",
          enabled: true,
        },
        {
          _id: "printed",
          type: "printed" as PricingTierType,
          title: "PRINTED EDITION",
          price: "24.99",
          enabled: true,
        },
      ];

  // If no pricing tiers are available, don't render anything
  if (tiersToDisplay.length === 0) {
    return null;
  }

  // Enhanced structured data for SEO with more detailed information
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Personalized AI Children's Books",
    description:
      "Custom AI-generated children's books featuring your child as the main character",
    category: "Children's Books",
    brand: {
      "@type": "Brand",
      name: "AI Children's Book Creator",
    },
    offers: tiersToDisplay
      .filter((tier) => tier.enabled !== false)
      .map((tier) => ({
        "@type": "Offer",
        name: tier.title,
        description:
          tier.type === "digital"
            ? "Instant digital download"
            : "Premium printed book with free shipping",
        price: tier.price,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: {
          "@type": "Organization",
          name: "AI Children's Book Creator",
        },
      })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "5000",
      bestRating: "5",
      worstRating: "1",
    },
  };

  const handleTierClick = useCallback((type: PricingTierType) => {
    dispatch(flowsActions.startBookCreation());
  }, []);

  return (
    <>
      {/* Enhanced structured data for SEO */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(pricingStructuredData)}
        </script>
        <meta
          name="description"
          content="Choose between digital or printed personalized AI children's books. Instant downloads or premium printed books with free worldwide shipping."
        />
        <meta
          property="og:title"
          content="Pricing - Personalized AI Children's Books"
        />
        <meta
          property="og:description"
          content="Transform your child into the hero of their own story with our AI-powered personalized books."
        />
      </Helmet>

      <section className="relative py-24 overflow-hidden">
        {/* Enhanced animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-zinc-950 to-black">
          {/* Floating geometric shapes */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/6 w-72 h-72 bg-primary-500/30 rounded-full blur-3xl animate-pulse delay-0"></div>
            <div className="absolute bottom-1/3 right-1/5 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-500/25 rounded-full blur-2xl animate-pulse delay-2000"></div>
            <div className="absolute top-3/4 left-1/4 w-48 h-48 bg-pink-500/15 rounded-full blur-2xl animate-pulse delay-3000"></div>
          </div>

          {/* Dynamic grid pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:50px_50px]"></div>

          {/* Radial overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.05),transparent_50%)]"></div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          {/* Enhanced section header */}
          <div className="text-center mb-20">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary-500/10 to-secondary-500/10 border border-primary-500/20 mb-8 backdrop-blur-sm">
              <Star className="w-4 h-4 text-yellow-400 animate-pulse" />
              <span className="text-sm font-medium text-primary-300">
                Choose Your Perfect Format
              </span>
              <Sparkles className="w-4 h-4 text-pink-400 animate-pulse delay-500" />
            </div>

            {/* Enhanced heading with gradient text */}
            <H2
              size="4xl"
              weight="bold"
              align="center"
              className="mb-6 leading-tight"
            >
              <span className="text-white">Transform </span>
              <span className="bg-gradient-to-r from-primary-200 via-blue-200 to-purple-200 bg-clip-text text-transparent">
                Stories
              </span>
              <span className="text-white"> into </span>
              <span className="bg-gradient-to-r from-pink-200 via-rose-200 to-orange-200 bg-clip-text text-transparent">
                Treasures
              </span>
            </H2>

            <Paragraph
              size="lg"
              variant="muted"
              align="center"
              className="max-w-3xl mx-auto leading-relaxed mb-8"
            >
              Choose between instant digital magic or beautifully crafted
              printed keepsakes. Either way, your child becomes the hero of
              their very own adventure.
            </Paragraph>

            {/* Trust indicators with icons */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400" />
                <span>Loved by 5,000+ families</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>4.9★ average rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-400" />
                <span>50,000+ books created</span>
              </div>
            </div>
          </div>

          {/* Enhanced pricing cards container */}
          <div className="relative max-w-6xl mx-auto">
            {/* Glow effect behind cards */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-transparent to-secondary-500/10 blur-3xl rounded-3xl"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative">
              {tiersToDisplay.map((tier, index) => (
                <div
                  key={tier._id}
                  className="animate-fade-in-up"
                  style={{
                    animationDelay: `${index * 200}ms`,
                    animationDuration: "600ms",
                    animationFillMode: "both",
                  }}
                >
                  <PricingTier tier={tier} onClick={handleTierClick} />
                </div>
              ))}
            </div>
          </div>

          {/* Additional value proposition */}
          <div className="mt-20 text-center">
            <div className="max-w-4xl mx-auto p-8 rounded-3xl bg-gradient-to-r from-primary-500/5 to-secondary-500/5 backdrop-blur-sm border border-gray-800/30">
              <H3
                size="xl"
                weight="bold"
                variant="default"
                align="center"
                className="mb-4"
              >
                Why Choose Our Personalized Books?
              </H3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-primary-500 to-blue-500 flex items-center justify-center">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <H4
                    weight="semibold"
                    variant="default"
                    align="center"
                    className="mb-2"
                  >
                    AI-Powered Magic
                  </H4>
                  <Paragraph size="sm" variant="muted" align="center">
                    Advanced AI creates stunning, personalized illustrations
                    featuring your child
                  </Paragraph>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <H4
                    weight="semibold"
                    variant="default"
                    align="center"
                    className="mb-2"
                  >
                    Made with Love
                  </H4>
                  <Paragraph size="sm" variant="muted" align="center">
                    Carefully crafted stories that inspire imagination and build
                    confidence
                  </Paragraph>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  <H4
                    weight="semibold"
                    variant="default"
                    align="center"
                    className="mb-2"
                  >
                    Premium Quality
                  </H4>
                  <Paragraph size="sm" variant="muted" align="center">
                    High-quality printing and materials that last for years of
                    reading pleasure
                  </Paragraph>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

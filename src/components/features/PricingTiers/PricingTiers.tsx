import { FC, useCallback, useEffect } from "react";
import { useSelector } from "react-redux";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { Helmet } from "react-helmet-async";
import { PricingTierType } from "../../../types/index.type";
import { PricingTier } from "./PricingTier";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";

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

  // Generate structured data for SEO
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    priceType: "https://schema.org/ListPrice",
    offers: tiersToDisplay
      .filter((tier) => tier.enabled !== false)
      .map((tier) => ({
        "@type": "Offer",
        name: tier.title,
        price: tier.price,
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      })),
  };

  const handleTierClick = useCallback((type: PricingTierType) => {
    dispatch(flowsActions.startBookCreation());
  }, []);

  return (
    <>
      {/* Structured data for SEO */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(pricingStructuredData)}
        </script>
      </Helmet>

      <section className="py-16 bg-gradient-to-b from-zinc-950 to-slate-900 relative">
        {/* Stars background effect */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(white,_rgba(255,255,255,0)_2px)] bg-[length:20px_20px]"></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">
              <span className="text-white">Choose Your </span>
              <span className="text-primary-200">Perfect</span>
              <span className="text-white"> Book Format</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
              Select the format that works best for you and start creating
              magical personalized stories for your little ones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {tiersToDisplay.map((tier) => (
              <PricingTier
                key={tier._id}
                tier={tier}
                onClick={handleTierClick}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

import { FC, useCallback } from "react";
import { useSelector } from "react-redux";
import { appConfigSelectors } from "../../../store/appConfig/appConfig.selectors";
import { Helmet } from "react-helmet-async";
import { PricingTier } from "./PricingTier";
import { useAppDispatch } from "../../../store";
import { flowsActions } from "../../../store/flows/flows.actions";

export const PricingTiers: FC = () => {
  const dispatch = useAppDispatch();
  const countryPricing = useSelector(appConfigSelectors.countryPricing);

  const handleTierClick = useCallback(() => {
    dispatch(flowsActions.startBookCreation());
  }, []);

  if (!countryPricing?.pricingTiers?.length) return null;

  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "PriceSpecification",
    priceType: "https://schema.org/ListPrice",
    offers: countryPricing.pricingTiers
      .filter((tier) => tier.enabled !== false)
      .map((tier) => ({
        "@type": "Offer",
        name: tier.title,
        price: tier.price,
        priceCurrency: countryPricing.currency,
        availability: "https://schema.org/InStock",
      })),
  };

  return (
    <>
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify(pricingStructuredData)}
        </script>
      </Helmet>

      <section
        className="py-16 bg-zinc-950 relative"
        aria-labelledby="pricing-heading"
        role="region"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(white,_rgba(255,255,255,0)_2px)] bg-[length:20px_20px]"></div>

        <div className="container mx-auto px-4 max-w-7xl relative z-10">
          <header className="text-center mb-16">
            <h2 id="pricing-heading" className="text-3xl md:text-4xl font-bold">
              <span className="text-white">Choose Your </span>
              <span className="text-primary-600">Perfect</span>
              <span className="text-white"> Book Format</span>
            </h2>
            <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-lg">
              Select the format that works best for you and start creating
              magical personalized stories for your little ones.
            </p>
          </header>

          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
            role="list"
            aria-label="Pricing options"
          >
            {countryPricing.pricingTiers.map((tier) => (
              <div key={tier._id} role="listitem">
                <PricingTier
                  tier={tier}
                  currency={countryPricing?.currency}
                  onClick={handleTierClick}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

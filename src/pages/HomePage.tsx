import { MetaTags } from "../components/seo/MetaTags";
import { HomeFAQ } from "../components/features/FAQ";
import { Testimonials } from "../components/features/Testimonials";
import { BookTopics } from "../components/features/BookTopics/BookTopics";
import { PricingTiers } from "../components/features/PricingTiers";
import { TrustBadges } from "../components/features/TrustBadges";
import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { HeroSection } from "../components/features/HeroSection/HeroSection";
import { flowsActions } from "../store/flows/flows.actions";

export const HomePage = () => {
  const dispatch = useDispatch();

  const handleCreateBook = useCallback(() => {
    dispatch(flowsActions.startBookCreation());
  }, []);

  return (
    <>
      <MetaTags />
      <HeroSection onCreateBook={handleCreateBook} />
      <TrustBadges />
      <BookTopics />
      <Testimonials />
      <PricingTiers />
      <HomeFAQ />

      {/* Gradient transition to footer */}
      <div
        className="w-full h-24 bg-gradient-to-b from-zinc-950 via-slate-900 to-black"
        aria-hidden="true"
      ></div>
    </>
  );
};

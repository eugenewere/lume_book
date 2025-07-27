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
import { useActiveOrderRedirect } from "../hooks/useActiveOrderRedirect";

export const HomePage = () => {
  const dispatch = useDispatch();
  const { redirectIfHasOrder } = useActiveOrderRedirect();

  const handleCreateBook = useCallback(() => {
    redirectIfHasOrder(() => {
      dispatch(flowsActions.startBookCreation());
    });
  }, [redirectIfHasOrder, dispatch]);

  return (
    <>
      <MetaTags />
      <HeroSection onCreateBook={handleCreateBook} />
      <TrustBadges />
      <BookTopics />
      <Testimonials />
      <PricingTiers />
      <HomeFAQ />
    </>
  );
};

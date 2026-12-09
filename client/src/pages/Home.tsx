import { usePageMeta } from "@/hooks/usePageMeta";
import { useScrollMemory } from "@/hooks/useScrollMemory";
import HeroSection from "@/components/HeroSection";
import {
  OneRuleSection,
  PillarsSection,
  JoiningSection,
  CultureSection,
  BuildingSection,
  NameSection,
} from "@/components/LandingSections";
import MovementSubscriptionSection from "@/components/MovementSubscriptionSection";
import ContactSection from "@/components/ContactSection";
import SocialFooter from "@/components/SocialFooter";
import BottomNavigation from "@/components/BottomNavigation";

export default function Home() {
  useScrollMemory();
  usePageMeta({
    title: "Vonguul - Community of Progress",
    description: "Vonguul is a new community created to support ourselves efficiently, with one rule: do not impose yourself onto others without their consent. Built on Administration, Technology, Education, Private Security, and Medicine.",
  });

  return (
    <div className="min-h-screen">
      <HeroSection />
      <OneRuleSection />
      <PillarsSection />
      <JoiningSection />
      <CultureSection />
      <BuildingSection />
      <MovementSubscriptionSection />
      <NameSection />
      <ContactSection />
      <SocialFooter />
      <BottomNavigation />
    </div>
  );
}

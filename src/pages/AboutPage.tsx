import { useTranslation } from "react-i18next";
import { PageHero } from "../components/sections/PageHero";
import { AboutSection } from "../components/sections/AboutSection";
import { ProcessSection } from "../components/sections/ProcessSection";
import { ExpertsSection } from "../components/sections/ExpertsSection";
import { PartnersStrip } from "../components/sections/PartnersStrip";
import { AwardsSection } from "../components/sections/AwardsSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";
import { JournalSection } from "../components/sections/JournalSection";

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t("aboutPage.heroTitle")}
        bgPoster="/about-hero.jpg"
        bgVideo="/about-hero.mp4"
        stylizeO={Boolean(t("aboutPage.heroO"))}
      />
      <AboutSection showPartners={false} />
      <ProcessSection />
      <ExpertsSection />
      <PartnersStrip standalone />
      <AwardsSection />
      <TestimonialsSection />
      <JournalSection />
    </>
  );
}

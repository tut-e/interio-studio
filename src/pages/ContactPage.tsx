import { useTranslation } from "react-i18next";
import { PageHero } from "../components/sections/PageHero";
import { ConsultationSection } from "../components/sections/ConsultationSection";
import { FaqSection } from "../components/sections/FaqSection";

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t("contactPage.heroTitle")}
        bgPoster="/contact-hero.jpg"
        bgVideo="/contact-hero.mp4"
        stylizeO
        showAvatars={false}
        badgeTitle={t("contactPage.badgeTitle")}
        ratingCaption={t("contactPage.badgeSubtitle")}
        fadeBorders
      />
      <ConsultationSection showHeader={false} />
      <FaqSection />
    </>
  );
}

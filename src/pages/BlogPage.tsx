import { useTranslation } from "react-i18next";
import { PageHero } from "../components/sections/PageHero";
import { BlogGridSection } from "../components/sections/BlogGridSection";
import { ExpertsSection } from "../components/sections/ExpertsSection";

export function BlogPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t("blogPage.heroTitle")}
        bgPoster="/blog-hero.jpg"
        bgVideo="/blog-hero.mp4"
        stylizeO
        showAvatars={false}
        ratingCaption={t("blogPage.ratingCaption")}
      />
      <BlogGridSection />
      <ExpertsSection />
    </>
  );
}

import { useTranslation } from "react-i18next";
import { PageHero } from "../components/sections/PageHero";
import { ProjectsGridSection } from "../components/sections/ProjectsGridSection";
import { ExpertsSection } from "../components/sections/ExpertsSection";
import { TestimonialsSection } from "../components/sections/TestimonialsSection";

export function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <>
      <PageHero
        title={t("projectsPage.heroTitle")}
        bgPoster="/projects-hero.jpg"
        bgVideo="/projects-hero.mp4"
        stylizeO
      />
      <ProjectsGridSection />
      <ExpertsSection />
      <TestimonialsSection />
    </>
  );
}

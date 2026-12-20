import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";

export interface BlogArticleItem {
  slug: string;
  date: string;
  title: string;
}

const BLOG_IMAGES = [
  "/journal/article-1.jpg",
  "/journal/article-2.jpg",
  "/journal/article-3.jpg",
  "/journal/article-4.jpg",
  "/journal/article-5.jpg",
  "/journal/article-6.jpg",
];

export function BlogGridSection() {
  const { t } = useTranslation();

  const articles = t("blogPage.articles", {
    returnObjects: true,
  }) as BlogArticleItem[];
  const safeArticles = Array.isArray(articles) ? articles : [];

  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#F5F5F5] text-[#111111] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {safeArticles.map((article, idx) => {
            const imgSrc = BLOG_IMAGES[idx % BLOG_IMAGES.length];

            return (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group bg-white rounded-[6px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300"
              >
                <Link to={`/blog/${article.slug}`} className="block">
                  {/* Квадратно-вертикальное фото статьи как на макете */}
                  <div className="w-full aspect-[4/4.2] overflow-hidden bg-zinc-200">
                    <img
                      src={imgSrc}
                      alt={article.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>

                  {/* Нижняя белая плашка с датой и заголовком */}
                  <div className="p-5 sm:p-6">
                    <div className="text-[10px] font-medium tracking-[0.08em] text-zinc-400 uppercase mb-2">
                      {article.date}
                    </div>
                    <h3 className="text-sm sm:text-base font-medium leading-snug tracking-[-0.01em] text-[#141414] group-hover:text-black">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

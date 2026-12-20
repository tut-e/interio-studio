import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { BLOG_POSTS, getBlogPostBySlug } from "../data/blogData";

const RECOMMENDED_ASPECTS = [
  "aspect-[4/4.9]",
  "aspect-[4/4.2]",
  "aspect-[4/2.75]",
];

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { t, i18n } = useTranslation();
  const isRu = !i18n.language?.startsWith("en");

  const post = getBlogPostBySlug(slug);
  const content = isRu ? post.ru : post.en;

  // 3 рекомендуемые статьи внизу
  const recommended = BLOG_POSTS.filter(
    (item) => item.slug !== post.slug,
  ).slice(0, 3);

  const authorBadge = (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative w-full border-y border-white/10 py-3.5 px-5 sm:px-6 flex items-center justify-center gap-3.5"
    >
      <span className="absolute top-1.5 left-4 text-[6px] leading-none text-white/35">
        ▪▪
      </span>

      <img
        src={post.authorAvatar}
        alt={content.authorName}
        className="w-7 h-7 rounded-full border border-white/20 object-cover shrink-0"
      />

      <div className="text-left">
        <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.06em] text-white uppercase leading-tight">
          {content.authorName}
        </div>
        <div className="text-[8.5px] tracking-[0.08em] text-white/60 uppercase mt-0.5 leading-tight">
          {content.date} <span className="mx-1 text-white/35">//</span>{" "}
          {content.category}
        </div>
      </div>

      <span className="absolute bottom-1.5 right-4 text-[6px] leading-none text-white/35">
        ▪▪
      </span>
    </motion.div>
  );

  return (
    <>
      {/* 1. Полноэкранный Hero статьи */}
      <section className="relative w-full min-h-screen bg-[#09090B] text-white px-4 sm:px-8 pb-10 sm:pb-16 lg:pb-20 flex flex-col justify-between overflow-hidden">
        <motion.div
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.52 }}
          transition={{ duration: 1.3, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img
            src={post.coverImg}
            alt={content.title}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-[#09090B]" />
        </motion.div>

        {/* Внешняя рамка контейнера */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 px-4 sm:px-8"
        >
          <div className="max-w-[1600px] h-full mx-auto border-x border-white/10" />
        </div>

        {/* Мобильная версия: заголовок сверху */}
        <div className="relative z-20 max-w-[1600px] w-full mx-auto pt-24 lg:hidden">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.08] uppercase text-white">
            {content.title}
          </h1>
        </div>

        {/* Мобильная версия: карточка автора снизу */}
        <div className="relative z-20 max-w-[1600px] w-full mx-auto mt-auto lg:hidden">
          {authorBadge}
        </div>

        {/* Десктопная сетка линий сверху до карточки автора */}
        <div className="hidden lg:flex relative z-20 max-w-[1600px] w-full mx-auto flex-1">
          <div className="flex-1 border-r border-white/10" />
          <div className="w-[440px] xl:w-[480px] flex flex-col justify-end pt-28">
            {authorBadge}
          </div>
          <div className="flex-1 border-l border-white/10" />
        </div>

        {/* Десктопный крупный заголовок статьи */}
        <div className="hidden lg:block relative z-20 max-w-[1600px] w-full mx-auto pt-10 px-4 sm:px-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl xl:text-[68px] font-semibold tracking-[-0.025em] leading-[1.05] uppercase text-white max-w-[1050px]"
          >
            {content.title}
          </motion.h1>
        </div>
      </section>

      {/* 2. Текст статьи */}
      <section
        data-theme="light"
        className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 px-4 sm:px-8 overflow-hidden"
      >
        <article className="max-w-[740px] mx-auto flex flex-col gap-10 sm:gap-12">
          {content.sections.map((sec, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-lg sm:text-xl font-semibold tracking-[-0.01em] text-[#111111] mb-3">
                {sec.heading}
              </h2>
              <p className="text-xs sm:text-[14px] leading-[1.75] text-zinc-500">
                {sec.body}
              </p>
            </motion.div>
          ))}
        </article>
      </section>

      {/* 3. Рекомендуемые статьи (RECOMMENDED READS // JOURNAL) */}
      <section
        data-theme="light"
        className="relative w-full bg-[#F5F5F5] text-[#111111] py-20 sm:py-28 px-4 sm:px-8 border-t border-black/[0.06] overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto">
          <div className="mb-14 sm:mb-20">
            <div className="text-[10px] sm:text-[11px] font-medium tracking-[0.14em] text-zinc-500 uppercase mb-3 sm:mb-0">
              {isRu ? "РЕКОМЕНДУЕМ ПРОЧИТАТЬ //" : "RECOMMENDED READS //"}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center sm:items-baseline gap-1 sm:gap-2">
              <h2 className="text-4xl sm:text-6xl lg:text-[72px] font-semibold tracking-[-0.02em] leading-none uppercase text-[#111111]">
                {t("journal.title")}
              </h2>
              <span className="text-[9px] sm:text-[10px] font-medium tracking-[0.12em] text-zinc-400 uppercase">
                {t("journal.badge")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 items-start">
            {recommended.map((item, idx) => {
              const itemContent = isRu ? item.ru : item.en;
              const aspect =
                RECOMMENDED_ASPECTS[idx % RECOMMENDED_ASPECTS.length];

              return (
                <article
                  key={item.slug}
                  className="group bg-white rounded-[6px] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.03)] hover:shadow-md transition-all duration-300"
                >
                  <Link to={`/blog/${item.slug}`} className="block">
                    <div
                      className={`w-full overflow-hidden bg-zinc-200 ${aspect}`}
                    >
                      <img
                        src={item.coverImg}
                        alt={itemContent.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="text-[10px] font-medium tracking-[0.08em] text-zinc-400 uppercase mb-2">
                        {itemContent.date}
                      </div>
                      <h3 className="text-sm sm:text-base font-medium leading-snug tracking-[-0.01em] text-[#141414] group-hover:text-black">
                        {itemContent.title}
                      </h3>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

import Rectangle52 from "../../assets/Images/Rectangle 52.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Vector9 from "../../assets/Images/Vector9.png";

import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";
import HeartButton from "../Common/HeartButton";
import { Link } from "react-router-dom";
import AppButton from "../Common/AppButton";
import { motion } from "motion/react";

import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useAddFavoriteNews } from "../../hooks/Dashboard/useAddFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";

const MotionLink = motion(Link);

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    scale: 0.97,
    filter: "blur(7px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const headingVariants = {
  hidden: {
    opacity: 0,
    y: 20,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const NewsError = ({ onRetry }) => (
  <section
    dir="rtl"
    className="mt-15 flex flex-col items-center gap-3 px-4 py-10 text-center"
  >
    <h3 className="font-bold text-red-500">خطا در دریافت اخبار</h3>
    <p className="text-sm text-gray-500">دریافت اخبار با مشکل مواجه شد.</p>
    <AppButton onClick={onRetry}>تلاش مجدد</AppButton>
  </section>
);

const NewsSkeleton = () => (
  <section
    dir="rtl"
    className="mt-16 w-full overflow-hidden px-4 py-10 sm:px-5 sm:py-12"
  >
    <div className="mx-auto max-w-7xl">
      <div className="mb-6 space-y-3 sm:mb-8">
        <div className="mx-auto h-7 w-40 animate-pulse rounded-lg bg-gray-200 sm:w-56" />
        <div className="mx-auto h-3 w-52 animate-pulse rounded-lg bg-gray-200 sm:w-72" />
      </div>

      <div dir="ltr" className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className={`h-40 animate-pulse rounded-2xl bg-gray-200 sm:h-64 sm:rounded-3xl md:h-87.5 ${
              index === 0
                ? "col-span-2 md:col-span-4"
                : "col-span-1 md:col-span-2"
            }`}
          />
        ))}
      </div>
    </div>
  </section>
);

const Grid = () => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const newsItems = data?.news?.slice(0, 5) ?? [];

  const { data: favorites } = useMyFavoriteNews();
  const { mutate: addFavorite, isPending: isAdding } = useAddFavoriteNews();
  const { mutate: deleteFavorite, isPending: isDeleting } =
    useDeleteFavoriteNews();

  const isPending = isAdding || isDeleting;

  const handleFavoriteClick = (event, news) => {
    event.preventDefault();
    event.stopPropagation();

    const favorite = favorites?.find(
      (item) => item.newsId === news.id || item.id === news.id,
    );

    if (favorite) {
      deleteFavorite(favorite.id);
    } else {
      addFavorite(news.id);
    }
  };

  if (isLoading) return <NewsSkeleton />;

  if (isError) return <NewsError onRetry={refetch} />;

  if (!newsItems.length) {
    return (
      <section
        dir="rtl"
        className="mt-16 flex flex-col items-center gap-3 py-12 text-center"
      >
        <h3 className="font-bold text-gray-700 dark:text-white">
          خبری برای نمایش وجود ندارد
        </h3>
        <p className="text-sm text-gray-500">
          اخبار جدید به‌زودی منتشر می‌شوند.
        </p>
      </section>
    );
  }

  return (
    <section
      dir="rtl"
      className="news-section mt-16 w-full max-w-full overflow-x-clip px-3 py-8 sm:mt-20 sm:px-5 sm:py-12"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mb-6 text-center sm:mb-10"
        >
          <h2 className="text-xl font-extrabold text-[#008C78] sm:text-heading">
            تازه‌ترین اخبار
          </h2>

          <p className="mt-2 text-xs leading-6 text-gray-500 sm:text-title">
            جدیدترین مطالب و اتفاقات دنیای برنامه‌نویسی
          </p>
        </motion.div>

        <motion.div
          dir="ltr"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.08,
              },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.08 }}
          className="grid min-w-0 grid-cols-2 gap-3 sm:gap-6 md:grid-cols-6"
        >
          {newsItems.map((news, index) => {
            const favorite = favorites?.some(
              (item) => item.newsId === news.id || item.id === news.id,
            );

            return (
              <MotionLink
                key={news.id}
                to={`/newsdetail/${news.id}`}
                dir="rtl"
                variants={cardVariants}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 },
                }}
                whileTap={{ scale: 0.985 }}
                className={`news-card news-card-glare group relative flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl sm:rounded-3xl ${
                  index === 0
                    ? "news-card-featured col-span-2 h-52 sm:h-87.5 md:col-span-4"
                    : "col-span-1 h-44 sm:h-64 md:col-span-2 md:h-87.5"
                }`}
              >
                <img
                  src={Rectangle52}
                  alt={news.title}
                  className="news-card-image absolute inset-0 h-full w-full object-cover"
                />

                <div className="news-image-overlay absolute inset-0" />

                <div className="news-light-effect absolute inset-0" />

                {/* Favorite */}
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="absolute right-2.5 top-2.5 z-30 sm:right-4 sm:top-4"
                >
                  <HeartButton
                    isLiked={favorite}
                    disabled={isPending}
                    onClick={(event) => handleFavoriteClick(event, news)}
                  />
                </div>

                <div className="news-gradient absolute inset-0" />

                <div className="relative z-10 mt-auto w-full p-3 text-right text-white sm:p-5">
                  <span className="inline-flex rounded-full border border-white/20 bg-white/15 px-2.5 py-1 text-[9px] font-medium backdrop-blur-md sm:px-3 sm:text-xs">
                    {news.category || "اخبار"}
                  </span>

                  <h3
                    className={`mt-2 line-clamp-2 font-bold leading-6 sm:mt-3 sm:leading-8 ${
                      index === 0
                        ? "text-sm sm:text-xl"
                        : "text-[11px] sm:text-base"
                    }`}
                  >
                    {news.title}
                  </h3>

                  <p
                    className={`mt-1.5 line-clamp-2 leading-5 text-white/75 sm:mt-2 sm:leading-6 ${
                      index === 0
                        ? "text-[10px] sm:text-sm"
                        : "text-[9px] sm:text-xs"
                    }`}
                  >
                    {news.description}
                  </p>

                  <div className="mt-2.5 flex items-center gap-3 text-[9px] text-white/80 sm:mt-4 sm:gap-5 sm:text-xs">
                    <div className="flex items-center gap-1.5">
                      <img
                        src={Vector8}
                        alt=""
                        className="h-3 w-3 object-contain sm:h-4 sm:w-4"
                      />
                      <span>{news.rate ?? "-"}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <img
                        src={Vector9}
                        alt=""
                        className="h-3 w-3 object-contain sm:h-4 sm:w-4"
                      />
                      <span>{news.views ?? "-"}</span>
                    </div>
                  </div>
                </div>
              </MotionLink>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Grid;

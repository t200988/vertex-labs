import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Eye,
  Trash2,
  CalendarDays,
  ChevronDown,
  MessageCircle,
  Heart,
  Newspaper,
  X,
  AlertTriangle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";
import { getNews } from "../../Api/news";

const MyFavoraitNews = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [newsToDelete, setNewsToDelete] = useState(null);

  const {
    data: favorites = [],
    isPending: isFavoritesPending,
    isError,
  } = useMyFavoriteNews();

  const { mutate: deleteFavorite, isPending: isDeleting } =
    useDeleteFavoriteNews();

  const { data: newsData, isPending: isNewsPending } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const news = newsData?.news ?? [];

  const favoriteNews = useMemo(() => {
    return favorites.map((item) => {
      const currentNews = news.find((newsItem) => newsItem.id === item.newsId);
      const details = item.news ?? currentNews;

      return {
        ...item,
        newsDetails: details,
        title: details?.title ?? item.title ?? "بدون عنوان",
        views: details?.currentView ?? currentNews?.currentView ?? 0,
        commentsCount:
          details?.commentsCount ?? currentNews?.commentsCount ?? 0,
        likes: details?.currentLikeCount ?? currentNews?.currentLikeCount ?? 0,
        updateDate: details?.updateDate ?? details?.insertDate ?? "-",
      };
    });
  }, [favorites, news]);

  const filteredNews = useMemo(() => {
    const searched = favoriteNews.filter((item) =>
      item.title.toLowerCase().includes(search.trim().toLowerCase()),
    );

    return [...searched].sort((a, b) => {
      if (filter === "mostViewed") return b.views - a.views;
      if (filter === "mostLiked") return b.likes - a.likes;

      if (filter === "newest") {
        return (
          new Date(b.updateDate).getTime() - new Date(a.updateDate).getTime()
        );
      }

      return 0;
    });
  }, [favoriteNews, search, filter]);

  const displayedNews = filteredNews.slice(0, visibleCount);

  const handleDelete = () => {
    if (!newsToDelete || isDeleting) return;

    deleteFavorite(newsToDelete.id, {
      onSuccess: (response) => {
        if (response.success) {
          setNewsToDelete(null);
        }
      },
    });
  };

  const getDate = (date) => {
    if (!date || date === "-") return "—";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString("fa-IR");
  };

  const formatNumber = (number) => Number(number ?? 0).toLocaleString("fa-IR");

  return (
    <div
      dir="rtl"
      className="w-full min-w-0 space-y-4 p-2.5 sm:space-y-6 sm:p-0"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Newspaper
              size={17}
              className="shrink-0 text-[#008C78] sm:h-[19px] sm:w-[19px]"
            />
            <h2 className="text-[14px] font-bold text-gray-800 sm:text-base dark:text-white">
              اخبار مورد علاقه
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
            خبرهایی که برای مطالعه دوباره ذخیره کرده‌ای
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#008C78]/10 px-2.5 py-2 sm:gap-2 sm:rounded-xl sm:px-3">
          <span className="text-[10px] text-[#008C78] sm:text-xs">
            تعداد اخبار
          </span>
          <span className="text-xs font-bold text-[#008C78] tabular-nums sm:text-sm">
            {favorites.length.toLocaleString("fa-IR")}
          </span>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
        <div className="w-full min-w-0 sm:flex-1">
          <SearchBar2
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(6);
            }}
          />
        </div>

        <div className="flex justify-start sm:shrink-0">
          <FilterButton
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setVisibleCount(6);
            }}
            options={[
              { label: "همه اخبار", value: "all" },
              { label: "جدیدترین", value: "newest" },
              { label: "پربازدیدترین", value: "mostViewed" },
              { label: "بیشترین لایک", value: "mostLiked" },
            ]}
          />
        </div>
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {newsToDelete && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-[3px] sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isDeleting && setNewsToDelete(null)}
          >
            <motion.div
              dir="rtl"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl sm:p-5 dark:border-[#3b4253] dark:bg-[#283046]"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10">
                  <AlertTriangle size={20} />
                </div>

                <button
                  type="button"
                  onClick={() => setNewsToDelete(null)}
                  disabled={isDeleting}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-[#343d55] dark:hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="mt-3 text-xs font-bold text-gray-800 sm:mt-4 sm:text-sm dark:text-white">
                حذف خبر از علاقه‌مندی‌ها
              </h3>

              <p className="mt-2 break-words text-[11px] leading-7 text-gray-500 sm:text-sm dark:text-gray-400">
                آیا از حذف خبر «{newsToDelete.title}» مطمئن هستی؟
              </p>

              <div className="mt-4 flex gap-2 sm:mt-5">
                <button
                  type="button"
                  onClick={() => setNewsToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl border border-gray-200 py-2.5 text-[11px] font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:text-xs dark:border-[#3b4253] dark:text-gray-300 dark:hover:bg-[#343d55]"
                >
                  انصراف
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl bg-red-500 py-2.5 text-[11px] font-medium text-white transition hover:bg-red-600 disabled:opacity-50 sm:text-xs"
                >
                  {isDeleting ? "در حال حذف..." : "بله، حذف شود"}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Loading */}
      {isFavoritesPending || isNewsPending ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-32 animate-pulse rounded-xl bg-gray-100 sm:h-40 sm:rounded-2xl dark:bg-[#283046]"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl bg-red-50 p-5 text-center text-xs text-red-500 sm:rounded-2xl sm:p-8 sm:text-sm dark:bg-red-500/10">
          دریافت اخبار مورد علاقه ناموفق بود.
        </div>
      ) : filteredNews.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-dashed border-gray-200 py-10 text-center sm:rounded-2xl sm:py-14 dark:border-[#3b4253]"
        >
          <Newspaper
            size={27}
            className="mx-auto text-gray-300 sm:h-[30px] sm:w-[30px]"
          />

          <p className="mt-3 px-3 text-[11px] font-medium text-gray-500 sm:text-sm dark:text-gray-400">
            {search
              ? "خبری با این عنوان پیدا نشد."
              : "هنوز خبری به علاقه‌مندی‌ها اضافه نکرده‌ای."}
          </p>
        </motion.div>
      ) : (
        <>
          {/* News Cards */}
          <motion.div
            layout
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3"
          >
            <AnimatePresence mode="popLayout">
              {displayedNews.map((item, index) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.045, 0.25),
                  }}
                  whileHover={{ y: -3 }}
                  className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white p-3 transition-shadow duration-300 hover:shadow-lg hover:shadow-gray-200/50 sm:rounded-2xl sm:p-4 dark:border-[#3b4253] dark:bg-[#283046] dark:hover:shadow-black/10"
                >
                  <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                    <div className="flex min-w-0 items-start gap-2.5 sm:gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#008C78]/10 text-[#008C78] transition duration-300 sm:h-10 sm:w-10 sm:rounded-xl group-hover:sm:scale-105 group-hover:sm:bg-[#008C78] group-hover:sm:text-white">
                        <Newspaper
                          size={17}
                          className="sm:h-[19px] sm:w-[19px]"
                        />
                      </div>

                      <div className="min-w-0 flex-1 pt-0.5">
                        <h3
                          title={item.title}
                          className="line-clamp-2 text-xs font-bold leading-5 text-gray-800 sm:text-sm sm:leading-6 dark:text-white"
                        >
                          {item.title}
                        </h3>

                        <div className="mt-1.5 flex items-center gap-1.5 text-[9px] text-gray-400 sm:text-[11px]">
                          <CalendarDays
                            size={12}
                            className="shrink-0 sm:h-[13px] sm:w-[13px]"
                          />
                          {getDate(item.updateDate)}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setNewsToDelete(item)}
                      disabled={isDeleting}
                      title="حذف از علاقه‌مندی‌ها"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40 sm:h-9 sm:w-9 dark:hover:bg-red-500/10"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  {/* Statistics */}
                  <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-5 sm:gap-2">
                    <div className="flex items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-gray-500 sm:gap-1.5 sm:rounded-xl sm:py-2.5 dark:bg-[#343d55] dark:text-gray-300">
                      <MessageCircle
                        size={12}
                        className="shrink-0 sm:h-[14px] sm:w-[14px]"
                      />
                      <span className="text-[10px] tabular-nums sm:text-xs">
                        {formatNumber(item.commentsCount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-gray-500 sm:gap-1.5 sm:rounded-xl sm:py-2.5 dark:bg-[#343d55] dark:text-gray-300">
                      <Eye
                        size={12}
                        className="shrink-0 sm:h-[14px] sm:w-[14px]"
                      />
                      <span className="text-[10px] tabular-nums sm:text-xs">
                        {formatNumber(item.views)}
                      </span>
                    </div>

                    <div className="flex items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-gray-500 sm:gap-1.5 sm:rounded-xl sm:py-2.5 dark:bg-[#343d55] dark:text-gray-300">
                      <Heart
                        size={12}
                        className="shrink-0 sm:h-[14px] sm:w-[14px]"
                      />
                      <span className="text-[10px] tabular-nums sm:text-xs">
                        {formatNumber(item.likes)}
                      </span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="mt-2.5 flex items-center justify-end border-t border-gray-100 pt-2.5 sm:mt-3 sm:pt-3 dark:border-[#3b4253]">
                    <Link
                      to={`/newsdetail/${item.newsId}`}
                      className="flex items-center gap-1.5 text-[10px] font-semibold text-[#008C78] transition hover:text-[#006f60] sm:text-[11px]"
                    >
                      مشاهده خبر
                      <Eye size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          {visibleCount < filteredNews.length && (
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="mx-auto flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-[10px] font-medium text-gray-500 transition hover:border-[#008C78]/40 hover:text-[#008C78] sm:px-5 sm:text-xs dark:border-[#3b4253] dark:text-gray-300"
            >
              بیشتر دیدن
              <ChevronDown size={14} />
            </motion.button>
          )}

          <p className="text-center text-[9px] text-gray-400 sm:text-[11px]">
            نمایش {formatNumber(displayedNews.length)} از{" "}
            {formatNumber(filteredNews.length)} خبر
          </p>
        </>
      )}
    </div>
  );
};

export default MyFavoraitNews;

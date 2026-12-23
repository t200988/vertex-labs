import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye,
  MessageSquareText,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  Newspaper,
  ArrowLeft,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import { getNews } from "../../Api/news";
import { useMyNewsComments } from "../../hooks/Dashboard/useMyNewsComments";

const cardVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -8,
    transition: { duration: 0.2 },
  },
};

const MyNewsComments = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [expandedComments, setExpandedComments] = useState([]);

  const { data: newsData, isPending: isNewsPending } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const { data: comments = [], isPending, isError } = useMyNewsComments();

  const filteredComments = comments.filter((item) => {
    const relatedNews = newsData?.news?.find((news) => news.id === item.newsId);

    const searchValue = search.toLowerCase().trim();

    const matchesSearch =
      !searchValue ||
      relatedNews?.title?.toLowerCase().includes(searchValue) ||
      item.title?.toLowerCase().includes(searchValue) ||
      item.describe?.toLowerCase().includes(searchValue);

    return matchesSearch && filter === "all";
  });

  const visibleComments = filteredComments.slice(0, visibleCount);

  const toggleComment = (id) => {
    setExpandedComments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const getCommentDate = (item) => {
    const date = item.insertDate || item.inserDate;

    if (!date) return "—";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString("fa-IR");
  };

  return (
    <div dir="rtl" className="w-full min-w-0 p-2.5 sm:p-0">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 flex items-center justify-between gap-3 sm:mb-5"
      >
        <div className="min-w-0">
          <h2 className="text-base font-extrabold text-[#252525] sm:text-[16px] dark:text-white">
            دیدگاه‌های من
          </h2>
          <p className="mt-1 text-[10px] text-gray-400 sm:text-[11px]">
            دیدگاه‌های ثبت‌شده برای اخبار
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-xl bg-[#008F7A]/[0.08] px-2.5 py-2 text-[#008F7A] sm:px-3">
          <MessageSquareText size={14} />
          <span className="text-[10px] font-semibold sm:text-[11px]">
            {comments.length} دیدگاه
          </span>
        </div>
      </motion.div>

      <div className="flex min-w-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
        <div className="w-full min-w-0 sm:w-auto sm:max-w-full">
          <SearchBar2
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(6);
            }}
          />
        </div>

        <div className="flex justify-end sm:mr-auto">
          <FilterButton
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setVisibleCount(6);
            }}
            options={[{ label: "همه دیدگاه‌ها", value: "all" }]}
          />
        </div>
      </div>

      <div className="mt-4 space-y-2.5 sm:mt-5">
        {isPending &&
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-gray-100 bg-white p-3 sm:p-4 dark:border-[#3b4253] dark:bg-[#283046]"
            >
              <div className="mb-3 h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-600" />
              <div className="mb-2 h-3 w-2/3 rounded bg-gray-100 dark:bg-gray-700" />
              <div className="h-3 w-full rounded bg-gray-100 dark:bg-gray-700" />
            </div>
          ))}

        {isError && (
          <div className="rounded-xl bg-red-50 p-5 text-center text-[11px] text-red-500 sm:text-xs dark:bg-red-950/20">
            خطا در دریافت دیدگاه‌ها. لطفاً دوباره تلاش کنید.
          </div>
        )}

        {!isPending && !isError && filteredComments.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-gray-100 bg-white px-4 py-10 text-center dark:border-[#3b4253] dark:bg-[#283046]"
          >
            <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#008F7A]/[0.08] text-[#008F7A]">
              <MessageSquareText size={22} strokeWidth={1.5} />
            </div>

            <p className="text-[11px] text-gray-500 sm:text-xs dark:text-gray-300">
              {comments.length === 0
                ? "هنوز دیدگاهی ثبت نکرده‌اید."
                : "دیدگاهی با این مشخصات پیدا نشد."}
            </p>
          </motion.div>
        )}

        <AnimatePresence mode="popLayout">
          {!isPending &&
            !isError &&
            visibleComments.map((item, index) => {
              const relatedNews = newsData?.news?.find(
                (news) => news.id === item.newsId,
              );

              const isExpanded = expandedComments.includes(item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={{
                    layout: { duration: 0.25 },
                    delay: Math.min(index * 0.025, 0.15),
                  }}
                  className="min-w-0 rounded-xl border border-gray-100 bg-white p-3 shadow-[0_2px_9px_rgba(0,0,0,0.025)] transition-shadow duration-300 hover:shadow-[0_5px_15px_rgba(0,0,0,0.05)] sm:p-4 dark:border-[#3b4253] dark:bg-[#283046]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#008F7A]/[0.08] text-[#008F7A] sm:h-9 sm:w-9">
                      <Newspaper size={16} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[9px] text-gray-400 sm:text-[10px]">
                        خبر مرتبط
                      </p>

                      <p className="line-clamp-1 text-[11px] font-bold text-gray-800 sm:text-xs dark:text-gray-100">
                        {relatedNews?.title ||
                          (isNewsPending
                            ? "در حال دریافت خبر..."
                            : "خبر یافت نشد")}
                      </p>
                    </div>

                    <span className="shrink-0 rounded-lg bg-gray-100 px-2 py-1 text-[9px] text-gray-500 sm:text-[10px] dark:bg-[#343d55] dark:text-gray-300">
                      دیدگاه
                    </span>
                  </div>

                  <div className="mt-3 border-t border-gray-100 pt-2.5 sm:pt-3 dark:border-[#3b4253]">
                    <h3 className="mb-1.5 break-words text-[11px] font-bold text-gray-800 sm:text-xs dark:text-gray-100">
                      {item.title || "بدون عنوان"}
                    </h3>

                    <p
                      className={`break-words text-[10px] leading-6 text-gray-500 sm:text-[11px] dark:text-gray-300 ${
                        isExpanded ? "" : "line-clamp-2"
                      }`}
                    >
                      {item.describe || "متنی برای این دیدگاه ثبت نشده است."}
                    </p>

                    {item.describe?.length > 85 && (
                      <button
                        type="button"
                        onClick={() => toggleComment(item.id)}
                        className="mt-1.5 flex items-center gap-1 text-[10px] font-semibold text-[#008F7A] transition-colors hover:text-[#006f60]"
                      >
                        {isExpanded ? (
                          <>
                            بستن متن
                            <ChevronUp size={13} />
                          </>
                        ) : (
                          <>
                            بیشتر دیدن
                            <ChevronDown size={13} />
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-gray-100 pt-2.5 dark:border-[#3b4253]">
                    <div className="flex min-w-0 items-center gap-1.5 text-[9px] text-gray-400 sm:text-[10px]">
                      <CalendarDays size={12} className="shrink-0" />
                      <span>{getCommentDate(item)}</span>
                    </div>

                    <Link
                      to={`/newsdetail/${item.newsId}`}
                      className="flex h-7 shrink-0 items-center gap-1 rounded-lg px-2 text-[9px] font-semibold text-[#008F7A] transition-colors hover:bg-[#008F7A]/[0.08] sm:px-2.5 sm:text-[10px]"
                    >
                      <Eye size={13} />
                      مشاهده خبر
                      <ArrowLeft size={12} />
                    </Link>
                  </div>
                </motion.div>
              );
            })}
        </AnimatePresence>
      </div>

      {!isPending && !isError && filteredComments.length > 6 && (
        <div className="mt-4 flex justify-center">
          {visibleCount < filteredComments.length ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                setVisibleCount((prev) =>
                  Math.min(prev + 6, filteredComments.length),
                )
              }
              className="flex h-9 items-center gap-2 rounded-xl border border-[#008F7A]/20 bg-white px-4 text-[10px] font-semibold text-[#008F7A] transition-colors hover:border-[#008F7A] hover:bg-[#008F7A] hover:text-white sm:px-5 sm:text-[11px] dark:border-[#008F7A]/30 dark:bg-[#283046]"
            >
              بیشتر دیدن
              <ChevronDown size={14} />
            </motion.button>
          ) : (
            <button
              type="button"
              onClick={() => setVisibleCount(6)}
              className="flex h-9 items-center gap-2 rounded-xl px-4 text-[10px] font-semibold text-gray-400 transition-colors hover:text-[#008F7A] sm:text-[11px]"
            >
              نمایش کمتر
              <ChevronUp size={14} />
            </button>
          )}
        </div>
      )}

      {!isPending && !isError && filteredComments.length > 0 && (
        <p className="mt-3 text-center text-[9px] text-gray-400 sm:text-[10px]">
          نمایش {visibleComments.length} از {filteredComments.length} دیدگاه
        </p>
      )}
    </div>
  );
};

export default MyNewsComments;

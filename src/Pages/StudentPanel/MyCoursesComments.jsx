import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Eye,
  Trash2,
  MessageSquareText,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  BookOpen,
  X,
  AlertTriangle,
} from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import { useMyCourseComments } from "../../hooks/Dashboard/useMyCourseComments";
import { deleteCourseComment } from "../../Api/courseComments";

const MyCoursesComments = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [expandedComments, setExpandedComments] = useState([]);
  const [selectedComment, setSelectedComment] = useState(null);
  const [commentToDelete, setCommentToDelete] = useState(null);

  const queryClient = useQueryClient();

  const { data: comments = [], isPending, isError } = useMyCourseComments();

  const deleteMutation = useMutation({
    mutationFn: (commentId) => deleteCourseComment(commentId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["myCourseComments"],
      });

      setCommentToDelete(null);
      setSelectedComment(null);
      toast.success("دیدگاه با موفقیت حذف شد.");
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "خطا در حذف دیدگاه");
    },
  });

  const searchValue = search.toLowerCase().trim();

  const filteredComments = comments.filter((item) => {
    const matchesSearch =
      !searchValue ||
      item.course?.title?.toLowerCase().includes(searchValue) ||
      item.title?.toLowerCase().includes(searchValue) ||
      item.describe?.toLowerCase().includes(searchValue);

    const matchesFilter =
      filter === "all" ||
      (filter === "accepted" && item.accept) ||
      (filter === "pending" && !item.accept);

    return matchesSearch && matchesFilter;
  });

  const visibleComments = filteredComments.slice(0, visibleCount);

  const toggleComment = (id) => {
    setExpandedComments((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const getCommentDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString("fa-IR");
  };

  const acceptedCount = comments.filter((item) => item.accept).length;
  const pendingCount = comments.length - acceptedCount;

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

  return (
    <div dir="rtl" className="w-full min-w-0 p-2.5 sm:p-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:gap-3">
        <div>
          <h2 className="text-[15px] font-bold text-[#252525] dark:text-white sm:text-base">
            دیدگاه‌های دوره‌ها
          </h2>
          <p className="mt-1 text-[10px] text-gray-400 sm:text-[11px]">
            مدیریت دیدگاه‌های ثبت‌شده برای دوره‌ها
          </p>
        </div>

        <div className="flex items-center gap-1.5 rounded-lg bg-[#008F7A]/[0.08] px-2.5 py-2 text-[#008F7A]">
          <MessageSquareText size={13} />
          <span className="text-[10px] font-semibold sm:text-[11px]">
            {comments.length} دیدگاه
          </span>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-3 gap-2">
        <div className="rounded-xl border border-gray-100 bg-white p-2.5 sm:p-3 dark:border-[#3b4253] dark:bg-[#283046]">
          <p className="text-[9px] text-gray-400 sm:text-[10px]">
            کل دیدگاه‌ها
          </p>
          <p className="mt-1 text-base font-bold text-gray-800 sm:text-lg dark:text-white">
            {comments.length}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-2.5 sm:p-3 dark:border-[#3b4253] dark:bg-[#283046]">
          <p className="text-[9px] text-gray-400 sm:text-[10px]">تأیید شده</p>
          <p className="mt-1 text-base font-bold text-[#008F7A] sm:text-lg">
            {acceptedCount}
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white p-2.5 sm:p-3 dark:border-[#3b4253] dark:bg-[#283046]">
          <p className="text-[9px] text-gray-400 sm:text-[10px]">
            در انتظار تأیید
          </p>
          <p className="mt-1 text-base font-bold text-orange-500 sm:text-lg">
            {pendingCount}
          </p>
        </div>
      </div>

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

        <div className="flex justify-start sm:mr-auto">
          <FilterButton
            value={filter}
            onChange={(value) => {
              setFilter(value);
              setVisibleCount(6);
            }}
            options={[
              { label: "همه دیدگاه‌ها", value: "all" },
              { label: "تأیید شده", value: "accepted" },
              { label: "در انتظار تأیید", value: "pending" },
            ]}
          />
        </div>
      </div>

      <div className="mt-4 space-y-2.5 sm:mt-5">
        {isPending &&
          Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-xl border border-gray-100 bg-white p-3 dark:border-[#3b4253] dark:bg-[#283046]"
            >
              <div className="mb-3 h-3 w-1/3 rounded bg-gray-200 dark:bg-gray-600" />
              <div className="mb-2 h-3 w-2/3 rounded bg-gray-100 dark:bg-gray-700" />
              <div className="h-3 w-full rounded bg-gray-100 dark:bg-gray-700" />
            </div>
          ))}

        {isError && (
          <div className="rounded-xl bg-red-50 p-4 text-center text-[11px] text-red-500 sm:p-5 sm:text-xs dark:bg-red-950/20">
            خطا در دریافت دیدگاه‌ها. لطفاً دوباره تلاش کنید.
          </div>
        )}

        {!isPending && !isError && filteredComments.length === 0 && (
          <div className="rounded-xl border border-gray-100 bg-white px-4 py-8 text-center sm:py-10 dark:border-[#3b4253] dark:bg-[#283046]">
            <MessageSquareText
              size={25}
              className="mx-auto mb-2 text-gray-300"
              strokeWidth={1.5}
            />

            <p className="text-[11px] text-gray-500 sm:text-xs dark:text-gray-300">
              {comments.length === 0
                ? "هنوز دیدگاهی ثبت نکرده‌اید."
                : "دیدگاهی با این مشخصات پیدا نشد."}
            </p>
          </div>
        )}

        <AnimatePresence mode="popLayout">
          {!isPending &&
            !isError &&
            visibleComments.map((item, index) => {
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
                    delay: Math.min(index * 0.035, 0.2),
                  }}
                  whileHover={{ y: -2 }}
                  className="rounded-xl border border-gray-100 bg-white p-2.5 shadow-[0_2px_9px_rgba(0,0,0,0.025)] transition-shadow duration-300 hover:shadow-[0_5px_15px_rgba(0,0,0,0.05)] sm:p-3 dark:border-[#3b4253] dark:bg-[#283046]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#008F7A]/[0.08] text-[#008F7A] sm:h-9 sm:w-9">
                      <BookOpen size={15} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="mb-0.5 text-[9px] text-gray-400 sm:text-[10px]">
                        دوره مرتبط
                      </p>

                      <p className="line-clamp-1 text-[11px] font-semibold text-gray-800 sm:text-xs dark:text-gray-100">
                        {item.course?.title || "بدون عنوان دوره"}
                      </p>
                    </div>

                    <span
                      className={`shrink-0 rounded-md px-1.5 py-1 text-[9px] sm:px-2 sm:text-[10px] ${
                        item.accept
                          ? "bg-[#cdfff5] text-[#008C78] dark:bg-emerald-900/30 dark:text-emerald-300"
                          : "bg-[#FFF3E7] text-[#D97706] dark:bg-orange-900/30 dark:text-orange-300"
                      }`}
                    >
                      {item.accept ? "تأیید شده" : "در انتظار تأیید"}
                    </span>
                  </div>

                  <div className="mt-2.5 border-t border-gray-100 pt-2.5 sm:mt-3 dark:border-[#3b4253]">
                    <h3 className="mb-1.5 text-[11px] font-bold text-gray-800 sm:text-xs dark:text-gray-100">
                      {item.title || "بدون عنوان"}
                    </h3>

                    <p
                      className={`break-words text-[10px] leading-6 text-gray-500 sm:text-[11px] ${
                        isExpanded ? "" : "line-clamp-2"
                      } dark:text-gray-300`}
                    >
                      {item.describe || "متنی برای این دیدگاه ثبت نشده است."}
                    </p>

                    {item.describe?.length > 85 && (
                      <button
                        type="button"
                        onClick={() => toggleComment(item.id)}
                        className="mt-1 flex items-center gap-1 text-[10px] font-semibold text-[#008F7A] transition-colors hover:text-[#006f60]"
                      >
                        {isExpanded ? (
                          <>
                            نمایش کمتر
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
                    <div className="flex items-center gap-1.5 text-[9px] text-gray-400 sm:text-[10px]">
                      <CalendarDays size={12} />
                      {getCommentDate(item.insertDate)}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSelectedComment(item)}
                        title="مشاهده جزئیات"
                        className="flex h-7 items-center gap-1 rounded-lg px-2 text-[10px] text-[#008F7A] transition-colors hover:bg-[#008F7A]/[0.08]"
                      >
                        <Eye size={13} />
                        جزئیات
                      </button>

                      <button
                        type="button"
                        onClick={() => setCommentToDelete(item)}
                        disabled={deleteMutation.isPending}
                        title="حذف دیدگاه"
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-40 dark:hover:bg-red-950/30"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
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
              whileHover={{ y: -2 }}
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
              className="flex h-9 items-center gap-2 rounded-xl px-5 text-[10px] font-semibold text-gray-400 transition-colors hover:text-[#008F7A] sm:text-[11px]"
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

      <AnimatePresence>
        {selectedComment && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedComment(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 backdrop-blur-[3px] sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              dir="rtl"
              className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl sm:p-5 dark:bg-[#283046]"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-xs font-bold text-gray-800 sm:text-sm dark:text-white">
                  جزئیات دیدگاه
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedComment(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-red-500 dark:hover:bg-[#343d55]"
                >
                  <X size={17} />
                </button>
              </div>

              <p className="mb-3 text-[11px] font-semibold text-gray-700 sm:text-xs dark:text-gray-200">
                {selectedComment.course?.title || "بدون عنوان دوره"}
              </p>

              <div className="rounded-xl bg-gray-50 p-3 dark:bg-[#343d55]">
                <p className="mb-2 text-[11px] font-bold text-gray-800 sm:text-xs dark:text-white">
                  {selectedComment.title || "بدون عنوان"}
                </p>

                <p className="break-words text-[11px] leading-7 text-gray-600 sm:text-xs dark:text-gray-300">
                  {selectedComment.describe || "متنی ثبت نشده است."}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-[9px] text-gray-400 sm:text-[10px]">
                  {getCommentDate(selectedComment.insertDate)}
                </span>

                <span
                  className={`rounded-lg px-2.5 py-1.5 text-[9px] sm:text-[10px] ${
                    selectedComment.accept
                      ? "bg-[#cdfff5] text-[#008C78] dark:bg-emerald-900/30 dark:text-emerald-300"
                      : "bg-[#FFF3E7] text-[#D97706] dark:bg-orange-900/30 dark:text-orange-300"
                  }`}
                >
                  {selectedComment.accept ? "تأیید شده" : "در انتظار تأیید"}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {commentToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!deleteMutation.isPending) {
                setCommentToDelete(null);
              }
            }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-3 backdrop-blur-[3px] sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              dir="rtl"
              className="w-full max-w-[360px] rounded-2xl bg-white p-4 shadow-2xl sm:p-5 dark:bg-[#283046]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 sm:h-11 sm:w-11 dark:bg-red-950/30">
                <AlertTriangle size={20} />
              </div>

              <h3 className="mt-3 text-xs font-bold text-gray-800 sm:mt-4 sm:text-sm dark:text-white">
                حذف دیدگاه
              </h3>

              <p className="mt-2 text-[11px] leading-7 text-gray-500 sm:text-xs dark:text-gray-300">
                آیا مطمئن هستید که می‌خواهید دیدگاه «{commentToDelete.title}» را
                حذف کنید؟
              </p>

              <div className="mt-4 flex gap-2 sm:mt-5">
                <button
                  type="button"
                  onClick={() => setCommentToDelete(null)}
                  disabled={deleteMutation.isPending}
                  className="h-9 flex-1 rounded-xl border border-gray-200 text-[11px] text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 sm:text-xs dark:border-[#3b4253] dark:text-gray-300 dark:hover:bg-[#343d55]"
                >
                  انصراف
                </button>

                <button
                  type="button"
                  onClick={() => deleteMutation.mutate(commentToDelete.id)}
                  disabled={deleteMutation.isPending}
                  className="h-9 flex-1 rounded-xl bg-red-500 text-[11px] font-medium text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60 sm:text-xs"
                >
                  {deleteMutation.isPending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      در حال حذف...
                    </span>
                  ) : (
                    "بله، حذف شود"
                  )}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyCoursesComments;

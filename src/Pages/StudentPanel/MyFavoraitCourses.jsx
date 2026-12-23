import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Eye,
  Trash2,
  BookOpen,
  CalendarDays,
  ChevronDown,
  Heart,
  X,
  AlertTriangle,
} from "lucide-react";
import { Link } from "react-router-dom";
import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import { useMyFavoriteCourses } from "../../hooks/Dashboard/useMyFavoriteCourses";
import { useDeleteFavoriteCourse } from "../../hooks/Dashboard/useDeleteFavoriteCourse";

const MyFavoraitCourses = () => {
  const {
    data: favoritesData,
    isPending: isFavoritesPending,
    isError,
  } = useMyFavoriteCourses();

  const { mutate: deleteFavorite, isPending: isDeleting } =
    useDeleteFavoriteCourse();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] = useState(6);
  const [favoriteToDelete, setFavoriteToDelete] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  const favorites = Array.isArray(favoritesData)
    ? favoritesData
    : (favoritesData?.myFavoriteCourses ?? []);

  const filteredFavorites = useMemo(() => {
    return favorites
      .filter((item) => {
        const course = item.course ?? item;
        const title = course.title ?? course.courseName ?? "";
        const description = course.miniDescribe ?? course.describe ?? "";

        return `${title} ${description}`
          .toLowerCase()
          .includes(search.trim().toLowerCase());
      })
      .sort((a, b) => {
        const courseA = a.course ?? a;
        const courseB = b.course ?? b;

        const dateA = new Date(
          courseA.lastUpdate ?? courseA.updateDate ?? a.lastUpdate ?? 0,
        ).getTime();

        const dateB = new Date(
          courseB.lastUpdate ?? courseB.updateDate ?? b.lastUpdate ?? 0,
        ).getTime();

        if (filter === "newest") return dateB - dateA;
        if (filter === "oldest") return dateA - dateB;
        return 0;
      });
  }, [favorites, search, filter]);

  const displayedFavorites = filteredFavorites.slice(0, visibleCount);

  const handleDelete = () => {
    if (!favoriteToDelete || isDeleting) return;

    deleteFavorite(favoriteToDelete.id, {
      onSuccess: (response) => {
        if (response.success) {
          setFavoriteToDelete(null);
          setExpandedId(null);
        }
      },
    });
  };

  const getCourse = (item) => item.course ?? item;

  const getTitle = (course) =>
    course.title ?? course.courseName ?? "بدون عنوان";

  const getDate = (course) => {
    const date = course.lastUpdate ?? course.updateDate;

    if (!date) return "—";

    const parsedDate = new Date(date);

    return Number.isNaN(parsedDate.getTime())
      ? "—"
      : parsedDate.toLocaleDateString("fa-IR");
  };

  return (
    <div
      dir="rtl"
      className="w-full min-w-0 space-y-4 p-2.5 sm:space-y-6 sm:p-0"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <Heart
              size={17}
              className="shrink-0 text-[#008C78] sm:h-[19px] sm:w-[19px]"
            />
            <h2 className="text-[14px] font-bold text-gray-800 sm:text-base dark:text-white">
              دوره‌های مورد علاقه
            </h2>
          </div>

          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
            دوره‌هایی که برای دسترسی سریع ذخیره کرده‌ای
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 rounded-lg bg-[#008C78]/10 px-2.5 py-2 sm:gap-2 sm:rounded-xl sm:px-3">
          <span className="text-[10px] text-[#008C78] sm:text-xs">
            تعداد دوره‌ها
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
              { value: "all", label: "همه" },
              { value: "newest", label: "جدیدترین" },
              { value: "oldest", label: "قدیمی‌ترین" },
            ]}
          />
        </div>
      </div>

      {/* Delete Modal */}
      <AnimatePresence>
        {favoriteToDelete && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-3 backdrop-blur-[3px] sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isDeleting && setFavoriteToDelete(null)}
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
                  onClick={() => setFavoriteToDelete(null)}
                  disabled={isDeleting}
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:opacity-40 dark:hover:bg-[#343d55] dark:hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="mt-3 text-xs font-bold text-gray-800 sm:mt-4 sm:text-sm dark:text-white">
                حذف از علاقه‌مندی‌ها
              </h3>

              <p className="mt-2 text-[11px] leading-7 text-gray-500 sm:text-sm dark:text-gray-400">
                آیا از حذف دوره «{getTitle(getCourse(favoriteToDelete))}» مطمئن
                هستی؟
              </p>

              <div className="mt-4 flex gap-2 sm:mt-5">
                <button
                  type="button"
                  onClick={() => setFavoriteToDelete(null)}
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

      {/* Courses */}
      {isFavoritesPending ? (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-28 animate-pulse rounded-xl bg-gray-100 sm:h-36 sm:rounded-2xl dark:bg-[#283046]"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-xl bg-red-50 p-5 text-center text-xs text-red-500 sm:rounded-2xl sm:p-8 sm:text-sm dark:bg-red-500/10">
          دریافت علاقه‌مندی‌ها ناموفق بود.
        </div>
      ) : filteredFavorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-xl border border-dashed border-gray-200 py-10 text-center sm:rounded-2xl sm:py-14 dark:border-[#3b4253]"
        >
          <Heart
            size={27}
            className="mx-auto text-gray-300 sm:h-[30px] sm:w-[30px]"
          />
          <p className="mt-3 px-3 text-[11px] font-medium text-gray-500 sm:text-sm dark:text-gray-400">
            {search
              ? "دوره‌ای با این عبارت پیدا نشد."
              : "هنوز دوره‌ای به علاقه‌مندی‌ها اضافه نکرده‌ای."}
          </p>
        </motion.div>
      ) : (
        <>
          <motion.div
            layout
            className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3"
          >
            <AnimatePresence mode="popLayout">
              {displayedFavorites.map((item, index) => {
                const course = getCourse(item);
                const title = getTitle(course);
                const description =
                  course.miniDescribe ??
                  course.describe ??
                  "توضیحاتی ثبت نشده است.";
                const isExpanded = expandedId === item.id;
                const courseId = item.courseId ?? course.id;

                return (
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
                          <BookOpen
                            size={17}
                            className="sm:h-[19px] sm:w-[19px]"
                          />
                        </div>

                        <div className="min-w-0 pt-0.5">
                          <h3 className="line-clamp-1 text-xs font-bold text-gray-800 sm:text-sm dark:text-white">
                            {title}
                          </h3>
                          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                            {course.courseTypeName ??
                              course.courseType ??
                              "نوع برگزاری نامشخص"}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFavoriteToDelete(item)}
                        disabled={isDeleting}
                        title="حذف از علاقه‌مندی‌ها"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:opacity-40 sm:h-9 sm:w-9 dark:hover:bg-red-500/10"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <motion.div
                      initial={false}
                      animate={{ height: isExpanded ? "auto" : "42px" }}
                      className="mt-3 overflow-hidden sm:mt-4"
                    >
                      <p
                        className={`text-[10px] leading-6 text-gray-500 sm:text-xs ${
                          isExpanded ? "" : "line-clamp-2"
                        } dark:text-gray-400`}
                      >
                        {description}
                      </p>
                    </motion.div>

                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-gray-100 pt-2.5 sm:mt-3 sm:pt-3 dark:border-[#3b4253]">
                      <div className="flex min-w-0 items-center gap-1 text-[9px] text-gray-400 sm:gap-1.5 sm:text-[11px]">
                        <CalendarDays
                          size={12}
                          className="shrink-0 sm:h-[14px] sm:w-[14px]"
                        />
                        <span className="truncate">{getDate(course)}</span>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : item.id)
                          }
                          className="flex items-center gap-0.5 text-[9px] text-gray-400 transition hover:text-[#008C78] sm:gap-1 sm:text-[11px]"
                        >
                          {isExpanded ? "بستن" : "توضیحات"}
                          <ChevronDown
                            size={12}
                            className={`transition-transform duration-300 sm:h-[13px] sm:w-[13px] ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <Link
                          to={`/coursedetails/${courseId}`}
                          className="flex items-center gap-1 text-[9px] font-semibold text-[#008C78] transition hover:text-[#006f60] sm:gap-1.5 sm:text-[11px]"
                        >
                          <Eye size={13} className="sm:h-[15px] sm:w-[15px]" />
                          مشاهده دوره
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          {visibleCount < filteredFavorites.length && (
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
            نمایش {displayedFavorites.length.toLocaleString("fa-IR")} از{" "}
            {filteredFavorites.length.toLocaleString("fa-IR")} دوره
          </p>
        </>
      )}
    </div>
  );
};

export default MyFavoraitCourses;

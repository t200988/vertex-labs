import { motion } from "motion/react";
import { Check, GitCompareArrows } from "lucide-react";
import { useNavigate } from "react-router-dom";

import Course1 from "../../assets/Images/Rectangle 16.png";
import Vector8 from "../../assets/Images/Vector8.png";
import Vector11 from "../../assets/Images/Vector11.png";
import Vector12 from "../../assets/Images/Vector12.png";

import HeartButton from "../Common/HeartButton";

import { useMyFavoriteCourses } from "../../hooks/Dashboard/useMyFavoriteCourses";
import { useAddFavoriteCourse } from "../../hooks/Dashboard/useAddFavoriteCourse";
import { useDeleteFavoriteCourse } from "../../hooks/Dashboard/useDeleteFavoriteCourse";

const CourseCards = ({
  course,
  viewMode = "grid",
  onCourseClick,
  isSelected = false,
  onToggleCompare,
  isCompareLimitReached = false,
  animationIndex = 0,
}) => {
  const courseId = course?.courseId;
  const isList = viewMode === "list";
  const navigate = useNavigate();

  const { data: favorites = [] } = useMyFavoriteCourses();
  const addFavorite = useAddFavoriteCourse();
  const deleteFavorite = useDeleteFavoriteCourse();

  const favorite = favorites.find((item) => item.courseId === courseId);
  const isLiked = Boolean(favorite);
  const isPending = addFavorite.isPending || deleteFavorite.isPending;

  const handleCourseClick = () => {
    if (courseId) {
      onCourseClick?.();
      navigate(`/coursedetails/${courseId}`);
    }
  };

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    if (favorite) {
      deleteFavorite.mutate(favorite.id);
    } else {
      addFavorite.mutate(courseId);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        opacity: {
          duration: 0.45,
          delay: animationIndex * 0.06,
        },
        y: {
          duration: 0.55,
          delay: animationIndex * 0.06,
          ease: [0.22, 1, 0.36, 1],
        },
        layout: {
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1],
        },
      }}
      className="h-full min-w-0"
    >
      <motion.div
        dir="rtl"
        onClick={handleCourseClick}
        role="link"
        tabIndex={0}
        onKeyDown={(e) => {
          if (
            e.target === e.currentTarget &&
            (e.key === "Enter" || e.key === " ")
          ) {
            e.preventDefault();
            handleCourseClick();
          }
        }}
        className={`course-card relative min-w-0 cursor-pointer overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-colors duration-300 hover:shadow-md dark:border-[#354258] dark:bg-[#202a3d] sm:rounded-3xl ${
          isList
            ? "flex w-full flex-col gap-3 p-3 sm:min-h-55 sm:flex-row sm:items-stretch sm:gap-5"
            : "flex h-[360px] min-h-0 w-full flex-col sm:h-110 sm:min-h-90"
        }`}
      >
        {/* Compare Button */}

        <div
          className="absolute left-2 top-2 z-20 sm:left-4 sm:top-4"
          onClick={(e) => e.stopPropagation()}
        >
          <label
            className={`group/compare relative flex cursor-pointer select-none items-center gap-1.5 overflow-hidden rounded-full border px-2 py-1.5 text-[10px] font-bold shadow-md backdrop-blur-xl transition-all duration-300 active:scale-95 sm:gap-2.5 sm:px-3.5 sm:py-2.5 sm:text-sm ${
              isSelected
                ? "border-[#008F7A] bg-[#008F7A] text-white shadow-[#008F7A]/20"
                : "border-gray-200 bg-white/95 text-gray-700 shadow-black/10 hover:border-[#008F7A]/50 dark:border-[#526078] dark:bg-[#182536]/95 dark:text-gray-200"
            } ${
              !isSelected && isCompareLimitReached
                ? "cursor-not-allowed opacity-50"
                : ""
            }`}
          >
            <input
              type="checkbox"
              checked={isSelected}
              disabled={!isSelected && isCompareLimitReached}
              onChange={onToggleCompare}
              onClick={(e) => e.stopPropagation()}
              className="peer sr-only"
            />

            <motion.span
              animate={{
                rotate: isSelected ? 0 : -12,
                scale: isSelected ? 1 : 0.95,
              }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 18,
              }}
              className={`flex h-5 w-5 items-center justify-center rounded-full transition-colors duration-300 sm:h-7 sm:w-7 ${
                isSelected
                  ? "bg-white text-[#008F7A]"
                  : "bg-[#008F7A]/10 text-[#008F7A] dark:bg-[#008F7A]/20 dark:text-[#35c9b2]"
              }`}
            >
              <motion.span
                key={isSelected ? "checked" : "unchecked"}
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 15,
                }}
              >
                {isSelected ? (
                  <Check size={14} strokeWidth={3} />
                ) : (
                  <GitCompareArrows size={13} strokeWidth={2.2} />
                )}
              </motion.span>
            </motion.span>

            <span className="relative z-10 whitespace-nowrap">
              {isSelected ? "انتخاب شد" : "مقایسه"}
            </span>
          </label>
        </div>

        {/* Image */}

        <div
          className={`course-image-wrapper shrink-0 overflow-hidden ${
            isList
              ? "h-44 w-full rounded-xl sm:h-52.5 sm:w-52.5"
              : "h-40 w-full rounded-none sm:h-55 sm:w-100"
          }`}
        >
          <img
            src={Course1}
            alt={course?.title || "دوره آموزشی"}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        </div>

        {/* Heart Button */}

        <div
          onClick={(e) => e.stopPropagation()}
          className="absolute right-2 top-2 z-20 sm:right-3 sm:top-3"
        >
          <HeartButton
            isLiked={isLiked}
            disabled={isPending}
            onClick={handleFavoriteClick}
          />
        </div>

        {/* Content */}

        <div
          className={`relative z-10 flex w-full min-w-0 flex-1 flex-col ${
            isList
              ? ""
              : "-mt-5 rounded-t-[22px] bg-white px-3 pb-3 pt-2.5 dark:bg-[#202a3d] sm:-mt-8 sm:rounded-t-[28px] sm:px-5 sm:pb-4 sm:pt-5"
          }`}
        >
          <h3
            title={course?.title}
            className="mt-1 w-full truncate text-right text-sm font-bold text-gray-800 dark:text-white sm:mt-2 sm:text-lg"
          >
            {course?.title || "بدون عنوان"}
          </h3>

          <p className="mt-1 min-h-[44px] w-full shrink-0 overflow-hidden text-right text-[11px] leading-[1.8] text-gray-600 dark:text-gray-300 sm:mt-2 sm:h-18 sm:text-base sm:leading-6">
            <span className="line-clamp-2 sm:line-clamp-3">
              {course?.miniDescribe || "توضیحی ثبت نشده است."}
            </span>
          </p>

          {/* Bottom Information */}

          <div className="mt-auto flex flex-col gap-3 pt-3 sm:gap-4 sm:pt-5">
            <div className="flex w-full min-w-0 items-center justify-between gap-2 text-[10px] text-gray-500 sm:text-sm dark:text-gray-400">
              <span className="flex min-w-0 items-center gap-1">
                <img
                  src={Vector12}
                  alt=""
                  className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
                />

                <span className="min-w-0 truncate">
                  {course?.teacherName || "مدرس مشخص نشده"}
                </span>
              </span>

              <span className="flex min-w-0 items-center gap-1">
                <img
                  src={Vector11}
                  alt=""
                  className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
                />

                <span className="min-w-0 truncate">
                  {course?.levelName || "سطح نامشخص"}
                </span>
              </span>
            </div>

            <div
              dir="ltr"
              className="flex w-full min-w-0 items-end justify-between gap-2 border-t border-gray-100 pt-2.5 dark:border-[#354258] sm:gap-3 sm:pt-3"
            >
              <div className="flex min-w-0 items-center gap-1 text-[10px] text-gray-600 dark:text-gray-300 sm:text-sm">
                <img
                  src={Vector8}
                  alt=""
                  className="h-3.5 w-3.5 shrink-0 object-contain sm:h-4 sm:w-4"
                />

                <span>
                  {course?.courseRate?.avg != null
                    ? Number(course.courseRate.avg).toFixed(1)
                    : "—"}
                </span>

                <span className="truncate text-[9px] text-gray-500 sm:text-xs dark:text-gray-400">
                  ({course?.courseRate?.count ?? 0} نظر)
                </span>
              </div>

              <div dir="rtl" className="min-w-0 text-right">
                <p className="text-[10px] text-gray-500 sm:text-xs dark:text-gray-400">
                  قیمت
                </p>

                <p className="mt-0.5 whitespace-nowrap text-xs font-bold text-[#008C78] dark:text-[#35c9b2] sm:mt-1 sm:text-lg">
                  {Number(course?.cost ?? 0).toLocaleString("en-US")} تومان
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default CourseCards;

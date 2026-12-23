import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BookOpen,
  UserRound,
  CreditCard,
  CalendarDays,
  Eye,
  Check,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";

import useMyCourses from "../../hooks/Dashboard/useMyCourses";

const MyCourses = () => {
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const { data, isPending, isError } = useMyCourses(1, rowsOfPage, search);

  const courses = data?.listOfMyCourses ?? [];

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const isPaid = String(course.paymentStatus ?? "").trim() === "پرداخت شده";

      return (
        filter === "all" ||
        (filter === "paid" && isPaid) ||
        (filter === "unpaid" && !isPaid)
      );
    });
  }, [courses, filter]);

  const paidCount = courses.filter(
    (course) => course.paymentStatus === "پرداخت شده",
  ).length;

  const unpaidCount = courses.length - paidCount;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.07 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.97,
      transition: { duration: 0.2 },
    },
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined) return "—";
    return Number(price).toLocaleString("fa-IR");
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("fa-IR");
  };

  return (
    <div dir="rtl" className="w-full min-w-0">
      {/* Search */}

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-4 flex flex-col gap-3 sm:mb-5"
      >
        <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center">
          <div className="w-full min-w-0 sm:w-auto sm:pr-5">
            <SearchBar2
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="flex w-full items-center justify-between gap-2 sm:mr-auto sm:w-auto sm:justify-end">
            <FilterButton
              value={filter}
              onChange={setFilter}
              options={[
                { label: "همه دوره‌ها", value: "all" },
                { label: "پرداخت شده", value: "paid" },
                { label: "پرداخت نشده", value: "unpaid" },
              ]}
            />

            {!isPending && !isError && courses.length > 0 && (
              <QuantityButton
                rowsOfPage={rowsOfPage}
                setRowsOfPage={setRowsOfPage}
              />
            )}
          </div>
        </div>
      </motion.div>

      {/* Statistics */}

      {!isPending && !isError && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 grid grid-cols-3 gap-2 sm:mb-5 sm:gap-3"
        >
          <div className="min-w-0 rounded-xl border border-gray-200 bg-white px-2.5 py-3 transition-colors dark:border-[#3b4253] dark:bg-[#283046] sm:px-4">
            <p className="truncate text-[10px] text-gray-400 dark:text-gray-400 sm:text-[11px]">
              کل دوره‌ها
            </p>
            <p className="mt-1 text-lg font-bold text-gray-800 dark:text-gray-100 sm:text-xl">
              {courses.length.toLocaleString("fa-IR")}
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white px-2.5 py-3 transition-colors dark:border-[#3b4253] dark:bg-[#283046] sm:px-4">
            <p className="truncate text-[10px] text-gray-400 dark:text-gray-400 sm:text-[11px]">
              پرداخت شده
            </p>
            <p className="mt-1 text-lg font-bold text-[#008C78] dark:text-[#35c9ad] sm:text-xl">
              {paidCount.toLocaleString("fa-IR")}
            </p>
          </div>

          <div className="min-w-0 rounded-xl border border-gray-200 bg-white px-2.5 py-3 transition-colors dark:border-[#3b4253] dark:bg-[#283046] sm:px-4">
            <p className="truncate text-[10px] text-gray-400 dark:text-gray-400 sm:text-[11px]">
              پرداخت نشده
            </p>
            <p className="mt-1 text-lg font-bold text-red-500 dark:text-red-400 sm:text-xl">
              {unpaidCount.toLocaleString("fa-IR")}
            </p>
          </div>
        </motion.div>
      )}

      {/* Loading */}

      {isPending && (
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2 xl:gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[165px] animate-pulse rounded-2xl border border-gray-100 bg-white dark:border-[#3b4253] dark:bg-[#283046]"
            />
          ))}
        </div>
      )}

      {/* Error */}

      {isError && (
        <div className="rounded-2xl border border-red-100 bg-red-50 py-10 text-center text-sm text-red-500 dark:border-red-500/20 dark:bg-[#342b3b] dark:text-red-300">
          خطا در دریافت دوره‌ها
        </div>
      )}

      {/* Empty */}

      {!isPending && !isError && filteredCourses.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-12 text-center dark:border-[#46516a] dark:bg-[#283046] sm:py-16"
        >
          <BookOpen
            size={28}
            strokeWidth={1.5}
            className="mx-auto mb-3 text-gray-300 dark:text-gray-500"
          />

          <p className="text-sm font-semibold text-gray-600 dark:text-gray-200">
            {courses.length === 0
              ? "هنوز در هیچ دوره‌ای ثبت‌نام نکرده‌اید."
              : "دوره‌ای با این مشخصات پیدا نشد."}
          </p>

          <p className="mt-2 text-[11px] text-gray-400 dark:text-gray-500 sm:text-xs">
            {courses.length === 0
              ? "بعد از ثبت‌نام، دوره‌های شما در این قسمت نمایش داده می‌شوند."
              : "عبارت جستجو یا فیلتر انتخابی را تغییر دهید."}
          </p>
        </motion.div>
      )}

      {/* Course Cards */}

      {!isPending && !isError && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-3 xl:grid-cols-2 xl:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course) => {
              const isPaid = course.paymentStatus === "پرداخت شده";

              return (
                <motion.div
                  key={course.id}
                  layout
                  variants={cardVariants}
                  exit="exit"
                  whileHover={{
                    y: -3,
                    transition: { duration: 0.2 },
                  }}
                  className="group min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white p-3 transition-all duration-300 hover:border-[#008C78]/40 hover:shadow-[0_8px_24px_rgba(0,140,120,0.06)] dark:border-[#3b4253] dark:bg-[#283046] dark:hover:border-[#008C78]/60 dark:hover:bg-[#2c354d] sm:rounded-2xl sm:p-4"
                >
                  {/* Header */}

                  <div className="flex min-w-0 items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] transition-transform duration-300 group-hover:scale-105 dark:bg-[#008C78]/15 dark:text-[#35c9ad] sm:h-11 sm:w-11">
                        <BookOpen size={18} strokeWidth={1.7} />
                      </div>

                      <div className="min-w-0">
                        <h3
                          title={course.courseTitle}
                          className="line-clamp-2 text-xs font-bold leading-5 text-gray-800 dark:text-gray-100 sm:text-sm sm:leading-6"
                        >
                          {course.courseTitle || "بدون نام"}
                        </h3>

                        <p className="mt-0.5 text-[9px] text-gray-400 dark:text-gray-500 sm:mt-1 sm:text-[10px]">
                          دوره آموزشی
                        </p>
                      </div>
                    </div>

                    <div
                      className={`flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-[9px] font-semibold sm:gap-1.5 sm:px-2.5 sm:py-2 sm:text-[10px] ${
                        isPaid
                          ? "bg-[#008C78]/10 text-[#008C78] dark:bg-[#008C78]/15 dark:text-[#35c9ad]"
                          : "bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400"
                      }`}
                    >
                      {isPaid ? <Check size={12} /> : <Clock3 size={12} />}
                      {course.paymentStatus || "نامشخص"}
                    </div>
                  </div>

                  <div className="my-3 h-px bg-gray-100 dark:bg-[#3b4253] sm:my-4" />

                  {/* Information */}

                  <div className="grid grid-cols-2 gap-x-2 gap-y-3 sm:gap-x-3 sm:gap-y-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:h-8 sm:w-8">
                        <UserRound size={14} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] text-gray-400 dark:text-gray-500">
                          استاد
                        </p>
                        <p
                          title={course.fullName}
                          className="mt-0.5 truncate text-[11px] font-semibold text-gray-700 dark:text-gray-200 sm:mt-1 sm:text-xs"
                        >
                          {course.fullName || "نامشخص"}
                        </p>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:h-8 sm:w-8">
                        <CreditCard size={14} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] text-gray-400 dark:text-gray-500">
                          هزینه دوره
                        </p>
                        <p className="mt-0.5 truncate text-[11px] font-semibold text-gray-700 dark:text-gray-200 sm:mt-1 sm:text-xs">
                          {formatPrice(course.cost)}
                          <span className="mr-1 text-[9px] font-normal text-gray-400 dark:text-gray-500">
                            تومان
                          </span>
                        </p>
                      </div>
                    </div>

                    <div className="col-span-2 flex min-w-0 items-center gap-2">
                      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:h-8 sm:w-8">
                        <CalendarDays size={14} />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[9px] text-gray-400 dark:text-gray-500">
                          آخرین بروزرسانی
                        </p>
                        <p className="mt-0.5 text-[11px] font-semibold text-gray-700 dark:text-gray-200 sm:mt-1 sm:text-xs">
                          {formatDate(course.lastUpdate)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}

                  <div className="mt-3 flex items-center justify-between border-t border-gray-100 pt-2.5 dark:border-[#3b4253] sm:mt-4 sm:pt-3">
                    <span className="text-[9px] text-gray-400 dark:text-gray-500 sm:text-[10px]">
                      اطلاعات دوره
                    </span>

                    <Link
                      to={`/coursedetails/${course.courseId ?? course.id}`}
                      className="flex h-8 items-center gap-1.5 rounded-lg bg-[#008C78]/10 px-2.5 text-[10px] font-semibold text-[#008C78] transition-all duration-200 hover:bg-[#008C78] hover:text-white dark:bg-[#008C78]/15 dark:text-[#35c9ad] dark:hover:bg-[#008C78] dark:hover:text-white sm:h-9 sm:gap-2 sm:px-3 sm:text-[11px]"
                    >
                      <Eye size={14} />
                      مشاهده دوره
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
};

export default MyCourses;

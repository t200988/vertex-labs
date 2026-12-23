import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock3,
  BookOpen,
  X,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";

import useStudentSchedules from "../../hooks/Dashboard/useStudentSchedules";
import useStudentCourses from "../../hooks/Dashboard/useStudentCourses";

const persianFormatter = new Intl.DateTimeFormat("en-US-u-ca-persian", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "UTC",
});

const gregorianFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  timeZone: "Asia/Tehran",
});

const getParts = (date, formatter) => {
  const parts = formatter.formatToParts(date);

  return {
    year: Number(parts.find((p) => p.type === "year").value),
    month: Number(parts.find((p) => p.type === "month").value),
    day: Number(parts.find((p) => p.type === "day").value),
  };
};

const getDateKey = (year, month, day) => {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const getScheduleDateKey = (value) => {
  if (!value) return null;

  if (typeof value === "string") {
    const dateOnly = value.match(/^(\d{4})-(\d{2})-(\d{2})$/);

    if (dateOnly) {
      return getDateKey(
        Number(dateOnly[1]),
        Number(dateOnly[2]),
        Number(dateOnly[3]),
      );
    }
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return null;

  const parts = getParts(date, gregorianFormatter);

  return getDateKey(parts.year, parts.month, parts.day);
};

const getTodayAnchor = () => {
  const parts = getParts(new Date(), gregorianFormatter);

  return new Date(Date.UTC(parts.year, parts.month - 1, 15, 12));
};

const getJalaliInfo = (anchor) => {
  const anchorParts = getParts(anchor, persianFormatter);
  const dates = [];

  for (let i = -20; i <= 45; i++) {
    const date = new Date(anchor.getTime() + i * 24 * 60 * 60 * 1000);
    const parts = getParts(date, persianFormatter);

    if (parts.year === anchorParts.year && parts.month === anchorParts.month) {
      dates.push({
        date,
        day: parts.day,
        key: getDateKey(
          date.getUTCFullYear(),
          date.getUTCMonth() + 1,
          date.getUTCDate(),
        ),
      });
    }
  }

  const firstDate = dates[0]?.date;
  const offset = firstDate ? (firstDate.getUTCDay() + 1) % 7 : 0;

  return {
    year: anchorParts.year,
    month: anchorParts.month,
    dates,
    offset,
    title: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "long",
      timeZone: "UTC",
    }).format(anchor),
  };
};

const weekdays = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه‌شنبه",
  "چهارشنبه",
  "پنجشنبه",
  "جمعه",
];

const StudentSchedulesList = () => {
  const [search, setSearch] = useState("");
  const [monthAnchor, setMonthAnchor] = useState(getTodayAnchor);
  const [selectedDate, setSelectedDate] = useState(null);

  const {
    data: schedules,
    isPending: schedulesPending,
    isError: schedulesError,
  } = useStudentSchedules();

  const {
    data: coursesData,
    isPending: coursesPending,
    isError: coursesError,
  } = useStudentCourses();

  const courses = coursesData?.listOfMyCourses ?? [];
  const scheduleList = Array.isArray(schedules) ? schedules : [];

  const isLoading = schedulesPending || coursesPending;
  const isError = schedulesError || coursesError;

  const calendar = useMemo(() => getJalaliInfo(monthAnchor), [monthAnchor]);

  const schedulesWithCourse = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    return scheduleList
      .map((schedule) => {
        const course = courses.find(
          (item) => item.courseGroupId === schedule.courseGroupId,
        );

        return {
          ...schedule,
          courseTitle: course?.courseTitle ?? course?.course?.title ?? "نامشخص",
          dateKey: getScheduleDateKey(schedule.startDate),
        };
      })
      .filter((item) => {
        return (
          item.courseTitle.toLowerCase().includes(searchValue) ||
          (item.startDate ?? "").includes(searchValue) ||
          (item.startTime ?? "").includes(searchValue)
        );
      });
  }, [scheduleList, courses, search]);

  const schedulesByDate = useMemo(() => {
    return schedulesWithCourse.reduce((result, item) => {
      if (!item.dateKey) return result;

      if (!result[item.dateKey]) {
        result[item.dateKey] = [];
      }

      result[item.dateKey].push(item);

      return result;
    }, {});
  }, [schedulesWithCourse]);

  const selectedSchedules = selectedDate
    ? (schedulesByDate[selectedDate] ?? [])
    : [];

  const monthSchedules = calendar.dates.reduce(
    (total, day) => total + (schedulesByDate[day.key]?.length ?? 0),
    0,
  );

  const changeMonth = (amount) => {
    setMonthAnchor((previous) => {
      return new Date(
        Date.UTC(
          previous.getUTCFullYear(),
          previous.getUTCMonth() + amount,
          15,
          12,
        ),
      );
    });

    setSelectedDate(null);
  };

  const goToToday = () => {
    setMonthAnchor(getTodayAnchor());
    setSelectedDate(null);
  };

  const formatSelectedDate = (key) => {
    if (!key) return "";

    const [year, month, day] = key.split("-").map(Number);

    return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(Date.UTC(year, month - 1, day, 12)));
  };

  const isToday = (key) => key === getScheduleDateKey(new Date());

  return (
    <div dir="rtl" className="w-full min-w-0 p-2 sm:p-4 lg:p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6 sm:gap-4"
      >
        <div className="min-w-0">
          <h2 className="text-base font-extrabold text-gray-800 dark:text-white sm:text-lg">
            برنامه کلاسی من
          </h2>

          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
            تقویم جلسات و برنامه آموزشی شما
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-2.5 py-2 dark:border-[#414b61] dark:bg-[#283046] sm:px-3">
          <CalendarDays size={15} className="shrink-0 text-[#008C78]" />

          <span className="text-[10px] font-bold text-[#008C78] sm:text-xs">
            {monthSchedules.toLocaleString("fa-IR")} جلسه در این ماه
          </span>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4 sm:mb-5"
      >
        <SearchBar2
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setSelectedDate(null);
          }}
        />
      </motion.div>

      {/* Calendar */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-[#414b61] dark:bg-[#283046] sm:rounded-2xl">
        {/* Calendar Header */}
        <div className="flex items-center justify-between gap-2 border-b border-gray-100 px-2.5 py-3 dark:border-[#414b61] sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => changeMonth(-1)}
              aria-label="ماه قبل"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:border-[#008C78]/40 hover:text-[#008C78] dark:border-[#414b61] dark:text-gray-300 sm:h-9 sm:w-9"
            >
              <ChevronRight size={17} />
            </motion.button>

            <AnimatePresence mode="wait">
              <motion.h3
                key={calendar.title}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="min-w-[100px] text-center text-xs font-bold text-gray-800 dark:text-white sm:min-w-[125px] sm:text-sm"
              >
                {calendar.title}
              </motion.h3>
            </AnimatePresence>

            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              onClick={() => changeMonth(1)}
              aria-label="ماه بعد"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition-colors hover:border-[#008C78]/40 hover:text-[#008C78] dark:border-[#414b61] dark:text-gray-300 sm:h-9 sm:w-9"
            >
              <ChevronLeft size={17} />
            </motion.button>
          </div>

          <button
            onClick={goToToday}
            className="shrink-0 rounded-lg bg-[#008C78]/10 px-2.5 py-2 text-[10px] font-semibold text-[#008C78] transition-colors hover:bg-[#008C78]/20 sm:px-3 sm:text-[11px]"
          >
            امروز
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-7 gap-1 p-2 sm:gap-2 sm:p-4">
            {Array.from({ length: 35 }).map((_, index) => (
              <div
                key={index}
                className="aspect-square animate-pulse rounded-lg bg-gray-100 dark:bg-[#343d55] sm:aspect-auto sm:min-h-[120px]"
              />
            ))}
          </div>
        ) : isError ? (
          <div className="py-12 text-center text-xs text-red-500 sm:py-16 sm:text-sm">
            دریافت برنامه کلاسی ناموفق بود.
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={calendar.title}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="p-1.5 sm:p-4"
            >
              {/* Weekdays */}
              <div className="mb-1 grid grid-cols-7 gap-1 sm:mb-2 sm:gap-2">
                {weekdays.map((day) => (
                  <div
                    key={day}
                    className="py-1.5 text-center text-[8px] font-bold text-gray-400 sm:py-2 sm:text-xs"
                  >
                    <span className="sm:hidden">{day.slice(0, 1)}</span>
                    <span className="hidden sm:inline">{day}</span>
                  </div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {Array.from({ length: calendar.offset }).map((_, index) => (
                  <div
                    key={`empty-${index}`}
                    className="aspect-square rounded-md bg-gray-50/70 dark:bg-[#222b3d]/50 sm:aspect-auto sm:min-h-[120px] sm:rounded-lg"
                  />
                ))}

                {calendar.dates.map((day, index) => {
                  const daySchedules = schedulesByDate[day.key] ?? [];
                  const selected = selectedDate === day.key;
                  const today = isToday(day.key);

                  return (
                    <motion.button
                      key={day.key}
                      type="button"
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.25,
                        delay: Math.min(index * 0.012, 0.25),
                      }}
                      onClick={() =>
                        setSelectedDate((previous) =>
                          previous === day.key ? null : day.key,
                        )
                      }
                      aria-label={`${day.day} ${calendar.title}، ${daySchedules.length} جلسه`}
                      aria-pressed={selected}
                      className={`relative flex aspect-square min-w-0 flex-col items-center justify-center overflow-hidden rounded-md border p-0.5 transition-colors duration-200 sm:aspect-auto sm:min-h-[120px] sm:items-stretch sm:justify-start sm:rounded-lg sm:p-2 ${
                        selected
                          ? "border-[#008C78] bg-[#008C78]/[0.07] ring-1 ring-[#008C78]/20"
                          : today
                            ? "border-[#008C78]/40 bg-[#008C78]/[0.025]"
                            : "border-gray-100 bg-white hover:border-[#008C78]/30 hover:bg-gray-50 dark:border-[#414b61] dark:bg-[#283046] dark:hover:bg-[#343d55]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-center sm:mb-1 sm:justify-between">
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-semibold sm:h-7 sm:w-7 sm:text-xs ${
                            today
                              ? "bg-[#008C78] text-white"
                              : selected
                                ? "bg-[#008C78]/15 text-[#008C78]"
                                : "text-gray-600 dark:text-gray-300"
                          }`}
                        >
                          {day.day}
                        </span>

                        {daySchedules.length > 0 && (
                          <span className="hidden rounded-full bg-[#008C78]/10 px-1.5 py-0.5 text-[8px] font-bold text-[#008C78] sm:inline">
                            {daySchedules.length}
                          </span>
                        )}
                      </div>

                      {daySchedules.length > 0 && (
                        <div className="mt-1 flex items-center justify-center gap-0.5 sm:hidden">
                          {daySchedules.slice(0, 3).map((item, i) => (
                            <span
                              key={item.id ?? i}
                              className="h-1 w-1 rounded-full bg-[#008C78]"
                            />
                          ))}
                        </div>
                      )}

                      <div className="hidden space-y-1 sm:block">
                        {daySchedules.slice(0, 2).map((item, i) => (
                          <div
                            key={item.id ?? i}
                            className="overflow-hidden rounded bg-[#008C78]/10 px-1 py-1 text-right"
                          >
                            <p className="truncate text-[10px] font-semibold text-[#008C78]">
                              {item.courseTitle}
                            </p>

                            <p
                              dir="ltr"
                              className="mt-0.5 text-right text-[8px] text-[#008C78]/80"
                            >
                              {item.startTime ?? "—"}
                            </p>
                          </div>
                        ))}

                        {daySchedules.length > 2 && (
                          <p className="px-1 text-[9px] font-bold text-[#008C78]">
                            +{daySchedules.length - 2} جلسه دیگر
                          </p>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Selected Day */}
      <AnimatePresence>
        {selectedDate && !isLoading && !isError && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: 12 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            className="mt-4 overflow-hidden sm:mt-5"
          >
            <div className="rounded-xl border border-gray-200 bg-white dark:border-[#414b61] dark:bg-[#283046] sm:rounded-2xl">
              <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-3 py-3 dark:border-[#414b61] sm:px-4 sm:py-4">
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-gray-800 dark:text-white sm:text-sm">
                    جلسات این روز
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                    {formatSelectedDate(selectedDate)}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedDate(null)}
                  aria-label="بستن جزئیات روز"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-[#343d55]"
                >
                  <X size={16} />
                </button>
              </div>

              {selectedSchedules.length === 0 ? (
                <p className="py-7 text-center text-[11px] text-gray-400 sm:py-8 sm:text-xs">
                  برای این روز جلسه‌ای ثبت نشده است.
                </p>
              ) : (
                <div className="divide-y divide-gray-100 dark:divide-[#414b61]">
                  {selectedSchedules.map((item, index) => (
                    <motion.div
                      key={item.id ?? index}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.06 }}
                      className="flex flex-wrap items-center justify-between gap-2.5 px-3 py-3 sm:gap-3 sm:px-4 sm:py-4"
                    >
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#008C78]/10 text-[#008C78] sm:h-9 sm:w-9">
                          <BookOpen size={16} />
                        </div>

                        <span className="min-w-0 text-[11px] font-semibold text-gray-700 dark:text-gray-200 sm:text-xs">
                          {item.courseTitle}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-[10px] text-gray-500 dark:text-gray-400 sm:gap-3 sm:text-xs">
                        <Clock3 size={14} className="shrink-0 text-[#008C78]" />

                        <span dir="ltr">
                          {item.startTime ?? "—"} تا {item.endTime ?? "—"}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && !isError && schedulesWithCourse.length === 0 && (
        <p className="mt-4 text-center text-[10px] text-gray-400 sm:text-xs">
          {search
            ? "جلسه‌ای با این عبارت پیدا نشد."
            : "هنوز برنامه کلاسی ثبت نشده است."}
        </p>
      )}
    </div>
  );
};

export default StudentSchedulesList;

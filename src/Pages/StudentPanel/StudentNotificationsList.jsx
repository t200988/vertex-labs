import { useState } from "react";
import { Bell, CheckCheck, ChevronDown, Clock3 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import useStudentNotifications from "../../hooks/Dashboard/useStudentNotifications";
import useMarkNotificationAsSeen from "../../hooks/Dashboard/useMarkNotificationAsSeen";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    x: 12,
    height: 0,
    marginBottom: 0,
    transition: { duration: 0.22 },
  },
};

const StudentNotificationsList = () => {
  const { data: notifications, isPending, isError } = useStudentNotifications();

  const {
    mutate: markAsSeen,
    isPending: isMarking,
    variables: markingId,
  } = useMarkNotificationAsSeen();

  const [visibleCount, setVisibleCount] = useState(5);

  const notificationList = Array.isArray(notifications) ? notifications : [];

  const visibleNotifications = notificationList.slice(0, visibleCount);
  const hasMore = visibleCount < notificationList.length;

  const formatDate = (date) => {
    if (!date) return "تاریخ نامشخص";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "تاریخ نامشخص";

    return parsedDate.toLocaleString("fa-IR", {
      timeZone: "Asia/Tehran",
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <div dir="rtl" className="min-h-screen w-full min-w-0 p-2.5 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-4 flex items-center justify-between gap-3 sm:mb-6"
      >
        <div className="min-w-0">
          <h2 className="text-base font-extrabold text-gray-800 dark:text-white sm:text-lg">
            اعلان‌های من
          </h2>
          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
            آخرین اطلاع‌رسانی‌های حساب کاربری شما
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 dark:border-[#3b4253] dark:bg-[#283046]">
          <Bell size={16} className="text-[#008C78]" />
          <span className="text-xs font-bold text-[#008C78]">
            {notificationList.length}
          </span>
        </div>
      </motion.div>

      <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-2.5 sm:p-5 dark:border-[#3b4253] dark:bg-[#283046]">
        {isPending ? (
          <div className="space-y-2.5">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-[76px] animate-pulse rounded-xl bg-gray-100 dark:bg-[#343d55] sm:h-[88px]"
              />
            ))}
          </div>
        ) : isError ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-12 text-center text-xs text-red-500 sm:text-sm"
          >
            دریافت اعلان‌ها ناموفق بود.
          </motion.p>
        ) : notificationList.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 text-center sm:py-14"
          >
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#008C78]/10 text-[#008C78]">
              <Bell size={23} />
            </div>

            <p className="text-xs font-semibold text-gray-600 dark:text-gray-300 sm:text-sm">
              اعلان خوانده‌نشده‌ای ندارید.
            </p>

            <span className="mt-2 block text-[10px] text-gray-400 sm:text-xs">
              اعلان‌های جدید در این قسمت نمایش داده می‌شوند.
            </span>
          </motion.div>
        ) : (
          <>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-2 sm:space-y-2.5"
            >
              <AnimatePresence mode="popLayout">
                {visibleNotifications.map((notification) => {
                  const isThisMarking =
                    isMarking && markingId === notification.id;

                  return (
                    <motion.div
                      key={notification.id}
                      layout
                      variants={itemVariants}
                      exit="exit"
                      whileHover={{
                        x: -2,
                        transition: { duration: 0.18 },
                      }}
                      className="group flex min-w-0 items-start justify-between gap-2.5 rounded-xl border border-gray-100 bg-white p-2.5 transition-colors hover:border-[#008C78]/30 hover:bg-[#008C78]/[0.025] dark:border-[#3b4253] dark:bg-[#283046] dark:hover:bg-[#343d55]/50 sm:gap-3 sm:p-4"
                    >
                      <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3">
                        <div className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] sm:h-9 sm:w-9">
                          <Bell size={16} strokeWidth={1.8} />

                          <span className="absolute -left-0.5 -top-0.5 h-2 w-2 rounded-full border-2 border-white bg-[#008C78] dark:border-[#283046]" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="break-words text-[11px] leading-6 text-gray-700 dark:text-gray-200 sm:text-sm">
                            {notification.message}
                          </p>

                          <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[9px] text-gray-400 sm:mt-2 sm:text-[10px]">
                            <Clock3 size={11} />
                            <span>{formatDate(notification.insertDate)}</span>
                          </div>
                        </div>
                      </div>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.94 }}
                        onClick={() => markAsSeen(notification.id)}
                        disabled={isMarking}
                        className="mt-0.5 flex h-8 shrink-0 items-center justify-center gap-1 rounded-lg bg-[#008C78]/10 px-2 text-[10px] font-semibold text-[#008C78] transition-colors hover:bg-[#008C78]/20 disabled:cursor-not-allowed disabled:opacity-50 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-xs"
                      >
                        <AnimatePresence mode="wait">
                          {isThisMarking ? (
                            <motion.span
                              key="loading"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-1"
                            >
                              <span className="h-3 w-3 animate-spin rounded-full border-2 border-[#008C78]/30 border-t-[#008C78]" />
                              <span className="hidden sm:inline">
                                در حال ثبت
                              </span>
                            </motion.span>
                          ) : (
                            <motion.span
                              key="read"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center gap-1"
                            >
                              <CheckCheck size={14} />
                              خواندم
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>
              {hasMore && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-4 flex justify-center sm:mt-5"
                >
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={() =>
                      setVisibleCount((previous) =>
                        Math.min(previous + 5, notificationList.length),
                      )
                    }
                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-[10px] font-semibold text-gray-500 transition-colors hover:border-[#008C78]/40 hover:text-[#008C78] dark:border-[#3b4253] dark:text-gray-300 sm:px-5 sm:text-xs"
                  >
                    نمایش اعلان‌های بیشتر
                    <ChevronDown size={14} />
                  </motion.button>
                </motion.div>
              )}

              {!hasMore && notificationList.length > 5 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 flex justify-center sm:mt-5"
                >
                  <button
                    type="button"
                    onClick={() => setVisibleCount(5)}
                    className="flex items-center gap-2 px-4 py-2 text-[10px] font-semibold text-gray-400 transition-colors hover:text-[#008C78] sm:text-xs"
                  >
                    نمایش کمتر
                    <ChevronDown size={14} className="rotate-180" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
      </div>
    </div>
  );
};

export default StudentNotificationsList;

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  CreditCard,
  CalendarDays,
  ReceiptText,
  ChevronDown,
  ChevronUp,
  Wallet,
} from "lucide-react";

import { useStudentPayments } from "../../hooks/Dashboard/useStudentPayments";

const MyCoursesPayments = () => {
  const { data: payments = [], isPending, isError } = useStudentPayments();

  const [visibleCount, setVisibleCount] = useState(6);
  const [expandedPayment, setExpandedPayment] = useState(null);

  const visiblePayments = payments.slice(0, visibleCount);

  return (
    <div className="w-full min-w-0" dir="rtl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-5 flex items-center justify-between gap-3 sm:mb-6"
      >
        <div className="min-w-0">
          <h2 className="text-base font-bold text-gray-800 dark:text-white sm:text-lg">
            پرداخت‌های من
          </h2>
          <p className="mt-1 text-[11px] text-gray-500 dark:text-gray-400 sm:text-sm">
            تاریخچه پرداخت‌های دوره‌های شما
          </p>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] sm:h-11 sm:w-11">
          <Wallet size={20} />
        </div>
      </motion.div>

      {/* Loading */}
      {isPending ? (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 sm:gap-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-[145px] animate-pulse rounded-xl border border-gray-100 bg-gray-100 dark:border-[#414b61] dark:bg-[#283046] sm:h-40 sm:rounded-2xl"
            />
          ))}
        </div>
      ) : isError ? (
        <div className="rounded-2xl border border-red-100 bg-red-50 py-10 text-center text-xs text-red-500 dark:border-red-900/30 dark:bg-red-950/20 sm:py-12 sm:text-sm">
          خطا در دریافت پرداخت‌ها
        </div>
      ) : payments.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-gray-100 bg-white px-4 py-12 text-center dark:border-[#414b61] dark:bg-[#283046] sm:px-5 sm:py-14"
        >
          <CreditCard
            size={34}
            className="mx-auto mb-4 text-gray-300 dark:text-gray-500"
          />
          <p className="text-sm font-semibold text-gray-600 dark:text-gray-200">
            هنوز پرداختی ثبت نشده است.
          </p>
          <p className="mt-2 text-[11px] text-gray-400 sm:text-sm">
            پرداخت‌های دوره‌های شما اینجا نمایش داده می‌شوند.
          </p>
        </motion.div>
      ) : (
        <>
          {/* Payments */}
          <motion.div
            layout
            className="grid min-w-0 grid-cols-1 gap-3 lg:grid-cols-2 sm:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {visiblePayments.map((payment, index) => {
                const paymentKey = payment.id ?? index;
                const isExpanded = expandedPayment === paymentKey;

                return (
                  <motion.div
                    key={paymentKey}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{
                      duration: 0.35,
                      delay: index < 6 ? index * 0.045 : 0,
                    }}
                    whileHover={{ y: -3 }}
                    className="min-w-0 overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-sm transition-shadow hover:shadow-md dark:border-[#414b61] dark:bg-[#283046] sm:rounded-2xl sm:p-5"
                  >
                    {/* Card Header */}
                    <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] sm:h-11 sm:w-11">
                          <ReceiptText size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-gray-800 dark:text-white sm:text-sm">
                            پرداخت شماره {index + 1}
                          </p>
                          <p className="mt-1 text-[9px] text-gray-400 sm:text-xs">
                            جزئیات تراکنش
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-lg bg-gray-100 px-2 py-1.5 text-[9px] text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:px-3 sm:text-xs">
                        ثبت شده
                      </span>
                    </div>

                    <div className="my-3 h-px bg-gray-100 dark:bg-[#414b61] sm:my-5" />

                    {/* Details Toggle */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[10px] text-gray-500 dark:text-gray-400 sm:gap-2 sm:text-sm">
                        <CalendarDays size={14} />
                        اطلاعات پرداخت
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setExpandedPayment(isExpanded ? null : paymentKey)
                        }
                        aria-expanded={isExpanded}
                        className="flex shrink-0 items-center gap-1 text-[10px] font-semibold text-[#008C78] transition-colors hover:text-[#006f60] sm:text-sm"
                      >
                        {isExpanded ? "بستن جزئیات" : "مشاهده جزئیات"}
                        {isExpanded ? (
                          <ChevronUp size={15} />
                        ) : (
                          <ChevronDown size={15} />
                        )}
                      </button>
                    </div>

                    {/* Expanded Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-2.5 dark:border-[#414b61] dark:bg-[#202637] sm:mt-4 sm:p-3">
                            <pre className="max-h-64 overflow-auto whitespace-pre-wrap break-all text-[10px] leading-6 text-gray-600 dark:text-gray-300 sm:text-xs sm:leading-7">
                              {JSON.stringify(payment, null, 2)}
                            </pre>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          {visibleCount < payments.length && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setVisibleCount((prev) => prev + 6)}
              className="mx-auto mt-5 flex items-center gap-2 rounded-xl border border-[#008C78]/30 px-5 py-2.5 text-xs font-semibold text-[#008C78] transition-colors hover:bg-[#008C78] hover:text-white dark:border-[#008C78]/40 sm:mt-7 sm:px-6 sm:py-3 sm:text-sm"
            >
              بیشتر دیدن
              <ChevronDown size={16} />
            </motion.button>
          )}
        </>
      )}
    </div>
  );
};

export default MyCoursesPayments;

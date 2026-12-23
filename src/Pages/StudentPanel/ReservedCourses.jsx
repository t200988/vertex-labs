import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Eye,
  Trash2,
  BookOpen,
  CalendarDays,
  UserRound,
  X,
  Check,
  Clock3,
} from "lucide-react";

import { Link } from "react-router-dom";
import { toast } from "sonner";

import SearchBar2 from "../../Components/StudentPanel/SearchBar2/SearchBar2";
import FilterButton from "../StudentPanel/FilterButton/FilterButton";
import QuantityButton from "../StudentPanel/FilterButton/QuantityButton";

import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import useDeleteCourseReservation from "../../hooks/Dashboard/useDeleteCourseReservation";

const ReservedCourses = () => {
  const [rowsOfPage, setRowsOfPage] = useState(10);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [reservationToDelete, setReservationToDelete] = useState(null);

  const { data, isPending, isError } = useMyCourseReservations();

  const reservations = Array.isArray(data) ? data : [];

  const { mutate: deleteReservation, isPending: isDeleting } =
    useDeleteCourseReservation();

  const filteredReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        reservation.courseName?.toLowerCase().includes(searchValue) ||
        reservation.teacher?.toLowerCase().includes(searchValue);

      const matchesFilter =
        filter === "all" ||
        (filter === "paid" && reservation.accept) ||
        (filter === "unpaid" && !reservation.accept);

      return matchesSearch && matchesFilter;
    });
  }, [reservations, search, filter]);

  const visibleReservations = filteredReservations.slice(0, rowsOfPage);

  const handleDelete = () => {
    if (!reservationToDelete || isDeleting) return;

    deleteReservation(reservationToDelete.id, {
      onSuccess: () => {
        setReservationToDelete(null);
        toast.success("رزرو با موفقیت حذف شد.");
      },
      onError: (error) => {
        toast.error(error.response?.data?.message || "خطا در حذف رزرو");
      },
    });
  };

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "—";

    return parsedDate.toLocaleDateString("fa-IR");
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.07,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      scale: 0.96,
      y: -8,
      transition: { duration: 0.2 },
    },
  };

  const confirmedCount = reservations.filter((item) => item.accept).length;
  const waitingCount = reservations.length - confirmedCount;

  return (
    <div dir="rtl" className="w-full min-w-0">
      {/* Search and Filters */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mb-5 flex flex-wrap items-center gap-3 sm:mb-6 sm:gap-4"
      >
        <div className="w-full min-w-0 pr-0 sm:w-auto sm:pr-5">
          <SearchBar2
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:mr-auto sm:justify-start">
          <FilterButton
            value={filter}
            onChange={setFilter}
            options={[
              { label: "همه دوره‌ها", value: "all" },
              { label: "تأیید شده", value: "paid" },
              { label: "در انتظار تأیید", value: "unpaid" },
            ]}
          />

          {!isPending && !isError && reservations.length > 0 && (
            <QuantityButton
              rowsOfPage={rowsOfPage}
              setRowsOfPage={setRowsOfPage}
            />
          )}
        </div>
      </motion.div>

      {/* Summary */}
      {!isPending && !isError && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-4 grid grid-cols-3 gap-2 sm:mb-5 sm:flex sm:flex-wrap sm:gap-3"
        >
          {[
            {
              label: "تعداد رزروها",
              count: reservations.length,
              color: "text-gray-800 dark:text-white",
            },
            {
              label: "تأیید شده",
              count: confirmedCount,
              color: "text-[#008C78]",
            },
            {
              label: "در انتظار",
              count: waitingCount,
              color: "text-orange-500",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="min-w-0 rounded-xl border border-gray-200 bg-white px-2.5 py-3 dark:border-[#414b61] dark:bg-[#283046] sm:px-4"
            >
              <p className="truncate text-[9px] text-gray-400 sm:text-[11px]">
                {item.label}
              </p>
              <p
                className={`mt-1 text-base font-bold sm:text-lg ${item.color}`}
              >
                {item.count.toLocaleString("fa-IR")}
              </p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Loading */}
      {isPending && (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[165px] animate-pulse rounded-2xl border border-gray-100 bg-white dark:border-[#414b61] dark:bg-[#283046] sm:h-[190px]"
            />
          ))}
        </div>
      )}

      {/* Error */}
      {isError && (
        <div className="rounded-2xl border border-red-100 bg-red-50 py-10 text-center text-xs text-red-500 dark:border-red-900/30 dark:bg-red-950/20 sm:py-12 sm:text-sm">
          خطا در دریافت اطلاعات رزروها
        </div>
      )}

      {/* Empty */}
      {!isPending && !isError && filteredReservations.length === 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-12 text-center dark:border-[#414b61] dark:bg-[#283046] sm:py-16"
        >
          <BookOpen
            size={26}
            strokeWidth={1.5}
            className="mx-auto mb-3 text-gray-300"
          />

          <p className="text-xs font-semibold text-gray-600 dark:text-gray-200 sm:text-sm">
            دوره‌ای با این مشخصات پیدا نشد.
          </p>

          <p className="mt-2 text-[10px] text-gray-400 sm:text-xs">
            عبارت جستجو یا فیلتر انتخابی را تغییر دهید.
          </p>
        </motion.div>
      )}

      {/* Reservation Cards */}
      {!isPending && !isError && (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid min-w-0 grid-cols-1 gap-3 xl:grid-cols-2 sm:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleReservations.map((reservation) => (
              <motion.div
                key={reservation.id}
                layout
                variants={cardVariants}
                exit="exit"
                whileHover={{
                  y: -3,
                  transition: { duration: 0.2 },
                }}
                className="group relative min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white p-3 transition-colors duration-300 hover:border-[#008C78]/40 dark:border-[#414b61] dark:bg-[#283046] sm:rounded-2xl sm:p-4"
              >
                {/* Top */}
                <div className="flex items-start justify-between gap-2.5 sm:gap-3">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                      <BookOpen size={18} strokeWidth={1.7} />
                    </div>

                    <div className="min-w-0">
                      <h3
                        title={reservation.courseName}
                        className="line-clamp-2 text-xs font-bold leading-5 text-gray-800 dark:text-white sm:text-sm sm:leading-6"
                      >
                        {reservation.courseName || "بدون نام"}
                      </h3>

                      <p className="mt-0.5 text-[9px] text-gray-400 sm:mt-1 sm:text-[10px]">
                        شناسه رزرو: {reservation.id}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex shrink-0 items-center gap-1 rounded-lg px-2 py-1.5 text-[9px] font-semibold sm:gap-1.5 sm:px-2.5 sm:py-2 sm:text-[10px] ${
                      reservation.accept
                        ? "bg-[#008C78]/10 text-[#008C78]"
                        : "bg-orange-50 text-orange-500 dark:bg-orange-500/10 dark:text-orange-400"
                    }`}
                  >
                    {reservation.accept ? (
                      <Check size={12} />
                    ) : (
                      <Clock3 size={12} />
                    )}

                    {reservation.accept ? "تأیید شده" : "در انتظار تأیید"}
                  </div>
                </div>

                <div className="my-3 h-px bg-gray-100 dark:bg-[#414b61] sm:my-4" />

                {/* Information */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:h-8 sm:w-8">
                      <UserRound size={14} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] text-gray-400">مدرس دوره</p>
                      <p
                        title={reservation.teacher}
                        className="mt-0.5 truncate text-[10px] font-semibold text-gray-700 dark:text-gray-200 sm:mt-1 sm:text-xs"
                      >
                        {reservation.teacher || "نامشخص"}
                      </p>
                    </div>
                  </div>

                  <div className="flex min-w-0 items-center gap-2">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-500 dark:bg-[#343d55] dark:text-gray-300 sm:h-8 sm:w-8">
                      <CalendarDays size={14} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] text-gray-400">تاریخ رزرو</p>
                      <p className="mt-0.5 text-[10px] font-semibold text-gray-700 dark:text-gray-200 sm:mt-1 sm:text-xs">
                        {formatDate(reservation.insertDate)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-3 flex items-center justify-between gap-2 border-t border-gray-100 pt-2.5 dark:border-[#414b61] sm:mt-4 sm:pt-3">
                  <span className="hidden text-[10px] text-gray-400 sm:block">
                    جزئیات و مدیریت رزرو
                  </span>

                  <div className="mr-auto flex items-center gap-2">
                    <Link
                      to={`/coursedetails/${reservation.courseId}`}
                      title="مشاهده دوره"
                      className="flex h-8 items-center gap-1.5 rounded-lg bg-[#008C78]/10 px-2.5 text-[10px] font-semibold text-[#008C78] transition-all duration-200 hover:bg-[#008C78] hover:text-white sm:h-9 sm:gap-2 sm:px-3 sm:text-[11px]"
                    >
                      <Eye size={14} />
                      مشاهده دوره
                    </Link>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setReservationToDelete(reservation)}
                      disabled={isDeleting}
                      title="حذف رزرو"
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-500 transition-colors hover:bg-red-500 hover:text-white disabled:opacity-40 dark:bg-red-500/10 dark:text-red-400 sm:h-9 sm:w-9"
                    >
                      <Trash2 size={15} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Delete Modal */}
      <AnimatePresence>
        {reservationToDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              if (!isDeleting) setReservationToDelete(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-[3px] sm:p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{
                type: "spring",
                stiffness: 350,
                damping: 27,
              }}
              onClick={(e) => e.stopPropagation()}
              dir="rtl"
              className="w-full max-w-[390px] rounded-2xl border border-gray-100 bg-white p-4 shadow-2xl dark:border-[#414b61] dark:bg-[#283046] sm:p-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400 sm:h-11 sm:w-11">
                  <Trash2 size={19} />
                </div>

                <button
                  type="button"
                  onClick={() => setReservationToDelete(null)}
                  disabled={isDeleting}
                  className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 dark:hover:bg-[#343d55]"
                >
                  <X size={18} />
                </button>
              </div>

              <h3 className="mt-4 text-sm font-bold text-gray-800 dark:text-white sm:mt-5 sm:text-base">
                حذف رزرو دوره
              </h3>

              <p className="mt-2 text-xs leading-7 text-gray-500 dark:text-gray-300 sm:mt-3 sm:text-sm">
                آیا مطمئن هستید که می‌خواهید رزرو دوره
                <span className="font-bold text-gray-700 dark:text-white">
                  {" "}
                  «{reservationToDelete.courseName}»{" "}
                </span>
                را حذف کنید؟
              </p>

              <div className="mt-5 flex gap-2.5 sm:mt-6 sm:gap-3">
                <button
                  type="button"
                  onClick={() => setReservationToDelete(null)}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl border border-gray-200 py-2.5 text-xs font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50 dark:border-[#414b61] dark:text-gray-300 dark:hover:bg-[#343d55] sm:py-3"
                >
                  انصراف
                </button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="flex-1 rounded-xl bg-red-500 py-2.5 text-xs font-semibold text-white transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-50 sm:py-3"
                >
                  {isDeleting ? "در حال حذف..." : "بله، حذف شود"}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReservedCourses;

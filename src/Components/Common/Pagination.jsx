import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const MotionButton = motion.button;

const Pagination = ({ currentPage, setCurrentPage, totalPages }) => {
  if (totalPages <= 1) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous */}
      <MotionButton
        type="button"
        onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
        disabled={currentPage <= 1}
        aria-label="صفحه قبلی"
        whileHover={{ scale: 1.08, x: 3 }}
        whileTap={{ scale: 0.88 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
        className="flex h-11 w-11 items-center justify-center rounded-[13px] cursor-pointer border bg-[#EAEAEA] shadow-sm disabled:opacity-40"
      >
        <ChevronRight size={25} />
      </MotionButton>

      {/* Page Numbers */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {Array.from({ length: totalPages }, (_, index) => {
          const page = index + 1;
          const active = currentPage === page;

          return (
            <MotionButton
              key={page}
              type="button"
              onClick={() => setCurrentPage(page)}
              whileHover={{ y: -4, scale: 1.07 }}
              whileTap={{ scale: 0.88 }}
              transition={{
                type: "spring",
                stiffness: 400,
                damping: 17,
              }}
              className={`relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-[13px] cursor-pointer px-3 py-2 shadow-sm sm:px-4 ${
                active
                  ? "bg-[#009E89] text-white"
                  : "bg-[#EAEAEA] text-gray-700"
              }`}
            >
              <AnimatePresence>
                {active && (
                  <motion.span
                    layoutId="active-pagination"
                    className="absolute inset-0 rounded-[13px] bg-[#009E89]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 28,
                    }}
                  />
                )}
              </AnimatePresence>

              <motion.span
                key={active ? `active-${page}` : `inactive-${page}`}
                initial={{ opacity: 0, y: active ? 8 : 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className={`relative z-10 ${active ? "font-bold text-white" : ""}`}
              >
                {page}
              </motion.span>
            </MotionButton>
          );
        })}
      </div>

      {/* Next */}
      <MotionButton
        type="button"
        onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
        disabled={currentPage >= totalPages}
        aria-label="صفحه بعدی"
        whileHover={{ scale: 1.08, x: -3 }}
        whileTap={{ scale: 0.88 }}
        transition={{ type: "spring", stiffness: 350, damping: 15 }}
        className="flex h-11 w-11 items-center justify-center rounded-[13px] cursor-pointer border bg-[#EAEAEA] shadow-sm disabled:opacity-40"
      >
        <ChevronLeft size={25} />
      </MotionButton>
    </motion.div>
  );
};

export default Pagination;

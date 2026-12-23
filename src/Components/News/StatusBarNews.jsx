import { Grid2X2, List, Check, ChevronDown } from "lucide-react";
import SearchBar from "./SearchBar";
import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const searchValidationSchema = Yup.object({
  search: Yup.string()
    .trim()
    .max(50, "عبارت جستجو نمی‌تواند بیشتر از ۵۰ کاراکتر باشد"),
});

const SortDropdown = ({
  value,
  onChange,
  options,
  width = "w-32",
  placeholder = "انتخاب کنید",
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={`relative ${width} min-w-0`}>
      <motion.button
        type="button"
        whileTap={reduceMotion ? undefined : { scale: 0.97 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-gray-200 bg-white px-3 text-xs text-gray-600 transition-all duration-300 hover:border-[#008F7A]/50 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#008F7A]/20 dark:border-[#303B50] dark:bg-[#111827] dark:text-gray-300 dark:hover:border-[#008F7A]/60 dark:hover:bg-[#182235] sm:text-sm"
        aria-expanded={isOpen}
      >
        <span className="truncate">{selectedOption?.label || placeholder}</span>

        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{
            type: "spring",
            stiffness: 250,
            damping: 17,
          }}
          className="shrink-0"
        >
          <ChevronDown size={16} />
        </motion.span>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: -8,
                    scale: 0.96,
                  }
            }
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: -6,
              scale: 0.97,
            }}
            transition={{
              duration: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute right-0 top-full z-50 mt-2 w-full min-w-[125px] origin-top overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-xl shadow-black/10 dark:border-[#303B50] dark:bg-[#111827] dark:shadow-black/40"
          >
            {options.map((option, index) => (
              <motion.button
                key={option.value}
                type="button"
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        x: 8,
                      }
                }
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: reduceMotion ? 0 : index * 0.045,
                  duration: 0.2,
                }}
                whileHover={
                  reduceMotion
                    ? undefined
                    : {
                        x: -3,
                      }
                }
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-right text-xs transition-colors sm:text-sm ${
                  value === option.value
                    ? "bg-[#008F7A]/10 font-semibold text-[#008F7A] dark:bg-[#008F7A]/15 dark:text-[#00B89C]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-[#1B263B] dark:hover:text-white"
                }`}
              >
                <span>{option.label}</span>

                {value === option.value && (
                  <motion.span
                    initial={{ scale: 0, rotate: -45 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 15,
                    }}
                  >
                    <Check size={15} className="text-[#008F7A]" />
                  </motion.span>
                )}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const StatusBarNews = ({
  activeTab,
  setActiveTab,
  search,
  setSearch,
  sortBy,
  setSortBy,
  rowsPerPage,
  setRowsPerPage,
  setCurrentPage,
}) => {
  const reduceMotion = useReducedMotion();

  const formik = useFormik({
    initialValues: {
      search: search,
    },
    validationSchema: searchValidationSchema,
    enableReinitialize: true,
    onSubmit: () => {},
  });

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="mt-6 w-full sm:mt-8 lg:mt-10"
    >
      <div
        dir="rtl"
        className="relative mx-auto flex w-full max-w-[1460px] flex-col items-stretch gap-3 px-3 sm:gap-4 sm:px-6 lg:mr-[20px] lg:ml-auto lg:flex-row lg:items-center lg:gap-6"
      >
        <motion.div
          dir="ltr"
          whileHover={
            reduceMotion
              ? undefined
              : {
                  y: -2,
                  transition: { duration: 0.2 },
                }
          }
          className="relative w-full min-w-0 lg:w-auto lg:shrink-0"
        >
          <SearchBar
            value={formik.values.search}
            onChange={(e) => {
              const value = e.target.value;

              formik.setFieldValue("search", value, true);
              setCurrentPage(1);

              if (value.length <= 50) {
                setSearch(value);
              }
            }}
            onBlur={formik.handleBlur}
          />

          <AnimatePresence>
            {formik.touched.search && formik.errors.search && (
              <motion.p
                initial={{ opacity: 0, y: -5, height: 0 }}
                animate={{ opacity: 1, y: 0, height: "auto" }}
                exit={{ opacity: 0, y: -5, height: 0 }}
                className="mt-1 overflow-hidden text-right text-[11px] text-red-500 sm:text-xs"
              >
                {formik.errors.search}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.div
          whileHover={
            reduceMotion
              ? undefined
              : {
                  y: -2,
                  transition: { duration: 0.25 },
                }
          }
          className="relative z-10 flex w-full min-w-0 flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-all duration-300 hover:shadow-md dark:border-[#202B40] dark:bg-[#0B1220] dark:shadow-[0_5px_20px_rgba(0,0,0,0.2)] sm:gap-4 sm:p-4 lg:ml-auto lg:h-[75px] lg:w-100 lg:flex-1 lg:flex-row lg:flex-nowrap lg:items-center lg:gap-3 lg:px-5 lg:py-3"
        >
          <h1 className="shrink-0 text-xs font-semibold text-[#1E1E1E] dark:text-gray-200 sm:text-sm lg:text-subtitle">
            مرتب سازی بر اساس :
          </h1>

          <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center lg:w-auto lg:flex-nowrap">
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              width="w-full sm:w-32"
              options={[
                { label: "جدیدترین‌ها", value: "newest" },
                { label: "قدیمی‌ترین‌ها", value: "oldest" },
              ]}
            />

            <SortDropdown
              placeholder="تعداد دوره"
              value={rowsPerPage}
              onChange={(value) => {
                setRowsPerPage(Number(value));
                setCurrentPage(1);
              }}
              width="w-full sm:w-28"
              options={[
                { label: "۵ دوره", value: 5 },
                { label: "۱۲ دوره", value: 12 },
              ]}
            />
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-gray-100 pt-3 dark:border-[#263247] sm:gap-3 sm:border-0 sm:pt-0 lg:mr-auto">
            {[
              {
                id: "reviews",
                icon: List,
                label: "نمایش لیستی",
              },
              {
                id: "details",
                icon: Grid2X2,
                label: "نمایش مربعی",
              },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  aria-label={item.label}
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(item.id)}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : {
                          scale: 1.07,
                        }
                  }
                  whileTap={reduceMotion ? undefined : { scale: 0.88 }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 18,
                  }}
                  className={`relative flex h-9 w-9 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors duration-300 sm:h-10 sm:w-10 ${
                    isActive
                      ? "border-[#008C78] bg-[#008C78] text-white"
                      : "border-gray-300 bg-white text-[#848484] hover:border-[#008C78] hover:text-[#008C78] dark:border-[#39465C] dark:bg-[#111827] dark:text-gray-400 dark:hover:border-[#008C78] dark:hover:text-[#00B89C]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="news-view-active"
                      className="absolute inset-0 rounded-full bg-[#008C78]"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 28,
                      }}
                    />
                  )}

                  <motion.span
                    className="relative z-10 flex"
                    animate={{
                      scale: isActive ? 1 : 0.92,
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <Icon size={22} className="sm:h-6 sm:w-6" />
                  </motion.span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default StatusBarNews;

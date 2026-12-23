import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight, BookOpen } from "lucide-react";

import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import useTeacherDetail from "../hooks/TeachersDetails/useTeacherDetail";

import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import AppButton from "../Components/Common/AppButton";
import CourseCards from "../Components/Landing/CourseCards";
import Loading from "../Components/auth/Loading";
import NotFound from "../Components/auth/NotFound";

import teacher4 from "../assets/Images/Rectangle 39.jpg";

const springConfig = {
  stiffness: 180,
  damping: 18,
  mass: 0.7,
};

const sectionVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.96,
  },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: (index % 6) * 0.06,
      duration: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const InteractiveCard = ({ children, className = "", intensity = 7 }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [intensity, -intensity]),
    springConfig,
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-intensity, intensity]),
    springConfig,
  );

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    event.currentTarget.style.setProperty("--mouse-x", `${(x + 0.5) * 100}%`);
    event.currentTarget.style.setProperty("--mouse-y", `${(y + 0.5) * 100}%`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className={`td-spotlight ${className}`}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        y: -4,
        transition: { duration: 0.25 },
      }}
    >
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};

const TeachersDetail = () => {
  const { id } = useParams();

  const { data: teacher, isPending, isError } = useTeacherDetail(id);

  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [currentPage, setCurrentPage] = useState(1);

  const [isOpen, setIsOpen] = useState(false);
  const [canOpenOnHover, setCanOpenOnHover] = useState(true);

  const courses = teacher?.courses ?? [];

  const filteredCourses = courses.filter((course) =>
    (course.title ?? "")
      .toLowerCase()
      .includes(submittedSearch.trim().toLowerCase()),
  );

  const totalPages = Math.ceil(filteredCourses.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentCourses = filteredCourses.slice(
    startIndex,
    startIndex + rowsPerPage,
  );

  const handleSearch = () => {
    setSubmittedSearch(search.trim());
    setCurrentPage(1);
  };

  const handleSelect = (count) => {
    setRowsPerPage(count);
    setCurrentPage(1);
    setIsOpen(false);
    setCanOpenOnHover(false);
  };

  if (isPending) return <Loading />;
  if (isError || !teacher) return <NotFound />;

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-hidden bg-[#F7F9F9] text-[#1E1E1E] transition-colors duration-300 dark:bg-[#151c2b] dark:text-gray-100"
    >
      <style>{`
        .td-spotlight {
          position: relative;
          isolation: isolate;
          transform-style: preserve-3d;
          will-change: transform;
        }

        .td-spotlight::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          z-index: 1;
          background: radial-gradient(
            300px circle at var(--mouse-x, 50%) var(--mouse-y, 50%),
            rgba(0, 158, 137, 0.13),
            transparent 65%
          );
          transition: opacity 0.3s ease;
        }

        .td-spotlight:hover::before {
          opacity: 1;
        }

        .td-profile-image {
          transition:
            transform 0.5s cubic-bezier(.2,.8,.2,1),
            box-shadow 0.4s ease;
        }

        .td-profile-image:hover {
          transform: scale(1.045) rotate(2deg);
          box-shadow:
            0 0 0 6px rgba(0, 140, 120, 0.10),
            0 12px 30px rgba(0, 140, 120, 0.16);
        }

        .td-search-input {
          transition:
            border-color 0.3s ease,
            box-shadow 0.3s ease;
        }

        .td-search-input:focus-within {
          border-color: #008C78;
          box-shadow: 0 0 0 3px rgba(0, 140, 120, 0.10);
        }

        .td-glare-button {
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }

        .td-glare-button::after {
          content: "";
          position: absolute;
          top: -100%;
          left: -80%;
          width: 45%;
          height: 300%;
          transform: rotate(25deg);
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255,255,255,0.3),
            transparent
          );
          transition: left 0.7s ease;
          pointer-events: none;
        }

        .td-glare-button:hover::after {
          left: 140%;
        }

        .td-dropdown-item {
          transition:
            background-color 0.2s ease,
            color 0.2s ease,
            padding 0.2s ease;
        }

        .td-dropdown-item:hover {
          padding-right: 20px;
        }

        @media (hover: none), (pointer: coarse) {
          .td-spotlight {
            transform: none !important;
          }

          .td-spotlight::before {
            display: none;
          }

          .td-profile-image:hover {
            transform: none;
          }
        }

        @media (max-width: 640px) {
          .td-pagination-button {
            min-width: 36px;
            min-height: 36px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .td-spotlight,
          .td-profile-image,
          .td-glare-button,
          .td-pagination-button {
            transition: none !important;
            animation: none !important;
          }
        }
      `}</style>

      <Navbar />

      <main className="mx-auto w-full max-w-350 px-4 py-7 sm:px-6 sm:py-9 lg:px-10 lg:py-12">
        {/* عنوان صفحه */}

        <motion.div
          className="flex flex-col items-center gap-4 sm:gap-5"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          <motion.nav
            className="flex flex-wrap justify-center text-center text-[11px] font-normal text-[#008C78] sm:text-sm"
            variants={sectionVariants}
          >
            <span className="mx-1">صفحه اصلی /</span>
            <span className="mx-1">اساتید /</span>
            <span className="mx-1">{teacher.fullName}</span>
          </motion.nav>

          <motion.h1
            className="max-w-full text-center text-xl font-bold leading-relaxed text-gray-900 sm:text-2xl lg:text-[32px] dark:text-white"
            variants={sectionVariants}
          >
            {teacher.fullName}
          </motion.h1>

          <motion.div
            className="h-1 w-12 rounded-full bg-[#008C78] sm:w-16"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 55, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          />
        </motion.div>

        {/* اطلاعات استاد و دوره‌ها */}

        <div className="mt-7 flex flex-col gap-6 sm:mt-9 sm:gap-8 lg:mt-11 lg:flex-row lg:items-start">
          {/* کارت استاد */}

          <motion.div
            className="mx-auto w-full max-w-[320px] shrink-0 lg:mx-0 lg:w-[270px]"
            initial={{
              opacity: 0,
              y: 25,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.7,
              delay: 0.2,
            }}
          >
            <InteractiveCard
              className="rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm sm:p-5 dark:border-[#344156] dark:bg-[#202a3d]"
              intensity={5}
            >
              <motion.div
                className="relative mx-auto mt-1 w-fit"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 160,
                  damping: 12,
                  delay: 0.35,
                }}
              >
                <motion.div
                  className="absolute -inset-2 rounded-full border border-[#008C78]/30"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 14,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <img
                  className="td-profile-image relative mx-auto h-28 w-28 rounded-full object-cover sm:h-36 sm:w-36"
                  src={teacher.pictureAddress || teacher4}
                  alt={teacher.fullName || "تصویر استاد"}
                />
              </motion.div>

              <motion.h2
                className="mt-5 text-sm font-bold text-gray-800 sm:text-base dark:text-white"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
              >
                {teacher.fullName}
              </motion.h2>

              <AnimatePresence>
                {teacher.linkdinProfileLink && (
                  <motion.a
                    href={teacher.linkdinProfileLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-xs text-[#008C78] transition-colors hover:text-[#006b5b]"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    پروفایل لینکدین
                  </motion.a>
                )}
              </AnimatePresence>

              <div className="my-5 h-px bg-gray-100 dark:bg-[#344156]" />

              <motion.div
                className="grid grid-cols-2 gap-3"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: {
                      staggerChildren: 0.12,
                      delayChildren: 0.5,
                    },
                  },
                }}
              >
                <motion.div
                  className="rounded-xl bg-[#F4FAF9] px-2 py-3 dark:bg-[#182536]"
                  variants={sectionVariants}
                  whileHover={{ y: -3 }}
                >
                  <h3 className="text-lg font-bold text-[#008C78]">
                    {courses.length}
                  </h3>
                  <p className="mt-1 text-[11px] text-gray-500 sm:text-xs dark:text-gray-400">
                    دوره‌ها
                  </p>
                </motion.div>

                <motion.div
                  className="rounded-xl bg-[#F4FAF9] px-2 py-3 dark:bg-[#182536]"
                  variants={sectionVariants}
                  whileHover={{ y: -3 }}
                >
                  <h3 className="text-lg font-bold text-[#008C78]">—</h3>
                  <p className="mt-1 text-[11px] text-gray-500 sm:text-xs dark:text-gray-400">
                    مقالات
                  </p>
                </motion.div>
              </motion.div>
            </InteractiveCard>
          </motion.div>

          {/* بخش دوره‌ها */}

          <motion.div
            className="min-w-0 flex-1"
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
              delay: 0.3,
            }}
          >
            {/* جست‌وجو و تعداد نمایش */}

            <motion.div
              className="relative z-30 flex w-full flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:p-4 dark:border-[#344156] dark:bg-[#202a3d]"
              whileHover={{
                boxShadow: "0 10px 30px rgba(0, 140, 120, 0.06)",
              }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="td-search-input flex h-11 w-full min-w-0 items-center overflow-hidden rounded-xl border border-gray-200 bg-white sm:flex-1 dark:border-[#455168] dark:bg-[#182536]"
                whileTap={{ scale: 0.995 }}
              >
                <Search className="mx-3 shrink-0 text-gray-400" size={19} />

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSearch();
                  }}
                  type="text"
                  placeholder="نام دوره..."
                  className="h-full min-w-0 flex-1 bg-transparent px-2 text-right text-sm text-gray-700 outline-none placeholder:text-gray-400 dark:text-gray-100"
                  dir="rtl"
                />
              </motion.div>

              <div
                className="relative z-40 w-full sm:w-auto sm:shrink-0"
                onMouseEnter={() => {
                  if (canOpenOnHover) setIsOpen(true);
                }}
                onMouseLeave={() => {
                  setIsOpen(false);
                  setCanOpenOnHover(true);
                }}
              >
                <motion.button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => {
                    setIsOpen((prev) => !prev);
                    setCanOpenOnHover(false);
                  }}
                  className="flex h-11 w-full items-center justify-between gap-3 rounded-xl border border-gray-200 bg-white px-4 text-xs text-gray-500 transition-colors hover:border-[#008C78] sm:min-w-[125px] sm:text-sm dark:border-[#455168] dark:bg-[#182536] dark:text-gray-300"
                  whileTap={{ scale: 0.97 }}
                >
                  <span>{rowsPerPage} دوره</span>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{
                      type: "spring",
                      stiffness: 250,
                      damping: 15,
                    }}
                  >
                    <ChevronRight size={15} className="rotate-90" />
                  </motion.span>
                </motion.button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="absolute right-0 top-full z-[100] mt-1 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl dark:border-[#455168] dark:bg-[#202a3d]"
                      initial={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: -8,
                        scale: 0.96,
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      {[3, 5, 10].map((count, index) => (
                        <motion.button
                          key={count}
                          type="button"
                          onClick={() => handleSelect(count)}
                          className={`td-dropdown-item block w-full px-3 py-3 text-center text-sm ${
                            rowsPerPage === count
                              ? "bg-[#EEFFFC] font-bold text-[#008C78] dark:bg-[#183b3a]"
                              : "text-gray-500 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#28364b]"
                          }`}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          whileTap={{ scale: 0.97 }}
                        >
                          {count} دوره
                        </motion.button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.div
                className="td-glare-button w-full rounded-xl sm:mr-auto sm:w-auto"
                whileHover={{ scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <AppButton
                  onClick={handleSearch}
                  className="h-11 w-full bg-[#008C78] text-white sm:min-w-[105px]"
                >
                  <span className="inline-flex items-center justify-center gap-2 text-sm">
                    <Search size={16} />
                    جستجو
                  </span>
                </AppButton>
              </motion.div>
            </motion.div>

            {/* کارت‌های دوره */}

            <AnimatePresence mode="wait">
              {currentCourses.length > 0 ? (
                <motion.div
                  key={`${currentPage}-${submittedSearch}-${rowsPerPage}`}
                  className="relative z-0 mt-5 grid w-full grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3"
                  initial="hidden"
                  animate="visible"
                  exit={{
                    opacity: 0,
                    y: 12,
                    transition: { duration: 0.2 },
                  }}
                  variants={{
                    hidden: {},
                    visible: {
                      transition: {
                        staggerChildren: 0.07,
                      },
                    },
                  }}
                >
                  {currentCourses.map((course, index) => (
                    <motion.div
                      key={course.courseId}
                      custom={index}
                      variants={cardVariants}
                      className="h-full min-w-0"
                    >
                      <Link
                        to={`/coursedetails/${course.courseId}`}
                        className="block h-full"
                      >
                        <InteractiveCard
                          className="h-full rounded-2xl"
                          intensity={5}
                        >
                          <CourseCards course={course} />
                        </InteractiveCard>
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="mt-5 rounded-2xl border border-gray-100 bg-white px-4 py-10 text-center text-gray-500 shadow-sm sm:mt-7 sm:py-14 dark:border-[#344156] dark:bg-[#202a3d] dark:text-gray-400"
                  initial={{
                    opacity: 0,
                    y: 15,
                    scale: 0.97,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.96,
                  }}
                  transition={{ duration: 0.35 }}
                >
                  <motion.div
                    className="mb-3 flex justify-center"
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                    }}
                  >
                    <BookOpen size={30} className="text-[#008C78]" />
                  </motion.div>

                  <p className="text-sm sm:text-base">دوره‌ای پیدا نشد.</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* صفحه‌بندی */}

            {totalPages > 1 && (
              <motion.div
                className="mt-8 flex flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2"
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.15,
                }}
              >
                <motion.button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.max(1, prev - 1))
                  }
                  disabled={currentPage === 1}
                  className="td-pagination-button flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10 dark:border-[#455168] dark:bg-[#202a3d] dark:text-gray-200"
                  aria-label="صفحه قبلی"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronRight size={19} />
                </motion.button>

                {Array.from({ length: totalPages }, (_, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => setCurrentPage(index + 1)}
                    className={`td-pagination-button relative flex h-9 min-w-9 items-center justify-center rounded-xl px-2.5 text-sm shadow-sm sm:h-10 sm:min-w-10 sm:px-3 ${
                      currentPage === index + 1
                        ? "text-white"
                        : "border border-gray-200 bg-white text-gray-600 dark:border-[#455168] dark:bg-[#202a3d] dark:text-gray-200"
                    }`}
                    whileHover={{ y: -2, scale: 1.04 }}
                    whileTap={{ scale: 0.92 }}
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 18,
                    }}
                  >
                    {currentPage === index + 1 && (
                      <motion.span
                        layoutId="teacher-detail-active-page"
                        className="absolute inset-0 rounded-xl bg-[#009E89]"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                      />
                    )}

                    <span className="relative z-10">{index + 1}</span>
                  </motion.button>
                ))}

                <motion.button
                  type="button"
                  onClick={() =>
                    setCurrentPage((prev) => Math.min(totalPages, prev + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="td-pagination-button flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10 dark:border-[#455168] dark:bg-[#202a3d] dark:text-gray-200"
                  aria-label="صفحه بعدی"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <ChevronLeft size={19} />
                </motion.button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TeachersDetail;

import { useState } from "react";
import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import AppButton from "../Components/Common/AppButton";
import useCompareCourses from "../hooks/CourseDetail/useCompareCourses";
import {
  ChevronDown,
  ChevronUp,
  Check,
  Search,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  List,
  SlidersHorizontal,
  X,
  GitCompareArrows,
  RotateCcw,
} from "lucide-react";
import {
  DateField,
  Label,
  Checkbox,
  CheckboxGroup,
  Slider,
} from "@heroui/react";
import { Calendar } from "@gravity-ui/icons";
import { AnimatePresence, motion } from "motion/react";
import CourseCards from "../Components/Landing/CourseCards";
import useCourses from "../hooks/Courses/useCourses";
import { parseDate } from "@internationalized/date";
import { toast } from "sonner";
import BackToTop from "../Components/Common/BackToTop";

const normalizeDate = (date) => {
  if (!date) return "";

  const parts = date.split("-").map(Number);

  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return "";
  }

  const [year, month, day] = parts;

  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const FilterTitle = ({
  title,
  filter,
  isOpen,
  toggleFilter,
  titleClassName = "",
}) => (
  <button
    type="button"
    onClick={() => toggleFilter(filter)}
    aria-expanded={isOpen}
    className="flex w-full items-center justify-between gap-3 text-right"
  >
    <span
      className={`text-sm font-semibold text-gray-800 dark:text-gray-100 sm:text-base ${titleClassName}`}
    >
      {title}
    </span>

    <ChevronUp
      size={19}
      className={`shrink-0 text-gray-500 transition-transform duration-300 dark:text-gray-400 ${
        isOpen ? "" : "rotate-180"
      }`}
    />
  </button>
);

const FilterCard = ({
  title,
  filter,
  children,
  isOpen,
  toggleFilter,
  className = "",
  titleClassName = "",
}) => (
  <motion.div
    layout
    transition={{ duration: 0.22, ease: "easeOut" }}
    className={`group w-full rounded-2xl border border-gray-100 bg-white p-4 shadow-sm transition-shadow duration-300 hover:border-[#008C78]/20 hover:shadow-[0_10px_30px_rgba(0,140,120,0.07)] dark:border-[#3b4253] dark:bg-[#283046] sm:p-5 ${className}`}
  >
    <FilterTitle
      title={title}
      filter={filter}
      isOpen={isOpen[filter]}
      toggleFilter={toggleFilter}
      titleClassName={titleClassName}
    />

    <AnimatePresence initial={false}>
      {isOpen[filter] && (
        <motion.div
          key="filter-content"
          initial={{ height: 0, opacity: 0, y: -5 }}
          animate={{ height: "auto", opacity: 1, y: 0 }}
          exit={{ height: 0, opacity: 0, y: -5 }}
          transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <div className="mt-4 border-t border-gray-100 pt-4 dark:border-[#3b4253]">
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const CourseSkeleton = () => (
  <div className="flex min-h-[260px] w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-[#3b4253] dark:bg-[#283046] sm:min-h-[360px] sm:rounded-3xl">
    <div className="h-28 w-full skeleton-shimmer sm:h-48" />

    <div className="relative z-10 -mt-5 flex flex-1 flex-col rounded-t-2xl bg-white px-3 pb-3 pt-4 dark:bg-[#283046] sm:-mt-8 sm:rounded-t-[28px] sm:px-5 sm:pb-4 sm:pt-5">
      <div className="mt-2 h-4 w-3/4 rounded-md skeleton-shimmer sm:h-5" />

      <div className="mt-3 space-y-2 sm:mt-4 sm:space-y-3">
        <div className="h-2.5 w-full rounded-md skeleton-shimmer sm:h-3" />
        <div className="h-2.5 w-full rounded-md skeleton-shimmer sm:h-3" />
        <div className="h-2.5 w-2/3 rounded-md skeleton-shimmer sm:h-3" />
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 pt-4 sm:gap-3 sm:pt-5">
        <div className="h-3 w-16 rounded-md skeleton-shimmer sm:h-4 sm:w-24" />
        <div className="h-3 w-14 rounded-md skeleton-shimmer sm:h-4 sm:w-20" />
      </div>

      <div className="mt-4 flex items-end justify-between gap-2 sm:mt-5 sm:gap-3">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="h-3 w-3 rounded-full skeleton-shimmer sm:h-4 sm:w-4" />
          <div className="h-3 w-6 rounded-md skeleton-shimmer sm:h-4 sm:w-8" />
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="h-2.5 w-8 rounded-md skeleton-shimmer sm:h-3 sm:w-10" />
          <div className="h-4 w-20 rounded-md skeleton-shimmer sm:h-5 sm:w-28" />
        </div>
      </div>
    </div>
  </div>
);

const CoursesError = ({ onRetry, isFetching }) => (
  <section
    dir="rtl"
    className="col-span-full flex w-full flex-col items-center gap-3 rounded-2xl border border-red-100 bg-white px-4 py-10 text-center dark:border-red-900/30 dark:bg-[#283046]"
  >
    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500 dark:bg-red-500/10">
      <RotateCcw size={22} />
    </div>

    <h3 className="text-base font-bold text-red-500">
      دریافت دوره‌ها با مشکل مواجه شد!
    </h3>

    <p className="text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
      لطفاً اتصال اینترنت خود را بررسی کنید.
    </p>

    <AppButton onClick={onRetry} disabled={isFetching}>
      {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
    </AppButton>
  </section>
);

const SortDropdown = ({ value, onChange, options, width = "w-full" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={`relative ${width}`}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-gray-200 bg-gray-50 px-3 text-xs text-gray-700 transition-colors hover:border-[#008C78]/40 dark:border-[#3b4253] dark:bg-[#202a3d] dark:text-gray-200 dark:hover:border-[#008C78]/60 sm:text-sm"
        aria-expanded={isOpen}
      >
        <span className="truncate">{selectedOption?.label}</span>

        <ChevronDown
          size={15}
          className={`shrink-0 text-gray-500 transition-transform duration-200 dark:text-gray-400 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-xl border border-gray-100 bg-white p-1.5 shadow-xl shadow-slate-900/10 dark:border-[#3b4253] dark:bg-[#283046]"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-right text-xs transition-colors sm:text-sm ${
                  value === option.value
                    ? "bg-[#008F7A]/10 font-semibold text-[#008F7A]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-[#343d55] dark:hover:text-white"
                }`}
              >
                {option.label}

                {value === option.value && (
                  <Check size={15} className="shrink-0 text-[#008F7A]" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const getCourseDescription = (describe) => {
  try {
    const parsed =
      typeof describe === "string" ? JSON.parse(describe) : describe;

    return (parsed?.blocks ?? [])
      .filter((block) => block.type === "paragraph")
      .map((block) => block.data?.text)
      .filter(Boolean)
      .join("\n");
  } catch {
    return "";
  }
};

const Course = () => {
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [comparisonAnalysis, setComparisonAnalysis] = useState("");
  const [isAnalysisLoading, setIsAnalysisLoading] = useState(false);
  const [analysisError, setAnalysisError] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("newest");
  const [rowsPerPage, setRowsPerPage] = useState(12);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const [isOpen, setIsOpen] = useState({
    date: true,
    level: true,
    teachers: true,
    technologies: true,
    price: true,
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [selectedLevels, setSelectedLevels] = useState([]);
  const [selectedTeachers, setSelectedTeachers] = useState([]);
  const [selectedTechnologies, setSelectedTechnologies] = useState([]);
  const [priceRange, setPriceRange] = useState([20, 80]);

  const selectedCourseIds = selectedCourses.map((course) => course.courseId);
  const compareQueries = useCompareCourses(selectedCourseIds);

  const isCompareLoading = compareQueries.some((query) => query.isLoading);
  const hasCompareError = compareQueries.some((query) => query.isError);

  const detailedCourses = compareQueries
    .map((query) => query.data)
    .filter(Boolean);

  const comparableCourses = detailedCourses.map((course) => ({
    courseId: course.courseId,
    title: course.title,
    description: getCourseDescription(course.describe),
    rating: course.courseRate ?? null,
    studentCount: course.studentCount ?? null,
    level: course.courseLevelName ?? "-",
    status: course.courseStatusName ?? "-",
  }));

  const isCompareReady =
    selectedCourses.length >= 2 &&
    comparableCourses.length === selectedCourses.length &&
    !isCompareLoading &&
    !hasCompareError;

  const compareButtonDisabled = !isCompareReady;

  const handleCompareAnalysis = async () => {
    if (!isCompareReady || isAnalysisLoading) return;

    setIsAnalysisLoading(true);
    setAnalysisError("");
    setComparisonAnalysis("");

    try {
      const response = await fetch(
        "http://localhost:3001/api/compare-courses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            courses: comparableCourses,
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در تحلیل دوره‌ها");
      }

      setComparisonAnalysis(data.content);
    } catch (error) {
      console.error("Course Comparison Error:", error);
      setAnalysisError(error.message);
    } finally {
      setIsAnalysisLoading(false);
    }
  };

  const toggleCompare = (course) => {
    setSelectedCourses((prev) => {
      const isSelected = prev.some((item) => item.courseId === course.courseId);

      if (isSelected) {
        return prev.filter((item) => item.courseId !== course.courseId);
      }

      if (prev.length >= 4) {
        toast.error("حداکثر می‌توانید ۴ دوره را مقایسه کنید.");
        return prev;
      }

      return [...prev, course];
    });
  };

  const cardsPerPage = rowsPerPage;

  const { data, isLoading, isError, refetch, isFetching } = useCourses(
    currentPage,
    cardsPerPage,
    searchQuery,
  );

  const allCourses = data?.courseFilterDtos ?? [];
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const courses = allCourses.filter((course) => {
    const matchesTeacher =
      selectedTeachers.length === 0 ||
      selectedTeachers.includes(course.teacherName);

    const matchesTechnology =
      selectedTechnologies.length === 0 ||
      selectedTechnologies.some((technology) =>
        course.technologyList?.toLowerCase().includes(technology.toLowerCase()),
      );

    const matchesLevel =
      selectedLevels.length === 0 || selectedLevels.includes(course.levelName);

    const searchableText = [
      course.title,
      course.miniDescribe,
      course.teacherName,
      course.technologyList,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      !normalizedQuery || searchableText.includes(normalizedQuery);

    const courseStart = course.startTime?.slice(0, 10) ?? "";
    const courseEnd = course.endTime?.slice(0, 10) ?? "";

    const start = normalizeDate(startDate);
    const end = normalizeDate(endDate);

    const matchesStartDate = !start || courseStart >= start;
    const matchesEndDate = !end || courseEnd <= end;

    return (
      matchesSearch &&
      matchesLevel &&
      matchesTeacher &&
      matchesTechnology &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  const totalCards = data?.totalCount ?? 0;
  const totalPages = Math.ceil(totalCards / rowsPerPage);

  const sortedCourses = [...courses].sort((a, b) => {
    if (sortBy === "newest") {
      return new Date(b.startTime || 0) - new Date(a.startTime || 0);
    }

    if (sortBy === "oldest") {
      return new Date(a.startTime || 0) - new Date(b.startTime || 0);
    }

    if (sortBy === "cheapest") {
      return (a.cost ?? 0) - (b.cost ?? 0);
    }

    if (sortBy === "expensive") {
      return (b.cost ?? 0) - (a.cost ?? 0);
    }

    return 0;
  });

  const resultsCount = courses.length;

  const toggleFilter = (filter) => {
    setIsOpen((prev) => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  };

  const clearAllFilters = () => {
    setSearchQuery("");
    setStartDate("");
    setEndDate("");
    setSelectedLevels([]);
    setSelectedTeachers([]);
    setSelectedTechnologies([]);
    setPriceRange([20, 80]);
    setCurrentPage(1);
  };

  const activeFilters = [
    ...(searchQuery.trim()
      ? [
          {
            key: "search",
            label: `جستجو: ${searchQuery}`,
            clear: () => setSearchQuery(""),
          },
        ]
      : []),
    ...selectedLevels.map((value) => ({
      key: `level-${value}`,
      label: value,
      clear: () =>
        setSelectedLevels((prev) => prev.filter((item) => item !== value)),
    })),
    ...selectedTeachers.map((value) => ({
      key: `teacher-${value}`,
      label: value,
      clear: () =>
        setSelectedTeachers((prev) => prev.filter((item) => item !== value)),
    })),
    ...selectedTechnologies.map((value) => ({
      key: `tech-${value}`,
      label: value,
      clear: () =>
        setSelectedTechnologies((prev) =>
          prev.filter((item) => item !== value),
        ),
    })),
    ...(startDate
      ? [
          {
            key: "start",
            label: `از ${startDate}`,
            clear: () => setStartDate(""),
          },
        ]
      : []),
    ...(endDate
      ? [
          {
            key: "end",
            label: `تا ${endDate}`,
            clear: () => setEndDate(""),
          },
        ]
      : []),
  ];

  const filterCount =
    selectedLevels.length +
    selectedTeachers.length +
    selectedTechnologies.length +
    Number(Boolean(startDate)) +
    Number(Boolean(endDate));

  const comparisonFeatures = [
    {
      label: "سطح دوره",
      value: (course) => course.level || "ثبت نشده",
    },
    {
      label: "امتیاز",
      value: (course) =>
        course.rating != null
          ? `${Number(course.rating).toFixed(1)} از 5`
          : "ثبت نشده",
    },
    {
      label: "تعداد دانشجو",
      value: (course) =>
        course.studentCount != null
          ? course.studentCount.toLocaleString("fa-IR")
          : "ثبت نشده",
    },
    {
      label: "وضعیت دوره",
      value: (course) => course.status || "ثبت نشده",
    },
    {
      label: "محتوای دوره",
      value: (course) => course.description || "توضیحی ثبت نشده",
    },
  ];

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-x-clip bg-[#F3F4F6] text-gray-900 dark:bg-[#151b2b] dark:text-gray-100"
    >
      <Navbar />

      {/* Breadcrumb */}
      <nav className="mt-7 flex justify-center px-4 text-[10px] font-medium text-[#008C78] sm:mt-10 sm:text-sm">
        <span>صفحه اصلی</span>
        <span className="mx-2 opacity-50">/</span>
        <span>دوره‌های آموزشی</span>
      </nav>

      {/* Page Heading */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-1 px-4 pb-5 pt-6 sm:flex-row sm:gap-2 sm:pb-8 sm:pt-10"
      >
        <h1 className="text-center text-xl font-extrabold text-gray-900 dark:text-white sm:text-[clamp(24px,3vw,32px)]">
          دوره‌های آموزشی
        </h1>

        <h2 className="text-xs font-normal text-[#848484] dark:text-gray-400 sm:mt-3 sm:text-subtitle">
          ({resultsCount} نتیجه)
        </h2>
      </motion.div>

      {/* Search and Sorting */}
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-375 flex-col gap-3 px-3 sm:px-6 lg:flex-row-reverse lg:items-center lg:gap-4 lg:px-[clamp(16px,4vw,50px)]"
      >
        <div className="flex h-11 w-full items-center gap-2.5 rounded-2xl border border-gray-100 bg-white px-3.5 shadow-sm transition-colors focus-within:border-[#008C78]/40 dark:border-[#3b4253] dark:bg-[#283046] lg:order-1 lg:h-12 lg:max-w-70">
          <Search
            size={18}
            className="shrink-0 text-gray-400 dark:text-gray-500"
          />

          <input
            type="text"
            dir="rtl"
            placeholder="جستجوی نام دوره، مدرس یا تکنولوژی..."
            autoComplete="off"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setCurrentPage(1);
            }}
            className="min-w-0 flex-1 bg-transparent text-xs text-gray-800 outline-none placeholder:text-gray-400 dark:text-gray-100 dark:placeholder:text-gray-500 sm:text-sm"
          />

          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="rounded-full p-1 text-gray-400 hover:bg-gray-100 dark:hover:bg-[#343d55]"
              aria-label="پاک کردن جستجو"
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm dark:border-[#3b4253] dark:bg-[#283046] sm:flex-row sm:items-center sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="shrink-0 text-xs font-semibold text-gray-700 dark:text-gray-200 sm:text-sm">
              مرتب‌سازی بر اساس:
            </h2>

            <div className="flex items-center gap-1.5 sm:hidden">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="نمایش شبکه‌ای"
                className={`rounded-lg p-2 transition ${
                  viewMode === "grid"
                    ? "bg-[#008C78] text-white"
                    : "bg-gray-100 text-gray-500 dark:bg-[#202a3d] dark:text-gray-400"
                }`}
              >
                <Grid2X2 size={17} />
              </button>

              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="نمایش لیستی"
                className={`rounded-lg p-2 transition ${
                  viewMode === "list"
                    ? "bg-[#008C78] text-white"
                    : "bg-gray-100 text-gray-500 dark:bg-[#202a3d] dark:text-gray-400"
                }`}
              >
                <List size={17} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-1 sm:items-center">
            <SortDropdown
              value={sortBy}
              onChange={setSortBy}
              options={[
                { label: "جدیدترین‌ها", value: "newest" },
                { label: "قدیمی‌ترین‌ها", value: "oldest" },
                { label: "ارزان‌ترین‌ها", value: "cheapest" },
                { label: "گران‌ترین‌ها", value: "expensive" },
              ]}
              width="w-full sm:w-32"
            />

            <SortDropdown
              value={rowsPerPage}
              onChange={(value) => {
                setRowsPerPage(Number(value));
                setCurrentPage(1);
              }}
              width="w-full sm:w-28"
              options={[
                { label: "۵ دوره", value: 5 },
                { label: "۱۲ دوره", value: 12 },
                { label: "۲۴ دوره", value: 24 },
              ]}
            />
          </div>

          <div className="mr-auto hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-label="نمایش لیستی"
              className={`cursor-pointer rounded-xl border p-2 transition ${
                viewMode === "list"
                  ? "border-[#009E89] bg-[#009E89] text-white"
                  : "border-gray-200 bg-gray-50 text-gray-500 dark:border-[#3b4253] dark:bg-[#202a3d] dark:text-gray-400"
              }`}
            >
              <List size={19} />
            </button>

            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-label="نمایش شبکه‌ای"
              className={`cursor-pointer rounded-xl border p-2 transition ${
                viewMode === "grid"
                  ? "border-[#009E89] bg-[#009E89] text-white"
                  : "border-gray-200 bg-gray-50 text-gray-500 dark:border-[#3b4253] dark:bg-[#202a3d] dark:text-gray-400"
              }`}
            >
              <Grid2X2 size={19} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Active Filters */}
      <AnimatePresence>
        {activeFilters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -8 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -8 }}
            className="mx-auto mt-3 flex max-w-375 flex-wrap items-center gap-2 overflow-hidden px-3 sm:px-6 lg:px-[clamp(16px,4vw,50px)]"
            dir="rtl"
          >
            <span className="ml-1 text-[10px] font-semibold text-gray-500 dark:text-gray-400 sm:text-xs">
              فیلترهای فعال
            </span>

            {activeFilters.map((filter) => (
              <motion.button
                layout
                key={filter.key}
                type="button"
                onClick={() => {
                  filter.clear();
                  setCurrentPage(1);
                }}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#008C78]/15 bg-[#008C78]/[0.07] px-2.5 py-1.5 text-[10px] font-medium text-[#007565] transition hover:bg-[#008C78]/[0.12] dark:border-[#008C78]/30 dark:bg-[#008C78]/10 dark:text-[#5bd5c0] sm:px-3 sm:text-xs"
              >
                <span className="truncate">{filter.label}</span>
                <X size={12} className="shrink-0" />
              </motion.button>
            ))}

            <button
              type="button"
              onClick={clearAllFilters}
              className="mr-1 text-[10px] font-semibold text-red-500 underline-offset-4 hover:underline sm:text-xs"
            >
              پاک کردن همه
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="mx-auto mt-5 flex max-w-375 flex-col gap-4 px-3 pb-10 sm:mt-7 sm:gap-6 sm:px-6 lg:flex-row-reverse lg:items-start lg:px-[clamp(16px,4vw,50px)]">
        {/* Filters */}
        <aside
          dir="rtl"
          className="order-first flex w-full shrink-0 flex-col gap-3 self-start lg:order-none lg:w-[clamp(240px,23vw,280px)] lg:gap-4"
        >
          <button
            type="button"
            onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
            aria-expanded={isMobileFiltersOpen}
            className="flex w-full items-center justify-between rounded-2xl border border-gray-100 bg-white px-4 py-3.5 shadow-sm dark:border-[#3b4253] dark:bg-[#283046] lg:hidden"
          >
            <span className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] dark:bg-[#008C78]/15">
                <SlidersHorizontal size={17} />
              </span>

              <span className="text-sm font-bold text-gray-800 dark:text-gray-100">
                فیلتر دوره‌ها
              </span>

              {filterCount > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#008C78] px-1.5 text-[10px] font-bold text-white">
                  {filterCount}
                </span>
              )}
            </span>

            <ChevronDown
              size={19}
              className={`text-gray-500 transition-transform duration-300 dark:text-gray-400 ${
                isMobileFiltersOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          <AnimatePresence initial={false}>
            {isMobileFiltersOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0, y: -8 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-3 overflow-hidden lg:hidden"
              >
                <FilterCard
                  title="تاریخ شروع و پایان"
                  filter="date"
                  isOpen={isOpen}
                  toggleFilter={toggleFilter}
                >
                  <DateField
                    className="w-full gap-2"
                    name="start-date-mobile"
                    value={startDate ? parseDate(startDate) : null}
                    onChange={(value) => {
                      const newDate = value?.toString() ?? "";

                      if (newDate && endDate && newDate > endDate) {
                        toast.error(
                          "تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد.",
                        );
                        return;
                      }

                      setStartDate(newDate);
                      setCurrentPage(1);
                    }}
                  >
                    <Label className="text-xs text-gray-600 dark:text-gray-300">
                      شروع
                    </Label>
                    <DateField.Group className="flex h-11 w-full items-center rounded-xl border border-gray-200 bg-gray-50 px-3 dark:border-[#3b4253] dark:bg-[#202a3d]">
                      <DateField.Input className="flex flex-1 items-center text-xs text-gray-700 outline-none dark:text-gray-100">
                        {(segment) => <DateField.Segment segment={segment} />}
                      </DateField.Input>
                      <DateField.Suffix>
                        <Calendar className="size-4 text-gray-400" />
                      </DateField.Suffix>
                    </DateField.Group>
                  </DateField>

                  <DateField
                    className="mt-3 w-full gap-2"
                    name="end-date-mobile"
                    value={endDate ? parseDate(endDate) : null}
                    onChange={(value) => {
                      const newDate = value?.toString() ?? "";

                      if (newDate && startDate && newDate < startDate) {
                        toast.error(
                          "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.",
                        );
                        return;
                      }

                      setEndDate(newDate);
                      setCurrentPage(1);
                    }}
                  >
                    <Label className="text-xs text-gray-600 dark:text-gray-300">
                      پایان
                    </Label>
                    <DateField.Group className="flex h-11 w-full items-center rounded-xl border border-gray-200 bg-gray-50 px-3 dark:border-[#3b4253] dark:bg-[#202a3d]">
                      <DateField.Input className="flex flex-1 items-center text-xs text-gray-700 outline-none dark:text-gray-100">
                        {(segment) => <DateField.Segment segment={segment} />}
                      </DateField.Input>
                      <DateField.Suffix>
                        <Calendar className="size-4 text-gray-400" />
                      </DateField.Suffix>
                    </DateField.Group>
                  </DateField>
                </FilterCard>

                <FilterCard
                  title="سطح دوره"
                  filter="level"
                  isOpen={isOpen}
                  toggleFilter={toggleFilter}
                >
                  <CheckboxGroup
                    name="level-mobile"
                    aria-label="سطح دوره"
                    className="flex flex-col gap-3"
                    value={selectedLevels}
                    onChange={(levels) => {
                      setSelectedLevels(levels);
                      setCurrentPage(1);
                    }}
                  >
                    {[
                      { value: "Legend", label: "حرفه‌ای" },
                      { value: "متوسط", label: "متوسط" },
                      { value: "پروژه محور", label: "پروژه محور" },
                      { value: "دشوار", label: "دشوار" },
                    ].map((item) => (
                      <Checkbox key={item.value} value={item.value}>
                        <Checkbox.Content>
                          <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                            <Checkbox.Indicator className="text-white" />
                          </Checkbox.Control>
                          <span className="text-xs text-gray-700 dark:text-gray-200">
                            {item.label}
                          </span>
                        </Checkbox.Content>
                      </Checkbox>
                    ))}
                  </CheckboxGroup>
                </FilterCard>

                <FilterCard
                  title="اساتید"
                  filter="teachers"
                  isOpen={isOpen}
                  toggleFilter={toggleFilter}
                >
                  <CheckboxGroup
                    name="teachers-mobile"
                    aria-label="اساتید"
                    className="flex flex-col gap-3"
                    value={selectedTeachers}
                    onChange={(teachers) => {
                      setSelectedTeachers(teachers);
                      setCurrentPage(1);
                    }}
                  >
                    {["محمدرضا ساداتی", "استاد بحرالعلوم"].map((teacher) => (
                      <Checkbox key={teacher} value={teacher}>
                        <Checkbox.Content>
                          <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                            <Checkbox.Indicator className="text-white" />
                          </Checkbox.Control>
                          <span className="text-xs text-gray-700 dark:text-gray-200">
                            {teacher === "استاد بحرالعلوم"
                              ? "محمد بحرالعلوم"
                              : teacher}
                          </span>
                        </Checkbox.Content>
                      </Checkbox>
                    ))}
                  </CheckboxGroup>
                </FilterCard>

                <FilterCard
                  title="تکنولوژی‌ها"
                  filter="technologies"
                  isOpen={isOpen}
                  toggleFilter={toggleFilter}
                >
                  <CheckboxGroup
                    name="technologies-mobile"
                    aria-label="تکنولوژی‌ها"
                    className="flex flex-col gap-3"
                    value={selectedTechnologies}
                    onChange={(technologies) => {
                      setSelectedTechnologies(technologies);
                      setCurrentPage(1);
                    }}
                  >
                    {[
                      { value: "Front-End", label: "فرانت اند" },
                      { value: "Back-End", label: "بک اند" },
                      { value: "UX UI", label: "UX/UI" },
                    ].map((item) => (
                      <Checkbox key={item.value} value={item.value}>
                        <Checkbox.Content>
                          <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                            <Checkbox.Indicator className="text-white" />
                          </Checkbox.Control>
                          <span className="text-xs text-gray-700 dark:text-gray-200">
                            {item.label}
                          </span>
                        </Checkbox.Content>
                      </Checkbox>
                    ))}
                  </CheckboxGroup>
                </FilterCard>

                <FilterCard
                  title="رنج قیمت (تومان)"
                  filter="price"
                  isOpen={isOpen}
                  toggleFilter={toggleFilter}
                >
                  <Slider
                    value={priceRange}
                    onChange={setPriceRange}
                    minValue={0}
                    maxValue={100}
                    step={1}
                    aria-label="بازه قیمت"
                  >
                    <Slider.Track>
                      {({ state }) => (
                        <>
                          <Slider.Fill />
                          {state.values.map((value, index) => (
                            <Slider.Thumb key={index} index={index} />
                          ))}
                        </>
                      )}
                    </Slider.Track>
                  </Slider>

                  <div className="mt-4 flex items-center justify-between px-2 text-sm font-medium text-gray-800 dark:text-gray-100">
                    <span>{priceRange[1].toLocaleString("fa-IR")}</span>
                    <span>{priceRange[0].toLocaleString("fa-IR")}</span>
                  </div>
                </FilterCard>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="flex h-11 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-500 transition hover:bg-red-100 dark:border-red-900/40 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/15"
                >
                  <RotateCcw size={15} />
                  پاک کردن همه فیلترها
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Desktop Filters */}
          <div className="hidden flex-col gap-4 lg:flex">
            <FilterCard
              title="تاریخ شروع برگزاری و پایان"
              filter="date"
              isOpen={isOpen}
              toggleFilter={toggleFilter}
            >
              <DateField
                className="w-full gap-3"
                name="start-date"
                value={startDate ? parseDate(startDate) : null}
                onChange={(value) => {
                  const newDate = value?.toString() ?? "";

                  if (newDate && endDate && newDate > endDate) {
                    toast.error(
                      "تاریخ شروع نمی‌تواند بعد از تاریخ پایان باشد.",
                    );
                    return;
                  }

                  setStartDate(newDate);
                  setCurrentPage(1);
                }}
              >
                <Label className="text-sm text-gray-700 dark:text-gray-200">
                  شروع
                </Label>
                <DateField.Group className="flex h-11 w-full items-center rounded-xl border border-gray-300 bg-white px-3 transition-all hover:border-[#008F7A] focus-within:border-[#008F7A] focus-within:ring-2 focus-within:ring-[#008F7A]/10 dark:border-[#3b4253] dark:bg-[#202a3d]">
                  <DateField.Input className="flex flex-1 items-center text-sm text-gray-700 outline-none dark:text-gray-100">
                    {(segment) => <DateField.Segment segment={segment} />}
                  </DateField.Input>
                  <DateField.Suffix>
                    <Calendar className="size-4 text-gray-400" />
                  </DateField.Suffix>
                </DateField.Group>
              </DateField>

              <DateField
                className="mt-3 w-full gap-3"
                name="end-date"
                value={endDate ? parseDate(endDate) : null}
                onChange={(value) => {
                  const newDate = value?.toString() ?? "";

                  if (newDate && startDate && newDate < startDate) {
                    toast.error(
                      "تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.",
                    );
                    return;
                  }

                  setEndDate(newDate);
                  setCurrentPage(1);
                }}
              >
                <Label className="text-sm text-gray-700 dark:text-gray-200">
                  پایان
                </Label>
                <DateField.Group className="flex h-11 w-full items-center rounded-xl border border-gray-300 bg-white px-3 transition-all hover:border-[#008F7A] focus-within:border-[#008F7A] focus-within:ring-2 focus-within:ring-[#008F7A]/10 dark:border-[#3b4253] dark:bg-[#202a3d]">
                  <DateField.Input className="flex flex-1 items-center text-sm text-gray-700 outline-none dark:text-gray-100">
                    {(segment) => <DateField.Segment segment={segment} />}
                  </DateField.Input>
                  <DateField.Suffix>
                    <Calendar className="size-4 text-gray-400" />
                  </DateField.Suffix>
                </DateField.Group>
              </DateField>
            </FilterCard>

            <FilterCard
              title="سطح دوره"
              filter="level"
              isOpen={isOpen}
              toggleFilter={toggleFilter}
            >
              <CheckboxGroup
                name="level"
                aria-label="سطح دوره"
                className="flex flex-col gap-3"
                value={selectedLevels}
                onChange={(levels) => {
                  setSelectedLevels(levels);
                  setCurrentPage(1);
                }}
              >
                {[
                  { value: "Legend", label: "حرفه‌ای" },
                  { value: "متوسط", label: "متوسط" },
                  { value: "پروژه محور", label: "پروژه محور" },
                  { value: "دشوار", label: "دشوار" },
                ].map((item) => (
                  <Checkbox key={item.value} value={item.value}>
                    <Checkbox.Content>
                      <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                        <Checkbox.Indicator className="text-white" />
                      </Checkbox.Control>
                      <span className="text-sm text-gray-700 dark:text-gray-200">
                        {item.label}
                      </span>
                    </Checkbox.Content>
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </FilterCard>

            <FilterCard
              title="اساتید"
              filter="teachers"
              isOpen={isOpen}
              toggleFilter={toggleFilter}
            >
              <CheckboxGroup
                name="teachers"
                aria-label="اساتید"
                className="flex flex-col gap-3"
                value={selectedTeachers}
                onChange={(teachers) => {
                  setSelectedTeachers(teachers);
                  setCurrentPage(1);
                }}
              >
                {["محمدرضا ساداتی", "استاد بحرالعلوم"].map((teacher) => (
                  <Checkbox key={teacher} value={teacher}>
                    <Checkbox.Content>
                      <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                        <Checkbox.Indicator className="text-white" />
                      </Checkbox.Control>
                      <span className="text-sm text-gray-700 dark:text-gray-200">
                        {teacher === "استاد بحرالعلوم"
                          ? "محمد بحرالعلوم"
                          : teacher}
                      </span>
                    </Checkbox.Content>
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </FilterCard>

            <FilterCard
              title="تکنولوژی‌ها"
              filter="technologies"
              isOpen={isOpen}
              toggleFilter={toggleFilter}
            >
              <CheckboxGroup
                name="technologies"
                aria-label="تکنولوژی‌ها"
                className="flex flex-col gap-3"
                value={selectedTechnologies}
                onChange={(technologies) => {
                  setSelectedTechnologies(technologies);
                  setCurrentPage(1);
                }}
              >
                {[
                  { value: "Front-End", label: "فرانت اند" },
                  { value: "Back-End", label: "بک اند" },
                  { value: "UX UI", label: "UX/UI" },
                ].map((item) => (
                  <Checkbox key={item.value} value={item.value}>
                    <Checkbox.Content>
                      <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all hover:border-[#008C78] data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                        <Checkbox.Indicator className="text-white" />
                      </Checkbox.Control>
                      <span className="text-sm text-gray-700 dark:text-gray-200">
                        {item.label}
                      </span>
                    </Checkbox.Content>
                  </Checkbox>
                ))}
              </CheckboxGroup>
            </FilterCard>

            <FilterCard
              title="رنج قیمت (تومان)"
              filter="price"
              isOpen={isOpen}
              toggleFilter={toggleFilter}
            >
              <Slider
                value={priceRange}
                onChange={setPriceRange}
                minValue={0}
                maxValue={100}
                step={1}
                aria-label="بازه قیمت"
              >
                <Slider.Track>
                  {({ state }) => (
                    <>
                      <Slider.Fill />
                      {state.values.map((value, index) => (
                        <Slider.Thumb key={index} index={index} />
                      ))}
                    </>
                  )}
                </Slider.Track>
              </Slider>

              <div className="mt-4 flex items-center justify-between px-2 text-xl font-medium text-gray-800 dark:text-gray-100">
                <span>{priceRange[1].toLocaleString("fa-IR")}</span>
                <span>{priceRange[0].toLocaleString("fa-IR")}</span>
              </div>
            </FilterCard>

            <button
              type="button"
              onClick={clearAllFilters}
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-500 transition hover:bg-red-100 dark:border-red-900/40 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/15"
            >
              <RotateCcw size={15} />
              پاک کردن همه فیلترها
            </button>
          </div>
        </aside>

        {/* Courses */}
        <main className="min-w-0 flex-1">
          <div className="mb-3 flex items-center justify-between gap-2 px-1 lg:hidden">
            <p className="text-xs font-semibold text-gray-600 dark:text-gray-300">
              {resultsCount} دوره پیدا شد
            </p>

            <button
              type="button"
              onClick={() => setIsMobileFiltersOpen((prev) => !prev)}
              className="flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-[10px] font-semibold text-[#008C78] shadow-sm dark:bg-[#283046]"
            >
              <SlidersHorizontal size={13} />
              فیلترها
            </button>
          </div>

          <div
            key={`${currentPage}-${viewMode}`}
            className={`cards-animation grid w-full min-w-0 gap-3 sm:gap-5 lg:gap-6 ${
              viewMode === "grid"
                ? "grid-cols-2 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1"
            }`}
          >
            {isLoading &&
              Array.from({ length: rowsPerPage }, (_, index) => (
                <CourseSkeleton key={index} />
              ))}

            {isError && (
              <CoursesError onRetry={refetch} isFetching={isFetching} />
            )}

            {!isLoading && !isError && courses.length === 0 && (
              <div className="col-span-full flex flex-col items-center rounded-2xl border border-dashed border-gray-300 bg-white px-4 py-12 text-center dark:border-[#3b4253] dark:bg-[#283046]">
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-[#343d55] dark:text-gray-300">
                  <Search size={22} />
                </div>

                <p className="text-sm font-bold text-gray-700 dark:text-gray-200">
                  دوره‌ای پیدا نشد
                </p>

                <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                  عبارت جستجو یا فیلترهای خود را تغییر دهید.
                </p>

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-4 rounded-xl bg-[#008C78]/10 px-4 py-2 text-xs font-semibold text-[#008C78] transition hover:bg-[#008C78]/15"
                >
                  حذف فیلترها
                </button>
              </div>
            )}

            {!isLoading &&
              !isError &&
              sortedCourses.map((course) => (
                <CourseCards
                  key={course.courseId}
                  course={course}
                  viewMode={viewMode}
                  isSelected={selectedCourses.some(
                    (item) => item.courseId === course.courseId,
                  )}
                  onToggleCompare={() => toggleCompare(course)}
                  isCompareLimitReached={selectedCourses.length >= 4}
                />
              ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-1.5 sm:mt-10 sm:gap-2">
              <button
                type="button"
                onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                disabled={currentPage <= 1}
                aria-label="صفحه قبلی"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-[#008C78]/40 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#3b4253] dark:bg-[#283046] dark:text-gray-300 sm:h-11 sm:w-11"
              >
                <ChevronRight size={19} />
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`flex h-9 min-w-9 items-center justify-center rounded-xl px-2 text-xs font-semibold shadow-sm transition sm:h-11 sm:min-w-11 sm:px-3 sm:text-sm ${
                    currentPage === index + 1
                      ? "bg-[#009E89] text-white shadow-[0_5px_15px_rgba(0,158,137,0.2)]"
                      : "border border-gray-200 bg-white text-gray-700 hover:border-[#009E89]/40 dark:border-[#3b4253] dark:bg-[#283046] dark:text-gray-300"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                type="button"
                onClick={() =>
                  setCurrentPage((page) => Math.min(totalPages, page + 1))
                }
                disabled={totalPages === 0 || currentPage >= totalPages}
                aria-label="صفحه بعدی"
                className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 shadow-sm transition hover:border-[#008C78]/40 disabled:cursor-not-allowed disabled:opacity-40 dark:border-[#3b4253] dark:bg-[#283046] dark:text-gray-300 sm:h-11 sm:w-11"
              >
                <ChevronLeft size={19} />
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Floating Compare Bar */}
      <AnimatePresence>
        {selectedCourses.length >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 25, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            dir="rtl"
            className="fixed bottom-3 left-1/2 z-50 flex w-[calc(100%-20px)] max-w-xl -translate-x-1/2 items-center justify-between gap-2 rounded-2xl border border-gray-200/80 bg-white/95 p-3 shadow-[0_15px_55px_rgba(15,23,42,0.2)] backdrop-blur-xl dark:border-[#46516a] dark:bg-[#283046]/95 sm:bottom-6 sm:gap-4 sm:p-4"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] dark:bg-[#008C78]/20">
                <GitCompareArrows size={18} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-gray-800 dark:text-gray-100 sm:text-sm">
                  مقایسه دوره‌ها
                </p>

                <p className="mt-0.5 text-[10px] text-gray-500 dark:text-gray-400 sm:text-xs">
                  {selectedCourses.length} دوره انتخاب شده
                </p>
              </div>
            </div>

            <button
              disabled={compareButtonDisabled}
              onClick={() => setIsCompareModalOpen(true)}
              className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#008C78] px-3 py-2.5 text-[10px] font-bold text-white shadow-sm transition hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-50 sm:px-5 sm:py-3 sm:text-sm"
            >
              {isCompareLoading ? "در حال دریافت..." : "مقایسه دوره‌ها"}
              <ChevronLeft size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Comparison Modal */}
      <AnimatePresence>
        {isCompareModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end justify-center bg-slate-950/65 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setIsCompareModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 25, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              dir="rtl"
              className="max-h-[92dvh] w-full max-w-5xl overflow-y-auto rounded-t-[24px] border border-gray-200 bg-white p-4 shadow-2xl dark:border-[#3b4253] dark:bg-[#202a3d] sm:rounded-3xl sm:p-6"
              onClick={(event) => event.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] dark:bg-[#008C78]/20">
                    <GitCompareArrows size={20} />
                  </div>

                  <div className="min-w-0">
                    <h2 className="text-base font-extrabold text-gray-800 dark:text-white sm:text-2xl">
                      مقایسه دوره‌ها
                    </h2>

                    <p className="mt-1 text-[10px] text-gray-500 dark:text-gray-400 sm:text-sm">
                      مقایسه {selectedCourses.length} دوره انتخاب‌شده
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCompareModalOpen(false)}
                  aria-label="بستن پنجره"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-gray-200 dark:bg-[#343d55] dark:text-gray-200 dark:hover:bg-[#3d4963]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-[#3b4253]">
                <table className="w-full min-w-[560px] border-collapse text-right">
                  <thead>
                    <tr className="bg-gray-50 dark:bg-[#283046]">
                      <th className="border-b border-l border-gray-200 p-3 text-xs font-bold text-gray-700 dark:border-[#3b4253] dark:text-gray-200 sm:p-4 sm:text-sm">
                        ویژگی
                      </th>

                      {comparableCourses.map((course) => (
                        <th
                          key={course.courseId}
                          className="border-b border-l border-gray-200 p-3 text-xs font-bold text-[#008C78] dark:border-[#3b4253] sm:p-4 sm:text-sm"
                        >
                          {course.title || "بدون عنوان"}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {comparisonFeatures.map((feature) => (
                      <tr
                        key={feature.label}
                        className="transition-colors hover:bg-gray-50 dark:hover:bg-[#283046]/70"
                      >
                        <td className="border-b border-l border-gray-200 bg-gray-50 p-3 text-xs font-bold text-gray-700 dark:border-[#3b4253] dark:bg-[#283046] dark:text-gray-200 sm:p-4 sm:text-sm">
                          {feature.label}
                        </td>

                        {comparableCourses.map((course) => (
                          <td
                            key={course.courseId}
                            className="border-b border-gray-200 p-3 text-[11px] leading-7 text-gray-600 dark:border-[#3b4253] dark:text-gray-300 sm:p-4 sm:text-sm"
                          >
                            {feature.value(course)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* AI Analysis */}
              <div className="mt-5 rounded-2xl border border-[#008C78]/20 bg-[#EEFFFC] p-3.5 dark:border-[#008C78]/30 dark:bg-[#008C78]/10 sm:mt-8 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#008C78] sm:text-lg">
                      تحلیل هوشمند دوره‌ها
                    </h3>

                    <p className="mt-1 text-[10px] leading-6 text-gray-500 dark:text-gray-400 sm:text-xs">
                      بررسی و مقایسه ویژگی‌های دوره‌های انتخاب‌شده
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleCompareAnalysis}
                    disabled={isAnalysisLoading || !isCompareReady}
                    className="flex h-10 w-full shrink-0 items-center justify-center rounded-xl bg-[#008C78] px-4 text-xs font-semibold text-white transition hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-5 sm:text-sm"
                  >
                    {isAnalysisLoading
                      ? "در حال تحلیل..."
                      : comparisonAnalysis
                        ? "تحلیل دوباره"
                        : "شروع تحلیل هوشمند"}
                  </button>
                </div>

                {isAnalysisLoading && (
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[#008C78]/20 border-t-[#008C78]" />
                    هوش مصنوعی در حال بررسی و مقایسه دوره‌هاست...
                  </div>
                )}

                {analysisError && (
                  <p className="mt-4 rounded-xl bg-red-50 p-3 text-xs leading-6 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {analysisError}
                  </p>
                )}

                {comparisonAnalysis && (
                  <div className="mt-4 whitespace-pre-wrap rounded-xl border border-[#008C78]/10 bg-white/70 p-3 text-xs leading-8 text-gray-700 dark:border-[#008C78]/20 dark:bg-[#202a3d]/70 dark:text-gray-200 sm:p-4 sm:text-sm">
                    {comparisonAnalysis}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BackToTop />
      <Footer />
    </div>
  );
};

export default Course;

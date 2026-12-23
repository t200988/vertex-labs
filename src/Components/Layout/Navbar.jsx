import AppButton from "../Common/AppButton";
import SearchBar from "../Common/SearchBar";
import logo from "../../assets/Images/logo.png";
import news1 from "../../assets/Images/Rectangle 52.png";
import ThemeToggle from "../Common/CircularThemeToggle";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Menu, X } from "lucide-react";
import useProfileInfo from "../../hooks/Dashboard/useProfileInfo";
import pinki from "../../assets/Images/Dashboard/pinki.jpg";
import { toast } from "sonner";
import useSearchNews from "../../hooks/News/useSearchNews";
import useSearchCourses from "../../hooks/Courses/useSearchCourses";
import CourseCards from "../Landing/CourseCards";
import NewsCard from "../News/NewsCard";

function Navbar({ variant = "light" }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { data } = useProfileInfo();

  const navRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true",
  );

  const [showRegisterHint, setShowRegisterHint] = useState(false);
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("news");
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navHeight, setNavHeight] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const profileImage = data?.userPicture?.some(
    (photo) => photo.puctureAddress === data?.currentPictureAddress,
  )
    ? data.currentPictureAddress
    : pinki;

  const {
    data: searchResults = [],
    isLoading,
    isError,
  } = useSearchNews(searchType === "news" ? search : "");

  const {
    data: courseResults,
    isLoading: isCoursesLoading,
    isError: isCoursesError,
  } = useSearchCourses(searchType === "courses" ? search : "");

  const courses = courseResults?.courseFilterDtos ?? [];

  const transition = shouldReduceMotion
    ? { duration: 0 }
    : { duration: 0.45, ease: [0.22, 1, 0.36, 1] };

  useEffect(() => {
    const checkLogin = () => {
      setIsLoggedIn(localStorage.getItem("isLoggedIn") === "true");
    };

    window.addEventListener("auth-change", checkLogin);
    return () => window.removeEventListener("auth-change", checkLogin);
  }, []);

  useEffect(() => {
    setShowRegisterHint(location.pathname === "/" && !isLoggedIn);
    setIsMobileMenuOpen(false);
  }, [location.pathname, isLoggedIn]);

  useEffect(() => {
    const updateHeight = () => {
      if (navRef.current) {
        setNavHeight(navRef.current.offsetHeight);
      }
    };

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 35);
      updateHeight();
    };

    updateHeight();
    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateHeight);

    const observer = navRef.current ? new ResizeObserver(updateHeight) : null;

    if (navRef.current && observer) {
      observer.observe(navRef.current);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateHeight);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!isSearchModalOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsSearchModalOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isSearchModalOpen]);

  useEffect(() => {
    if (!isSearchModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isSearchModalOpen]);

  const activeLink = (path) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  const navLinkClass = (path) =>
    `navbar-link ${activeLink(path) ? "active" : ""}`;

  const menuItems = [
    { title: "صفحه اصلی", path: "/" },
    { title: "دوره‌ها", path: "/course" },
    { title: "اخبار", path: "/news" },
    { title: "ارتباط با ما", path: "/contactus" },
  ];

  const closeSearch = () => setIsSearchModalOpen(false);

  const modalVariants = {
    hidden: {
      opacity: 0,
      y: 24,
      scale: 0.96,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.38,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: {
      opacity: 0,
      y: 12,
      scale: 0.98,
      filter: "blur(5px)",
      transition: {
        duration: shouldReduceMotion ? 0 : 0.2,
      },
    },
  };

  const resultVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 0.32,
        delay: shouldReduceMotion ? 0 : Math.min(index * 0.045, 0.25),
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <>
      <div
        className="navbar-spacer"
        aria-hidden="true"
        style={{ height: isScrolled ? navHeight : 0 }}
      />

      <motion.nav
        ref={navRef}
        dir="rtl"
        layout
        initial={shouldReduceMotion ? false : { opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
        className={`
          navbar-premium
          ${variant === "mint" ? "navbar-mint" : "navbar-light"}
          ${isScrolled ? "navbar-scrolled" : ""}
        `}
      >
        <motion.div
          className="navbar-top-line"
          initial={shouldReduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ transformOrigin: "right" }}
        />

        <motion.div
          layout
          transition={{
            layout: {
              duration: shouldReduceMotion ? 0 : 0.4,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className={`
            navbar-inner
            max-lg:!grid
            max-lg:!items-center
            max-lg:!px-4
            max-lg:!gap-x-3
            max-lg:!gap-y-2
            ${
              isScrolled
                ? "max-lg:!grid-cols-[auto_minmax(75px,1fr)_auto] max-lg:!py-2"
                : "max-lg:!grid-cols-[minmax(0,1fr)_auto] max-lg:!py-3"
            }
          `}
        >
          {/* Logo */}

          <motion.div
            className={`
              navbar-logo
              max-lg:!min-w-0
              ${isScrolled ? "max-lg:!col-start-1 max-lg:!row-start-1" : ""}
            `}
            onClick={() => navigate("/")}
            role="button"
            tabIndex={0}
            whileHover={shouldReduceMotion ? {} : { scale: 1.035 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
            onKeyDown={(e) => {
              if (e.key === "Enter") navigate("/");
            }}
          >
            <motion.div
              className="navbar-logo-image"
              whileHover={shouldReduceMotion ? {} : { rotate: -5 }}
              transition={{ type: "spring", stiffness: 260, damping: 15 }}
            >
              <img src={logo} alt="آکادمی بحر" />
            </motion.div>

            <div className="navbar-logo-text max-lg:!whitespace-nowrap max-[480px]:!hidden">
              آکادمی بحر
            </div>
          </motion.div>

          {/* Desktop Menu */}
          <div className="navbar-menu max-lg:!hidden">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.path}
                type="button"
                onClick={() => navigate(item.path)}
                className={navLinkClass(item.path)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  ...transition,
                  delay: shouldReduceMotion ? 0 : 0.06 * index,
                }}
                whileHover={shouldReduceMotion ? {} : { y: -2 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.96 }}
              >
                {item.title}
              </motion.button>
            ))}
          </div>

          {/* Search */}
          <motion.div
            className={`
              navbar-search
              max-lg:!min-w-0
              max-lg:!w-full
              max-lg:!flex-none
              ${
                isScrolled
                  ? "max-lg:!col-start-2 max-lg:!row-start-1 max-lg:!col-span-1 max-lg:!max-w-none"
                  : "max-lg:!col-span-2 max-lg:!row-start-2 max-lg:!max-w-none"
              }
            `}
            initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
            animate={{
              opacity: 1,
              x: 0,
              scale: isScrolled ? 0.96 : 1,
            }}
            transition={{ ...transition, delay: 0.15 }}
          >
            <SearchBar
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setIsSearchModalOpen(e.target.value.trim().length > 0);
                setIsMobileMenuOpen(false);
              }}
              searchType={searchType}
              onSearchTypeChange={setSearchType}
              compact={isScrolled}
            />
          </motion.div>

          {/* Actions */}
          <motion.div
            className={`
              navbar-actions
              max-lg:!flex
              max-lg:!min-w-0
              max-lg:!items-center
              max-lg:!justify-end
              max-lg:!gap-2
              ${
                isScrolled
                  ? "max-lg:!col-start-3 max-lg:!row-start-1 max-lg:!gap-1.5"
                  : "max-lg:!col-start-2 max-lg:!row-start-1"
              }
            `}
            initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...transition, delay: 0.2 }}
          >
            <div className="navbar-theme max-lg:!shrink-0">
              <ThemeToggle />
            </div>

            <AnimatePresence mode="wait">
              {isLoggedIn ? (
                <motion.button
                  key="profile"
                  type="button"
                  onClick={() => navigate("/student")}
                  aria-label="داشبورد کاربر"
                  className="navbar-profile max-lg:!shrink-0"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={shouldReduceMotion ? {} : { scale: 1.07 }}
                  whileTap={shouldReduceMotion ? {} : { scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <img
                    src={profileImage}
                    alt="عکس پروفایل"
                    className="h-full w-full rounded-full object-cover"
                  />
                  <span className="navbar-profile-ring" />
                </motion.button>
              ) : (
                <motion.div
                  key="register"
                  className="navbar-register relative max-lg:!shrink-0"
                  initial={
                    shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }
                  }
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.25 }}
                >
                  <AppButton
                    onClick={() => {
                      toast.info(
                        "برای ورود به حساب کاربری، اطلاعات خود را وارد کنید.",
                      );
                      navigate("/login");
                    }}
                    className="navbar-login-button h-8 w-25 bg-[#008C78] text-sm text-white sm:h-11 sm:w-35 sm:text-heading"
                  >
                    ورود/ثبت نام
                  </AppButton>

                  <AnimatePresence>
                    {showRegisterHint && (
                      <motion.div
                        className="
                          absolute right-0 top-[calc(100%+10px)] z-[100]
                          w-48 max-w-[calc(100vw-24px)]
                          rounded-xl border border-[#008C78]/15
                          bg-white p-3 text-right
                          shadow-[0_12px_35px_rgba(0,0,0,0.12)]
                          sm:w-56 zindex-4
                        "
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, y: -8, scale: 0.94 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -5, scale: 0.96 }}
                        transition={{
                          type: "spring",
                          stiffness: 280,
                          damping: 23,
                        }}
                      >
                        <div className="mb-1.5 flex items-center gap-2">
                          <span className="text-base">🤨</span>
                          <span className="text-xs font-bold text-[#008C78] sm:text-sm">
                            هنوز ثبت‌نام نکردی؟
                          </span>
                        </div>

                        <p className="text-[11px] leading-5 text-gray-600 sm:text-xs">
                          برای استفاده از امکانات این سایت باید ثبت‌نام کنی!
                        </p>

                        <button
                          type="button"
                          onClick={() => setShowRegisterHint(false)}
                          className="absolute left-2 top-2 text-xs text-gray-400 transition-colors hover:text-gray-700"
                          aria-label="بستن پیام"
                        >
                          ✕
                        </button>

                        <div className="absolute -top-1.5 right-5 h-3 w-3 rotate-45 border-l border-t border-[#008C78]/15 bg-white" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Main Mobile Menu Button */}
            <motion.button
              type="button"
              aria-label={isMobileMenuOpen ? "بستن منو" : "باز کردن منو"}
              aria-expanded={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              whileTap={shouldReduceMotion ? {} : { scale: 0.88 }}
              className="
                hidden
                max-lg:!flex
                max-lg:!h-9
                max-lg:!w-9
                max-lg:!shrink-0
                max-lg:!items-center
                max-lg:!justify-center
                max-lg:!rounded-xl
                max-lg:!border
                max-lg:!border-[#008C78]/20
                max-lg:!bg-[#008C78]/5
                max-lg:!text-[#008C78]
                max-lg:!transition-colors
                hover:max-lg:!bg-[#008C78]/10
              "
            >
              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.span
                    key="close"
                    initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X size={20} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ opacity: 0, rotate: 90, scale: 0.7 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: -90, scale: 0.7 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu size={20} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>

          {/* Compact Mobile Submenu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -5 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -5 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`
                  hidden
                  max-lg:!block
                  max-lg:!overflow-hidden
                  ${isScrolled ? "max-lg:!col-span-3" : "max-lg:!col-span-2"}
                `}
              >
                <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 border-t border-gray-200/70 pt-2.5 dark:border-[#3b4253]">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.path}
                      type="button"
                      onClick={() => {
                        navigate(item.path);
                        setIsMobileMenuOpen(false);
                      }}
                      initial={
                        shouldReduceMotion ? false : { opacity: 0, y: 5 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.2,
                        delay: shouldReduceMotion ? 0 : index * 0.035,
                      }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
                      className={`
                        relative flex min-h-8 items-center justify-center
                        rounded-full px-3 py-1 text-[11px] font-medium
                        transition-colors duration-200
                        ${
                          activeLink(item.path)
                            ? "bg-[#008C78]/10 text-[#008C78] dark:bg-[#008C78]/15"
                            : "text-gray-500 hover:bg-gray-100 hover:text-[#008C78] dark:text-gray-300 dark:hover:bg-[#343d55]"
                        }
                      `}
                    >
                      {item.title}

                      {activeLink(item.path) && (
                        <motion.span
                          layoutId="mobile-nav-active"
                          className="absolute bottom-0.5 h-[2px] w-3 rounded-full bg-[#008C78]"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Search Results Modal */}
        <AnimatePresence>
          {isSearchModalOpen && (
            <motion.div
              className="
                fixed inset-0 z-[200]
                flex items-start justify-center
                overflow-y-auto overflow-x-hidden
                bg-black/35 px-3 pb-6 pt-20
                backdrop-blur-[3px]
                max-lg:!items-end
                max-lg:!px-0
                max-lg:!pb-0
                max-lg:!pt-0
                sm:pt-24
                max-lg:sm:!pt-0
              "
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onMouseDown={(e) => {
                if (e.target === e.currentTarget) closeSearch();
              }}
            >
              <motion.div
                dir="rtl"
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="
                  relative w-full max-w-4xl
                  overflow-hidden rounded-2xl
                  border border-gray-200/80 bg-white
                  shadow-[0_24px_80px_rgba(0,0,0,0.2)]
                  dark:border-[#3b4253] dark:bg-[#283046]
                  max-lg:!max-w-none
                  max-lg:!rounded-b-none
                  max-lg:!rounded-t-[24px]
                  max-lg:!border-x-0
                  max-lg:!border-b-0
                  max-lg:!shadow-[0_-15px_60px_rgba(0,0,0,0.2)]
                  max-lg:!max-h-[88dvh]
                "
              >
                <div className="relative flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-[#3b4253] sm:px-5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="h-2 w-2 shrink-0 rounded-full bg-[#008C78] shadow-[0_0_10px_#008C78]" />

                    <h3 className="text-sm font-bold text-gray-800 dark:text-white">
                      {searchType === "news" ? "نتایج اخبار" : "نتایج دوره‌ها"}
                    </h3>

                    <span className="rounded-full bg-[#008C78]/10 px-2 py-0.5 text-[10px] font-semibold text-[#008C78]">
                      {searchType === "news"
                        ? searchResults.length
                        : courses.length}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={closeSearch}
                    aria-label="بستن جستجو"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-all hover:bg-gray-100 hover:text-gray-800 dark:hover:bg-[#343d55] dark:hover:text-white"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="border-b border-gray-100 bg-gray-50/70 px-4 py-2 dark:border-[#3b4253] dark:bg-[#222a3c] sm:px-5">
                  <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                    نتایج جستجو برای:
                    <span className="mr-1 font-bold text-gray-800 dark:text-gray-100">
                      «{search.trim()}»
                    </span>
                  </p>
                </div>

                <div className="max-h-[min(65vh,560px)] overflow-y-auto overflow-x-hidden p-3 sm:p-4 max-lg:!max-h-[calc(88dvh-105px)] max-lg:!overscroll-contain">
                  <AnimatePresence mode="wait">
                    {searchType === "news" ? (
                      <motion.div
                        key="news-results"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        {isLoading ? (
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                              <div
                                key={item}
                                className="h-44 animate-pulse rounded-xl bg-gray-100 dark:bg-[#343d55]"
                              />
                            ))}
                          </div>
                        ) : isError ? (
                          <div className="py-12 text-center">
                            <p className="text-sm text-red-500">
                              دریافت اخبار با خطا مواجه شد.
                            </p>
                          </div>
                        ) : searchResults.length === 0 ? (
                          <div className="py-12 text-center">
                            <p className="mb-1 text-sm font-semibold text-gray-700 dark:text-gray-200">
                              خبری پیدا نشد!
                            </p>
                            <p className="text-xs text-gray-400">
                              عبارت دیگری را جستجو کن.
                            </p>
                          </div>
                        ) : (
                          <div
                            dir="ltr"
                            className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
                          >
                            {searchResults.map((news, index) => (
                              <motion.div
                                key={news.id}
                                custom={index}
                                variants={resultVariants}
                                initial="hidden"
                                animate="visible"
                                whileHover={shouldReduceMotion ? {} : { y: -3 }}
                                className="min-w-0"
                              >
                                <Link
                                  to={`/newsdetail/${news.id}`}
                                  className="block h-full min-w-0"
                                  onClick={closeSearch}
                                >
                                  <NewsCard
                                    newsId={news.id}
                                    image={news1}
                                    title={news.title}
                                    subtitle={news.miniDescribe}
                                    star={
                                      news.newsRate?.avg != null
                                        ? Number(news.newsRate.avg)
                                            .toFixed(2)
                                            .replace(/\.?0+$/, "")
                                        : 0
                                    }
                                    date={
                                      news.insertDate
                                        ? new Date(
                                            news.insertDate,
                                          ).toLocaleDateString("fa-IR")
                                        : "—"
                                    }
                                    eye={news.currentView ?? 0}
                                    type={news.newsCatregoryName}
                                  />
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="course-results"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                      >
                        {isCoursesLoading ? (
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {[1, 2, 3].map((item) => (
                              <div
                                key={item}
                                className="h-44 animate-pulse rounded-xl bg-gray-100 dark:bg-[#343d55]"
                              />
                            ))}
                          </div>
                        ) : isCoursesError ? (
                          <div className="py-12 text-center">
                            <p className="text-sm text-red-500">
                              دریافت دوره‌ها با خطا مواجه شد.
                            </p>
                          </div>
                        ) : courses.length > 0 ? (
                          <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {courses.map((course, index) => (
                              <motion.div
                                key={course.courseId}
                                custom={index}
                                variants={resultVariants}
                                initial="hidden"
                                animate="visible"
                                className="min-w-0"
                              >
                                <CourseCards
                                  course={course}
                                  onCourseClick={closeSearch}
                                />
                              </motion.div>
                            ))}
                          </div>
                        ) : (
                          <div className="py-12 text-center">
                            <p className="mb-1 text-sm font-semibold text-gray-700 dark:text-gray-200">
                              دوره‌ای پیدا نشد!
                            </p>
                            <p className="text-xs text-gray-400">
                              عبارت دیگری را امتحان کن.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}

export default Navbar;

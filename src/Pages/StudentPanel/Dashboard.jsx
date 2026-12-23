import { useEffect, useState } from "react";
import { motion, animate } from "motion/react";
import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import useMyCourses from "../../hooks/Dashboard/useMyCourses";
import useProfileInfo from "../../hooks/Dashboard/useProfileInfo";
import useMyFavoriteCourses from "../../hooks/Dashboard/useMyFavoriteCourses2";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";

const fallbackCourse =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#D9FFF5"/>
          <stop offset="1" stop-color="#008C78"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="18" fill="url(#g)"/>
      <path d="M25 42 60 27l35 15-35 15z" fill="#fff" opacity=".95"/>
      <path d="M38 52v19c13 10 31 10 44 0V52L60 62z" fill="#fff" opacity=".8"/>
      <path d="M95 43v25" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <circle cx="95" cy="73" r="4" fill="#fff"/>
    </svg>
  `);

const fallbackNews =
  "data:image/svg+xml;charset=UTF-8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="#DCEEFF"/>
          <stop offset="1" stop-color="#3479A8"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="18" fill="url(#g)"/>
      <rect x="28" y="22" width="64" height="76" rx="8" fill="#fff" opacity=".95"/>
      <rect x="39" y="35" width="42" height="5" rx="2.5" fill="#3479A8"/>
      <rect x="39" y="48" width="33" height="4" rx="2" fill="#B5C9D8"/>
      <rect x="39" y="58" width="42" height="4" rx="2" fill="#B5C9D8"/>
      <rect x="39" y="68" width="36" height="4" rx="2" fill="#B5C9D8"/>
      <rect x="39" y="81" width="20" height="7" rx="3" fill="#008C78"/>
    </svg>
  `);

const Dashboard = () => {
  const { data: myCourses } = useMyCourses();
  const { data: reservations, isLoading, error } = useMyCourseReservations();
  const { data: profileInfo } = useProfileInfo();
  const { data: favoriteCourses } = useMyFavoriteCourses();

  const favoriteCount = favoriteCourses?.favoriteCourseDto?.length ?? 0;
  const totalCourses = myCourses?.totalCount ?? 0;

  const percentage = Math.min(
    100,
    Math.max(0, Number(profileInfo?.profileCompletionPercentage) || 0),
  );

  const [animatedPercentage, setAnimatedPercentage] = useState(0);
  const [animatedCourses, setAnimatedCourses] = useState(0);
  const [animatedFavorites, setAnimatedFavorites] = useState(0);

  useEffect(() => {
    const controls = animate(0, percentage, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (value) => setAnimatedPercentage(Math.round(value)),
    });

    return () => controls.stop();
  }, [percentage]);

  useEffect(() => {
    const controls = animate(0, totalCourses, {
      duration: 1.3,
      ease: "easeOut",
      onUpdate: (value) => setAnimatedCourses(Math.round(value)),
    });

    return () => controls.stop();
  }, [totalCourses]);

  useEffect(() => {
    const controls = animate(0, favoriteCount, {
      duration: 1.3,
      ease: "easeOut",
      onUpdate: (value) => setAnimatedFavorites(Math.round(value)),
    });

    return () => controls.stop();
  }, [favoriteCount]);

  const {
    data: newsData,
    isLoading: isNewsLoading,
    error: newsError,
  } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const latestNews = newsData?.news?.slice(0, 3) ?? [];
  const reservedCourses = reservations?.slice(0, 3) ?? [];

  const cardAnimation = {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  };

  const arrowClass =
    "text-xl mt-3 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500 transition-all duration-300 group-hover:border-[#008C78] group-hover:bg-[#008C78] group-hover:text-white group-hover:-translate-y-0.5";

  const imageFallback = (event, fallback) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallback;
  };

  return (
    <div className="relative w-full min-w-0">
      {/* ================= MOBILE DASHBOARD ================= */}
      <div
        dir="rtl"
        className="flex h-[calc(100dvh-145px)] min-h-0 flex-col gap-3 overflow-hidden lg:hidden"
      >
        {/* آمار */}
        <div className="grid h-[82px] shrink-0 grid-cols-3 gap-2">
          {[
            {
              title: "دوره‌های من",
              value: animatedCourses,
              to: "/student/my-courses",
              symbol: "▤",
            },
            {
              title: "علاقه‌مندی‌ها",
              value: animatedFavorites,
              to: "/student/favorite-courses",
              symbol: "♡",
            },
            {
              title: "رزروها",
              value: reservations?.length ?? 0,
              to: "/student/reserved-courses",
              symbol: "◷",
            },
          ].map((item, index) => (
            <Link key={item.title} to={item.to} className="min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative flex h-full flex-col justify-between overflow-hidden rounded-[19px] border border-gray-100 bg-white p-3 shadow-[0_3px_15px_rgba(20,40,50,0.035)] dark:border-[#3b4253] dark:bg-[#283046]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400">
                    {item.title}
                  </span>
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#008C78]/10 text-[15px] font-bold text-[#008C78]">
                    {item.symbol}
                  </span>
                </div>

                <span className="text-[25px] font-black leading-none tabular-nums text-gray-800 dark:text-white">
                  {item.value}
                </span>

                <div className="absolute -bottom-5 -left-4 h-12 w-12 rounded-full bg-[#008C78]/[0.07] blur-xl" />
              </motion.div>
            </Link>
          ))}
        </div>

        {/* تکمیل پروفایل */}
        <Link to="/student/user-info" className="shrink-0">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative flex h-[82px] items-center justify-between overflow-hidden rounded-[20px] border border-[#008C78]/10 bg-white px-4 shadow-[0_3px_15px_rgba(20,40,50,0.035)] dark:border-[#3b4253] dark:bg-[#283046]"
          >
            <div className="flex min-w-0 flex-1 flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-[12px] font-extrabold text-gray-800 dark:text-gray-100">
                    تکمیل پروفایل
                  </h2>
                  <p className="mt-1 text-[9px] text-gray-400">
                    اطلاعات حساب کاربری خود را کامل کنید
                  </p>
                </div>

                <span className="text-[22px] font-black tabular-nums text-[#008C78]">
                  {animatedPercentage}%
                </span>
              </div>

              <div className="h-[6px] w-full overflow-hidden rounded-full bg-gray-100 dark:bg-[#3b4253]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${animatedPercentage}%` }}
                  transition={{ duration: 1.3, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-l from-[#00B99A] to-[#008C78]"
                />
              </div>
            </div>

            <div className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#008C78]/10 text-xl text-[#008C78]">
              ↗
            </div>
          </motion.div>
        </Link>

        {/* بخش‌های اصلی */}
        <div className="flex min-h-0 flex-1 flex-col gap-3">
          {/* رزروها */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-gray-100 bg-white p-3 shadow-[0_3px_15px_rgba(20,40,50,0.035)] dark:border-[#3b4253] dark:bg-[#283046]"
          >
            <div className="mb-3 flex shrink-0 items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-5 w-1 rounded-full bg-[#008C78]" />
                <h2 className="text-[12px] font-extrabold text-gray-800 dark:text-gray-100">
                  دوره‌های رزرو شده
                </h2>
              </div>

              <Link
                to="/student/reserved-courses"
                className="text-[10px] font-semibold text-[#008C78]"
              >
                مشاهده همه
                <span className="mr-1">←</span>
              </Link>
            </div>

            {isLoading ? (
              <div className="flex flex-1 items-center justify-center text-[11px] text-gray-400">
                در حال دریافت اطلاعات...
              </div>
            ) : error ? (
              <div className="flex flex-1 items-center justify-center text-[11px] text-red-500">
                دریافت اطلاعات با خطا مواجه شد.
              </div>
            ) : !reservations?.length ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 text-gray-400">
                <span className="text-2xl">▤</span>
                <p className="text-[10px]">هنوز دوره‌ای رزرو نکرده‌اید.</p>
              </div>
            ) : (
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
                {reservations.slice(0, 2).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="min-w-0"
                  >
                    <Link
                      to={`/coursedetails/${item.courseId}`}
                      className="flex h-full min-h-0 items-center gap-2 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50/80 p-2 dark:border-[#3b4253] dark:bg-[#202b3d]"
                    >
                      <img
                        src={item.image || fallbackCourse}
                        onError={(event) =>
                          imageFallback(event, fallbackCourse)
                        }
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />

                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <h3 className="line-clamp-2 text-[10px] font-bold leading-4 text-gray-800 dark:text-gray-100">
                          {item.courseName || "دوره آموزشی"}
                        </h3>

                        <span
                          className={`truncate text-[9px] ${
                            item.accept ? "text-[#008C78]" : "text-orange-500"
                          }`}
                        >
                          {item.accept ? "رزرو شده" : "در انتظار تأیید"}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>

          {/* اخبار */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32 }}
            className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-[20px] border border-gray-100 bg-white p-3 shadow-[0_3px_15px_rgba(20,40,50,0.035)] dark:border-[#3b4253] dark:bg-[#283046]"
          >
            <div className="mb-3 flex shrink-0 items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="h-5 w-1 rounded-full bg-[#008C78]" />
                <h2 className="text-[12px] font-extrabold text-gray-800 dark:text-gray-100">
                  تازه‌های آکادمی
                </h2>
              </div>

              <Link
                to="/news"
                className="text-[10px] font-semibold text-[#008C78]"
              >
                همه اخبار
                <span className="mr-1">←</span>
              </Link>
            </div>

            {isNewsLoading ? (
              <div className="flex flex-1 items-center justify-center text-[11px] text-gray-400">
                در حال دریافت اخبار...
              </div>
            ) : newsError ? (
              <div className="flex flex-1 items-center justify-center text-[11px] text-red-500">
                دریافت اخبار با خطا مواجه شد.
              </div>
            ) : !latestNews.length ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-2 text-gray-400">
                <span className="text-2xl">▧</span>
                <p className="text-[10px]">خبری برای نمایش وجود ندارد.</p>
              </div>
            ) : (
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-2">
                {latestNews.slice(0, 2).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="min-w-0"
                  >
                    <Link
                      to={`/newsdetail/${item.id}`}
                      className="flex h-full min-h-0 items-center gap-2 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50/80 p-2 dark:border-[#3b4253] dark:bg-[#202b3d]"
                    >
                      <img
                        src={
                          item.currentImageAddressTumb ||
                          item.currentImageAddress ||
                          fallbackNews
                        }
                        onError={(event) => imageFallback(event, fallbackNews)}
                        alt={item.title || ""}
                        className="h-11 w-11 shrink-0 rounded-xl object-cover"
                      />

                      <div className="flex min-w-0 flex-1 flex-col gap-1">
                        <h3 className="line-clamp-2 text-[10px] font-bold leading-4 text-gray-800 dark:text-gray-100">
                          {item.title || "خبر جدید آکادمی"}
                        </h3>

                        <span className="truncate text-[9px] text-gray-400">
                          {item.insertDate
                            ? new Date(item.insertDate).toLocaleDateString(
                                "fa-IR",
                              )
                            : "—"}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.section>
        </div>
      </div>

      {/* ================= DESKTOP DASHBOARD ================= */}
      <div className="hidden lg:block">
        {/* کارت‌های آماری */}
        <div className="flex h-[110px] w-full flex-row gap-0">
          <motion.div
            {...cardAnimation}
            transition={{ ...cardAnimation.transition, delay: 0.05 }}
            whileHover={{ y: -4 }}
            className="group relative mr-23 w-[250px] flex-none overflow-hidden rounded-3xl border border-transparent bg-white transition-all duration-300 hover:border-[#008C78]/20 hover:shadow-[0_12px_30px_rgba(0,140,120,0.09)]"
          >
            <div className="pointer-events-none absolute -left-12 -top-12 h-28 w-28 rounded-full bg-[#008C78]/[0.055] blur-2xl transition-all duration-500 group-hover:scale-150" />

            <Link to="/student/my-courses">
              <div className="group mb-2 flex items-center justify-start gap-3">
                <h2 className="mr-5 mt-3 text-[17px] text-black transition-colors duration-300 group-hover:text-[#008C78]">
                  دوره های من
                </h2>
                <span className={arrowClass}>↖</span>
              </div>
            </Link>

            <div className="relative mr-5 flex h-auto items-center justify-start text-[40px] text-[#008C78]">
              <span className="inline-block tabular-nums transition-transform duration-300 group-hover:scale-105">
                {animatedCourses}
              </span>
            </div>
          </motion.div>

          <motion.div
            {...cardAnimation}
            transition={{ ...cardAnimation.transition, delay: 0.13 }}
            whileHover={{ y: -4 }}
            className="group relative mr-9 w-[250px] flex-none overflow-hidden rounded-3xl border border-transparent bg-white transition-all duration-300 hover:border-[#008C78]/20 hover:shadow-[0_12px_30px_rgba(0,140,120,0.09)]"
          >
            <div className="pointer-events-none absolute -left-12 -top-12 h-28 w-28 rounded-full bg-[#008C78]/[0.055] blur-2xl transition-all duration-500 group-hover:scale-150" />

            <Link to="/student/favorite-courses">
              <div className="group mb-2 flex items-center justify-start gap-3">
                <h2 className="mr-5 mt-3 text-[17px] text-black transition-colors duration-300 group-hover:text-[#008C78]">
                  دوره های مورد علاقه
                </h2>
                <span className={arrowClass}>↖</span>
              </div>
            </Link>

            <div className="relative mr-5 flex h-auto items-center justify-start text-[40px] text-[#008C78]">
              <span className="inline-block tabular-nums transition-transform duration-300 group-hover:scale-105">
                {animatedFavorites}
              </span>
            </div>
          </motion.div>

          <motion.div
            {...cardAnimation}
            transition={{ ...cardAnimation.transition, delay: 0.21 }}
            whileHover={{ y: -4 }}
            className="group relative mr-8 w-[317px] flex-none overflow-hidden rounded-3xl border border-transparent bg-white transition-all duration-300 hover:border-[#008C78]/20 hover:shadow-[0_12px_30px_rgba(0,140,120,0.09)]"
          >
            <div className="pointer-events-none absolute -left-12 -top-12 h-28 w-28 rounded-full bg-[#008C78]/[0.055] blur-2xl transition-all duration-500 group-hover:scale-150" />

            <div className="relative mb-2 flex h-auto items-center justify-start gap-3">
              <Link to="/student/user-info">
                <h2 className="mr-5 mb-12 text-[17px] text-black transition-colors duration-300 hover:text-[#008C78]">
                  پروفایل تکمیل شده
                </h2>
              </Link>

              <span className="mb-12 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500 transition-all duration-300 group-hover:border-[#008C78] group-hover:bg-[#008C78] group-hover:text-white">
                ↖
              </span>

              <div className="relative mt-5 mr-5 h-20 w-20 shrink-0 transition-transform duration-500 group-hover:scale-110">
                {(() => {
                  const waterY = 91 - (animatedPercentage / 100) * 82;

                  return (
                    <svg
                      viewBox="0 0 100 100"
                      className="h-full w-full overflow-visible"
                    >
                      <defs>
                        <clipPath id="sphereClip">
                          <circle cx="50" cy="50" r="43" />
                        </clipPath>

                        <linearGradient
                          id="sphereWater"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#65FFE0" />
                          <stop offset="35%" stopColor="#00C9A7" />
                          <stop offset="100%" stopColor="#005B50" />
                        </linearGradient>

                        <linearGradient
                          id="sphereGlass"
                          x1="0"
                          y1="0"
                          x2="1"
                          y2="1"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.5"
                          />
                          <stop
                            offset="40%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.03"
                          />
                          <stop
                            offset="100%"
                            stopColor="#B8FFF0"
                            stopOpacity="0.2"
                          />
                        </linearGradient>

                        <radialGradient
                          id="sphereLight"
                          cx="30%"
                          cy="20%"
                          r="80%"
                        >
                          <stop
                            offset="0%"
                            stopColor="#FFFFFF"
                            stopOpacity="0.25"
                          />
                          <stop
                            offset="100%"
                            stopColor="#FFFFFF"
                            stopOpacity="0"
                          />
                        </radialGradient>
                      </defs>

                      <circle
                        cx="50"
                        cy="50"
                        r="44"
                        fill="#008F7A"
                        opacity="0.08"
                      />

                      <circle
                        cx="50"
                        cy="50"
                        r="43"
                        fill="#E9FFFA"
                        fillOpacity="0.22"
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />

                      <g clipPath="url(#sphereClip)">
                        <circle
                          cx="50"
                          cy="50"
                          r="43"
                          fill="url(#sphereLight)"
                        />

                        <motion.g
                          animate={{ y: waterY }}
                          transition={{
                            duration: 1.6,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <path
                            d="M0 10 H100 V100 H0 Z"
                            fill="url(#sphereWater)"
                          />

                          <motion.path
                            d="M0 10 C18 0 32 20 50 10 C68 0 82 20 100 10 L100 100 L0 100 Z"
                            fill="url(#sphereWater)"
                            animate={{
                              d: [
                                "M0 10 C18 0 32 20 50 10 C68 0 82 20 100 10 L100 100 L0 100 Z",
                                "M0 10 C18 20 32 0 50 10 C68 20 82 0 100 10 L100 100 L0 100 Z",
                                "M0 10 C18 0 32 20 50 10 C68 0 82 20 100 10 L100 100 L0 100 Z",
                              ],
                            }}
                            transition={{
                              duration: 3.5,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />

                          <motion.path
                            d="M4 13 C22 4 35 21 51 12 C68 3 82 19 96 12"
                            fill="none"
                            stroke="#C9FFF4"
                            strokeWidth="1.5"
                            opacity="0.8"
                            animate={{ x: [-4, 4, -4] }}
                            transition={{
                              duration: 3,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                          />

                          {[25, 43, 61, 76].map((x, index) => (
                            <motion.circle
                              key={index}
                              cx={x}
                              r={index % 2 === 0 ? 1.5 : 1}
                              fill="#DFFFF8"
                              stroke="#FFFFFF"
                              strokeWidth="0.5"
                              animate={{
                                cy: [65 + index * 3, 18 + index * 4],
                                opacity: [0, 0.8, 0],
                                scale: [0.7, 1.2, 0.8],
                              }}
                              transition={{
                                duration: 2.5 + index * 0.5,
                                delay: index * 0.7,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                            />
                          ))}
                        </motion.g>

                        <circle
                          cx="50"
                          cy="50"
                          r="43"
                          fill="url(#sphereGlass)"
                        />
                      </g>

                      <path
                        d="M27 21 C35 13 44 10 53 10"
                        fill="none"
                        stroke="white"
                        strokeWidth="3"
                        strokeLinecap="round"
                        opacity="0.9"
                      />

                      <path
                        d="M17 37 C13 46 13 56 17 64"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity="0.5"
                      />

                      <ellipse
                        cx="72"
                        cy="70"
                        rx="4"
                        ry="2"
                        fill="white"
                        opacity="0.45"
                        transform="rotate(-45 72 70)"
                      />

                      <circle
                        cx="70"
                        cy="26"
                        r="2"
                        fill="white"
                        opacity="0.8"
                      />

                      <circle
                        cx="50"
                        cy="50"
                        r="43"
                        fill="none"
                        stroke="#008F7A"
                        strokeOpacity="0.35"
                        strokeWidth="1"
                      />
                    </svg>
                  );
                })()}

                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[15px] font-black tabular-nums text-white drop-shadow-[0_2px_5px_rgba(0,40,35,0.8)]">
                    {animatedPercentage}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* دوره‌های رزرو شده و اخبار */}
        <div className="mt-7 flex h-[350px] w-full flex-row gap-0">
          <div>
            <motion.div
              {...cardAnimation}
              transition={{ ...cardAnimation.transition, delay: 0.28 }}
              whileHover={{ y: -3 }}
              className="group relative mr-23 h-105 w-100 rounded-[24px] border border-transparent bg-white p-6 transition-all duration-300 hover:border-[#008C78]/20 hover:shadow-[0_14px_35px_rgba(0,140,120,0.07)]"
            >
              <Link to="/student/reserved-courses">
                <div className="mb-2 flex items-center justify-start gap-3">
                  <h2 className="mb-8 text-[17px] text-black transition-colors duration-300 group-hover:text-[#008C78]">
                    دوره های رزرو شده
                  </h2>
                  <span className="mb-8 flex h-6 w-6 items-center justify-center rounded-full border border-gray-500 text-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#008C78] group-hover:bg-[#008C78] group-hover:text-white">
                    ↖
                  </span>
                </div>
              </Link>

              <div className="mt-[-20px] flex flex-col gap-3">
                {isLoading ? (
                  <p className="py-10 text-center text-gray-500">
                    در حال دریافت اطلاعات...
                  </p>
                ) : error ? (
                  <p className="py-10 text-center text-red-500">
                    دریافت دوره‌های رزروشده با خطا مواجه شد.
                  </p>
                ) : !reservations?.length ? (
                  <p className="py-10 text-center text-gray-500">
                    هنوز دوره‌ای رزرو نکرده‌اید.
                  </p>
                ) : (
                  reservedCourses.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.35 + index * 0.1,
                      }}
                    >
                      <Link
                        to={`/coursedetails/${item.courseId}`}
                        className="group/course flex h-[80px] w-full items-center gap-3 rounded-2xl border border-[#E8E8E8] p-2 transition-all duration-300 hover:border-[#008C78]/50 hover:bg-[#008C78]/[0.025] hover:shadow-[0_5px_15px_rgba(0,140,120,0.07)]"
                      >
                        <div className="h-[60px] w-[60px] shrink-0 overflow-hidden rounded-xl">
                          <img
                            src={item.image || fallbackCourse}
                            onError={(event) =>
                              imageFallback(event, fallbackCourse)
                            }
                            alt=""
                            className="h-full w-full rounded-xl object-cover transition-transform duration-500 group-hover/course:scale-110"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col gap-2">
                          <h3 className="line-clamp-1 text-[13px] font-bold text-black transition-colors duration-300 group-hover/course:text-[#008C78]">
                            {item.courseName}
                          </h3>
                          <p className="text-xs">
                            وضعیت:{" "}
                            <span
                              className={
                                item.accept ? "text-[#008C78]" : "text-red-500"
                              }
                            >
                              {item.accept ? "رزرو شده" : "در انتظار تأیید"}
                            </span>
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>

          <div>
            <motion.div
              {...cardAnimation}
              transition={{ ...cardAnimation.transition, delay: 0.36 }}
              whileHover={{ y: -3 }}
              className="group relative mr-20 h-105 w-100 rounded-[24px] border border-transparent bg-white p-6 transition-all duration-300 hover:border-[#008C78]/20 hover:shadow-[0_14px_35px_rgba(0,140,120,0.07)]"
            >
              <Link to="/news">
                <div className="mb-2 flex items-center justify-start gap-3">
                  <h2 className="mb-[8px] text-[17px] text-black transition-colors duration-300 group-hover:text-[#008C78]">
                    جدیدترین اخبار
                  </h2>
                  <span className="mb-[8px] flex h-6 w-6 items-center justify-center rounded-full border border-gray-500 text-xl transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-[#008C78] group-hover:bg-[#008C78] group-hover:text-white">
                    ↖
                  </span>
                </div>
              </Link>

              <div className="mt-[11px] flex flex-col gap-3">
                {isNewsLoading ? (
                  <p className="py-5 text-center text-gray-500">
                    در حال دریافت اخبار...
                  </p>
                ) : newsError ? (
                  <p className="py-5 text-center text-red-500">
                    دریافت اخبار با خطا مواجه شد.
                  </p>
                ) : (
                  latestNews.map((item, index) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.4 + index * 0.1,
                      }}
                    >
                      <Link
                        to={`/newsdetail/${item.id}`}
                        className="group/news flex h-[90px] w-full items-center gap-3 rounded-[24px] border border-[#E8E8E8] p-3 transition-all duration-300 hover:border-[#008C78]/50 hover:bg-[#008C78]/[0.025] hover:shadow-[0_5px_15px_rgba(0,140,120,0.07)]"
                      >
                        <div className="h-[70px] w-[70px] shrink-0 overflow-hidden rounded-[18px]">
                          <img
                            src={
                              item.currentImageAddressTumb ||
                              item.currentImageAddress ||
                              fallbackNews
                            }
                            onError={(event) =>
                              imageFallback(event, fallbackNews)
                            }
                            alt={item.title}
                            className="h-full w-full rounded-[18px] object-cover transition-transform duration-500 group-hover/news:scale-110"
                          />
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                          <h3 className="line-clamp-2 text-[13px] font-bold leading-6 text-black transition-colors duration-300 group-hover/news:text-[#008C78]">
                            {item.title}
                          </h3>

                          <p
                            dir="ltr"
                            className="text-right text-sm text-[#888888]"
                          >
                            {item.insertDate
                              ? new Date(item.insertDate).toLocaleDateString(
                                  "fa-IR",
                                )
                              : "—"}
                          </p>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

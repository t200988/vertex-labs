import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef } from "react";
import { ChevronLeft } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";

import CourseCards from "./CourseCards";
import AppButton from "../Common/AppButton";
import { useNavigate } from "react-router-dom";

import { useQuery } from "@tanstack/react-query";
import getCourses from "../../Api/courseApi";

const CoursesSkeleton = () => {
  return (
    <section className="mt-15 w-full max-w-full overflow-hidden">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-3 sm:grid-cols-2 sm:gap-6 sm:px-6 lg:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="flex h-[390px] min-h-0 w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm opacity-60 blur-[0.5px] sm:h-110 sm:min-h-90 sm:rounded-3xl"
          >
            <div className="h-32 w-full shrink-0 skeleton-shimmer sm:h-55" />

            <div className="relative z-10 -mt-5 flex min-w-0 flex-1 flex-col rounded-t-[20px] bg-white px-2.5 pb-3 pt-2.5 sm:-mt-8 sm:rounded-t-[28px] sm:px-5 sm:pb-4 sm:pt-5">
              <div className="mt-2 h-4 w-3/4 rounded-md skeleton-shimmer sm:h-5" />

              <div className="mt-3 space-y-2.5 sm:mt-4 sm:space-y-3">
                <div className="h-2.5 w-full rounded-md skeleton-shimmer sm:h-3" />
                <div className="h-2.5 w-full rounded-md skeleton-shimmer sm:h-3" />
                <div className="h-2.5 w-2/3 rounded-md skeleton-shimmer sm:h-3" />
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-4 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
                <div className="h-3.5 w-20 rounded-md skeleton-shimmer sm:w-24 sm:h-4" />
                <div className="h-3.5 w-16 rounded-md skeleton-shimmer sm:w-20 sm:h-4" />
              </div>

              <div className="mt-4 flex flex-col items-start justify-between gap-3 sm:mt-5 sm:flex-row sm:items-end sm:gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="h-3.5 w-3.5 rounded-full skeleton-shimmer sm:h-4 sm:w-4" />
                  <div className="h-3.5 w-7 rounded-md skeleton-shimmer sm:h-4 sm:w-8" />
                  <div className="h-3 w-10 rounded-md skeleton-shimmer sm:w-14" />
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="h-2.5 w-8 rounded-md skeleton-shimmer sm:h-3 sm:w-10" />
                  <div className="h-4 w-20 rounded-md skeleton-shimmer sm:h-5 sm:w-28" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const CoursesError = ({ onRetry, isFetching }) => {
  return (
    <section className="mt-15 flex flex-col items-center gap-3 py-10 text-center">
      <h3 className="text-lg font-bold text-red-500">
        دریافت دوره‌ها با مشکل مواجه شد!
      </h3>

      <p className="text-sm text-gray-500">
        لطفاً اتصال اینترنت خود را بررسی کنید.
      </p>

      <AppButton onClick={onRetry} disabled={isFetching}>
        {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
      </AppButton>
    </section>
  );
};

const Courses = ({ variant = "landing" }) => {
  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["courses", 1, 4],
    queryFn: () => getCourses(1, 4),
    staleTime: 60000,
  });

  const navigate = useNavigate();

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  if (isPending) {
    return <CoursesSkeleton />;
  }

  if (isError) {
    return <CoursesError onRetry={refetch} isFetching={isFetching} />;
  }

  if (!data?.courseFilterDtos?.length) {
    return (
      <section className="mt-15 py-10 text-center">
        <h3 className="text-lg font-bold text-[#008C78]">
          دوره‌ای برای نمایش وجود ندارد.
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          در حال حاضر دوره‌ای برای نمایش پیدا نشد.
        </p>
      </section>
    );
  }

  return (
    <section className="mt-15 w-full max-w-full overflow-hidden">
      {variant === "landing" && (
        <div className="mx-auto max-w-7xl px-3 text-center sm:px-6">
          <h2 className="text-[22px] font-bold leading-relaxed text-[#008C78] sm:text-heading">
            دوره‌های آموزشی برنامه‌نویسی
          </h2>

          <p className="mt-2 text-[13px] leading-7 text-[#353535] sm:mt-3 sm:text-title">
            دوره‌هایی برای همه: یاد بگیر، تمرین کن، پروژه بزن!
          </p>
        </div>
      )}

      <div
        className={`mx-auto w-full min-w-0 max-w-7xl text-left ${
          variant === "landing" ? "mt-7 sm:mt-10" : "mt-4"
        }`}
      >
        {variant === "landing" ? (
          <AppButton
            onClick={() => navigate("/course")}
            className="relative z-30 top-10 max-w-7xl text-[14px] text-[#848484]"
          >
            مشاهده همه دوره ها
            <ChevronLeft className="w-5! h-5!" strokeWidth={3} />
          </AppButton>
        ) : (
          <h2 className="relative top-10 px-10 text-[20px] font-bold text-[#008C78]">
            دوره‌های مرتبط
          </h2>
        )}

        <div className="relative z-20 mb-6 mr-10 flex items-center gap-3">
          <button
            ref={prevRef}
            aria-label="دوره قبلی"
            className="relative z-20 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center text-[#008C78]"
          >
            <span className="text-4xl font-bold">→</span>
          </button>

          <button
            ref={nextRef}
            aria-label="دوره بعدی"
            className="relative z-20 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#008C78] text-white"
          >
            <span className="text-4xl font-bold">←</span>
          </button>
        </div>

        <Swiper
          modules={[Navigation]}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={2}
          spaceBetween={10}
          breakpoints={{
            600: {
              slidesPerView: 2,
              spaceBetween: 16,
            },

            900: {
              slidesPerView: 3,
              spaceBetween: 20,
            },

            1200: {
              slidesPerView: 3.5,
              spaceBetween: 24,
            },
          }}
          className="courses-swiper w-full min-w-0 !px-3 sm:!px-0"
        >
          {data.courseFilterDtos.map((course, index) => (
            <SwiperSlide
              key={course.courseId}
              className="!h-auto min-w-0 cursor-pointer"
            >
              <CourseCards course={course} animationIndex={index} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .courses-swiper {
          overflow: hidden;
        }

        .courses-swiper .swiper-slide {
          height: auto;
          min-width: 0;
        }

        @media (max-width: 599px) {
          .courses-swiper {
            padding-bottom: 8px;
          }

          .courses-swiper .swiper-slide {
            min-width: 0;
            height: auto;
          }

          .courses-swiper .swiper-slide > div {
            width: 100%;
            height: 100%;
            min-width: 0;
          }
        }
      `}</style>
    </section>
  );
};

export default Courses;

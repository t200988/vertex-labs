import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../../Api/teachers";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { useRef } from "react";
import { motion } from "motion/react";
import "swiper/css";
import "swiper/css/navigation";

import teacher1 from "../../assets/Images/Rectangle 56.png";
import teacher2 from "../../assets/Images/Rectangle 58.png";
import teacher3 from "../../assets/Images/Rectangle 60.png";
import teacher4 from "../../assets/Images/Rectangle 39.jpg";

import AppButton from "../Common/AppButton";
import TeacherCard from "../Common/TeacherCard";
import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

const TeacherSkeleton = () => {
  return (
    <div className="min-w-0 rounded-2xl border border-gray-200 bg-white p-3 opacity-60 shadow-sm max-[599px]:rounded-xl max-[599px]:p-2">
      <div className="h-45 w-full rounded-xl skeleton-shimmer max-[599px]:h-28" />
      <div className="mx-auto mt-4 h-5 w-2/3 rounded-md skeleton-shimmer max-[599px]:mt-3 max-[599px]:h-3" />
      <div className="mx-auto mt-4 h-4 w-1/3 rounded-md skeleton-shimmer max-[599px]:mt-3 max-[599px]:h-3" />

      <div className="mt-5 flex justify-center gap-10 max-[599px]:mt-3 max-[599px]:gap-3">
        <div className="flex flex-col items-center gap-2 border-l-2 border-gray-200 pl-10 max-[599px]:pl-3">
          <div className="h-5 w-8 rounded-md skeleton-shimmer max-[599px]:h-4" />
          <div className="h-4 w-12 rounded-md skeleton-shimmer max-[599px]:h-3" />
        </div>

        <div className="flex flex-col items-center gap-2">
          <div className="h-5 w-8 rounded-md skeleton-shimmer max-[599px]:h-4" />
          <div className="h-4 w-12 rounded-md skeleton-shimmer max-[599px]:h-3" />
        </div>
      </div>
    </div>
  );
};

const TeachersSkeleton = () => {
  return (
    <section className="mt-15 w-full overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 text-center max-[599px]:px-4">
        <h2 className="text-heading font-bold text-[#008C78] max-[599px]:text-xl">
          آشنایی با اساتید حرفه‌ای ما
        </h2>

        <p className="mt-3 text-title text-[#353535] max-[599px]:text-sm">
          یادگیری از برترین مدرسین با تجربه و دانش به‌روز
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-7xl grid-cols-2 gap-3 px-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <TeacherSkeleton key={item} />
        ))}
      </div>
    </section>
  );
};

const TeachersError = ({ onRetry, isFetching }) => {
  return (
    <section
      dir="rtl"
      className="mt-15 flex flex-col items-center gap-3 py-10 text-center"
    >
      <h3 className="text-lg font-bold text-red-500">
        دریافت اطلاعات اساتید با مشکل مواجه شد!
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const StaticTeacherCard = ({ image, name, courses, articles }) => {
  return (
    <motion.div
      variants={cardVariants}
      className="teacher-hover-card h-full min-w-0 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm max-[599px]:rounded-xl max-[599px]:p-2"
    >
      <div className="teacher-image-wrapper overflow-hidden rounded-xl">
        <img
          className="h-45 w-full rounded-xl object-cover max-[599px]:h-28"
          src={image}
          alt="استاد برنامه نویسی"
        />
      </div>

      <h3 className="mt-4 truncate text-center font-bold max-[599px]:mt-3 max-[599px]:text-xs">
        {name}
      </h3>

      <div className="flex items-center justify-center gap-1">
        <FaLinkedin className="shrink-0 text-[#008C78]" size={19} />
        <p className="mt-2 text-center text-sm text-[#008C78] max-[599px]:text-[10px]">
          پروفایل لیندکین
        </p>
      </div>

      <div className="mt-5 flex items-center justify-center gap-10 text-center max-[599px]:mt-3 max-[599px]:gap-3">
        <div className="border-l-2 border-gray-300 pl-10 max-[599px]:pl-3">
          <p className="text-lg text-gray-700 max-[599px]:text-sm">{courses}</p>
          <p className="mt-2 text-sm text-gray-400 max-[599px]:mt-1 max-[599px]:text-[10px]">
            دوره‌ها
          </p>
        </div>

        <div>
          <p className="text-lg text-gray-700 max-[599px]:text-sm">
            {articles}
          </p>
          <p className="mt-2 text-sm text-gray-400 max-[599px]:mt-1 max-[599px]:text-[10px]">
            مقالات
          </p>
        </div>
      </div>
    </motion.div>
  );
};

const Teachers = () => {
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 60000,
  });

  const navigate = useNavigate();
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  if (isPending) {
    return <TeachersSkeleton />;
  }

  if (isError) {
    return <TeachersError onRetry={refetch} isFetching={isFetching} />;
  }

  return (
    <>
      <style>{`
        .teachers-swiper .swiper-wrapper {
          transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        .teachers-swiper .swiper-slide {
          height: auto;
          min-width: 0;
        }
      `}</style>

      <motion.section
        className="mt-15 w-full overflow-x-clip"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.12 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.12,
            },
          },
        }}
      >
        <motion.div
          className="mx-auto max-w-7xl px-6 text-center max-[599px]:px-4"
          variants={cardVariants}
        >
          <h2 className="text-heading font-bold text-[#008C78] max-[599px]:text-xl">
            آشنایی با اساتید حرفه‌ای ما
          </h2>

          <p className="mt-3 text-title text-[#353535] max-[599px]:text-sm">
            یادگیری از برترین مدرسین با تجربه و دانش به‌روز
          </p>
        </motion.div>

        <div className="mx-auto mt-10 w-full max-w-7xl text-left">
          <motion.div variants={cardVariants}>
            <AppButton
              onClick={() => navigate("/teachers")}
              className="text-[#848484] text-[14px] max-w-7xl px-10 relative top-10"
            >
              مشاهده همه اساتید
              <ChevronLeft className="w-5! h-5!" strokeWidth={3} />
            </AppButton>
          </motion.div>

          <motion.div
            className="mb-6 mr-10 flex items-center gap-3"
            variants={cardVariants}
          >
            <button
              ref={prevRef}
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-[#008C78] transition-transform duration-300 hover:-translate-x-1"
            >
              <span className="text-4xl font-bold">→</span>
            </button>

            <button
              ref={nextRef}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#008C78] text-white transition-all duration-300 hover:-translate-x-1 hover:bg-[#006f60]"
            >
              <span className="text-4xl font-bold">←</span>
            </button>
          </motion.div>

          <Swiper
            className="teachers-swiper"
            modules={[Navigation]}
            speed={850}
            effect="slide"
            watchSlidesProgress
            onSwiper={(swiper) => {
              swiperRef.current = swiper;

              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;

              swiper.navigation.init();
              swiper.navigation.update();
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
          >
            {data?.map((teacher) => (
              <SwiperSlide
                key={teacher.teacherId}
                onClick={() => navigate(`/teachersdetail/${teacher.teacherId}`)}
                className="cursor-pointer"
              >
                <motion.div
                  className="teacher-hover-card h-full min-w-0"
                  variants={cardVariants}
                >
                  <TeacherCard
                    name={teacher.fullName}
                    coursesCount={teacher.courseCounts}
                    articlesCount={teacher.articlesCount}
                    linkedin={teacher.linkdinProfileLink}
                    image={teacher.pictureAddress || teacher4}
                  />
                </motion.div>
              </SwiperSlide>
            ))}

            {data?.length > 0 && (
              <>
                <SwiperSlide>
                  <StaticTeacherCard
                    image={teacher3}
                    name="خانم لینا سیمون"
                    courses={15}
                    articles={5}
                  />
                </SwiperSlide>

                <SwiperSlide>
                  <StaticTeacherCard
                    image={teacher2}
                    name="مهندس ترنر میجی"
                    courses={5}
                    articles={0}
                  />
                </SwiperSlide>

                <SwiperSlide>
                  <StaticTeacherCard
                    image={teacher1}
                    name="دکتر محمد حسین بحرالعلومی"
                    courses={12}
                    articles={3}
                  />
                </SwiperSlide>
              </>
            )}
          </Swiper>
        </div>
      </motion.section>
    </>
  );
};

export default Teachers;

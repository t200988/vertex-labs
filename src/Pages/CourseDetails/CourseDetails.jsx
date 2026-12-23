import { useState } from "react";
import { useParams } from "react-router-dom";
import useCourseDetail from "../../hooks/CourseDetail/useCourseDetail";

import Navbar from "../../Components/Layout/Navbar";
import Courses from "../../Components/Landing/Courses";
import CourseHeader from "../../Components/CourseDetails/CourseHeader";

import CourseImage from "../../assets/Images/Rectangle 40.png";
import profile from "../../assets/Images/Ellipse 7.png";

import Loading from "../../Components/auth/Loading";
import NotFound from "../../Components/auth/NotFound";

import CourseInfo from "../../Components/CourseDetails/CourseInfo";
import CourseBanner from "../../Components/CourseDetails/CourseBanner";
import CourseRating from "../../Components/CourseDetails/CourseRating";
import StatusBar from "../../Components/CourseDetails/StatusBar";
import CourseStats from "../../Components/CourseDetails/CourseStats";
import InstructorCard from "../../Components/CourseDetails/InstructorCard";
import CourseDescribtion from "../../Components/CourseDetails/CourseDescribtion";
import CourseReviews from "../../Components/CourseDetails/CourseReviews";
import CourseInformation from "../../Components/CourseDetails/CourseInformation";
import Footer from "../../Components/Layout/Footer";
import BackToTop from "../../Components/Common/BackToTop";

const CourseDetails = () => {
  const [activeTab, setActiveTab] = useState("details");
  const { id } = useParams();

  const { data, isPending, isError } = useCourseDetail(id);

  const startDate = data?.startTime
    ? new Date(data.startTime).toLocaleDateString("fa-IR")
    : "—";

  const startTime = data?.startTime
    ? new Date(data.startTime).toLocaleTimeString("fa-IR", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";

  let descriptionData = null;

  try {
    descriptionData = data?.describe ? JSON.parse(data.describe) : null;
  } catch (error) {
    console.error("Invalid course description:", error);
  }

  const descriptionBlocks = Array.isArray(descriptionData?.blocks)
    ? descriptionData.blocks
    : [];

  if (!id) {
    return <NotFound />;
  }

  if (isPending) {
    return <Loading />;
  }

  if (isError || !data) {
    return <NotFound />;
  }

  const courseInfoProps = {
    courseId: id,
    title: data?.title,
    discount: "50%",
    startDate,
    startTime,
    finishTime: "11:00",
    capacity: data?.capacity,
    newPrice: data?.cost?.toLocaleString("en-US"),
    oldPrice: "500,000",
  };

  const courseStatsProps = {
    member: data?.studentCount ?? 0,
    time: "90",
    levele: data?.courseLevelName ?? "-",
    now: data?.courseStatusName ?? "-",
  };

  return (
    <div
      dir="rtl"
      className="min-h-screen overflow-x-clip bg-[#F3F4F6] dark:bg-[#151b2b]"
    >
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-3 py-3 sm:px-4 sm:py-8">
        <div className="mb-3 sm:mb-4 lg:mb-6">
          <CourseHeader title={data?.title} />
        </div>

        {/* Mobile Layout */}
        <div className="flex flex-col gap-3 lg:hidden">
          <div className="overflow-hidden rounded-xl sm:rounded-2xl">
            <CourseBanner image={CourseImage} title={data?.title} />
          </div>

          <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-[#283046]">
            <CourseInformation courseId={id} data={data} />
          </div>

          <div className="grid grid-cols-2 items-stretch gap-2">
            <div className="min-w-0">
              <CourseRating rating={data?.courseRate ?? 0} />
            </div>

            <div className="min-w-0">
              <InstructorCard
                name={data?.teacherName}
                profileImage={profile}
                teacherId={data?.teacherId}
              />
            </div>
          </div>

          <CourseInfo {...courseInfoProps} />

          <div className="overflow-hidden rounded-xl">
            <StatusBar activeTab={activeTab} setActiveTab={setActiveTab} />
          </div>

          {activeTab === "details" && (
            <motionless>
              <div className="flex flex-col gap-3">
                <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-[#283046]">
                  <CourseStats {...courseStatsProps} />
                </div>

                <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-[#283046]">
                  <CourseDescribtion
                    discribtion={descriptionBlocks}
                    title={data?.title}
                  />
                </div>
              </div>
            </motionless>
          )}

          {activeTab === "reviews" && (
            <div className="rounded-xl bg-white p-3 shadow-sm dark:bg-[#283046]">
              <CourseReviews courseId={id} />
            </div>
          )}
        </div>

        {/* Desktop Layout */}
        <div className="hidden grid-cols-1 gap-6 lg:grid lg:grid-cols-3">
          <aside className="flex flex-col gap-6 lg:col-span-1">
            <CourseInfo {...courseInfoProps} />

            <CourseRating rating={data?.courseRate ?? 0} />

            <InstructorCard
              name={data?.teacherName}
              profileImage={profile}
              teacherId={data?.teacherId}
            />
          </aside>

          <div className="flex flex-col gap-6 lg:col-span-2">
            <CourseBanner image={CourseImage} title={data?.title} />

            <CourseInformation courseId={id} data={data} />

            <StatusBar activeTab={activeTab} setActiveTab={setActiveTab} />

            {activeTab === "details" && (
              <>
                <CourseStats {...courseStatsProps} />

                <CourseDescribtion
                  discribtion={descriptionBlocks}
                  title={data?.title}
                />
              </>
            )}

            {activeTab === "reviews" && <CourseReviews courseId={id} />}
          </div>
        </div>

        {/* Related Courses */}
        <div className="mt-5 sm:mt-6 lg:mt-10">
          <Courses
            variant="related"
            title="دوره‌های مرتبط"
            showSubtitle={false}
            showViewAll={false}
          />
        </div>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
};

export default CourseDetails;

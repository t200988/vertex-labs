import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect, useLayoutEffect, useState } from "react";

import Loading from "../Components/auth/Loading";
import NotFound from "../Components/auth/NotFound";

const GeminiTTSTest = lazy(() => import("../GeminiTTSTest"));

// صفحه اصلی
const HomePage = lazy(() => import("../Pages/HomePage"));

// ورود
const Login = lazy(() => import("../Pages/Auth/Login/Login"));
const LoginStep2 = lazy(() => import("../Pages/Auth/Login/LoginStep2"));

// ثبت نام
const VerifyCodeStep1 = lazy(
  () => import("../Pages/Auth/Register/VerifyCodeStep1"),
);
const VerifyCodeStep2 = lazy(
  () => import("../Pages/Auth/Register/VerifyCodeStep2"),
);
const VerifyCodeStep3 = lazy(
  () => import("../Pages/Auth/Register/VerifyCodeStep3"),
);

// فراموشی رمز عبور
const ResetStep1 = lazy(() => import("../Pages/Auth/ResetPassword/ResetStep1"));
const ResetStep2 = lazy(() => import("../Pages/Auth/ResetPassword/ResetStep2"));

// صفحات عمومی
const CourseDetails = lazy(
  () => import("../Pages/CourseDetails/CourseDetails"),
);
const Teachers = lazy(() => import("../Pages/Teachers/Teachers"));
const News = lazy(() => import("../Pages/News/News"));
const Course = lazy(() => import("../Pages/Course"));
const TeachersDetails = lazy(() => import("../Pages/TeachersDetail"));
const ContactUs = lazy(() => import("../Pages/ContactUs"));
const NewsDetail = lazy(() => import("../Pages/NewsDetail"));

// پنل دانشجو
const StudentLayout = lazy(
  () => import("../Components/StudentPanel/Layout/StudentLayout"),
);
const Dashboard = lazy(() => import("../Pages/StudentPanel/Dashboard"));

const GeneralInformation = lazy(
  () => import("../Pages/StudentPanel/UserInfo/GeneralInformation"),
);
const ChangeProfile = lazy(
  () => import("../Pages/StudentPanel/UserInfo/ChangeProfile"),
);
const Location = lazy(() => import("../Pages/StudentPanel/UserInfo/Location"));
const SocialNetwork = lazy(
  () => import("../Pages/StudentPanel/UserInfo/SocialNetwork"),
);

const MyCourses = lazy(() => import("../Pages/StudentPanel/MyCourses"));
const ReservedCourses = lazy(
  () => import("../Pages/StudentPanel/ReservedCourses"),
);
const MyCoursesPayments = lazy(
  () => import("../Pages/StudentPanel/MyCoursesPayments"),
);
const MyCoursesComments = lazy(
  () => import("../Pages/StudentPanel/MyCoursesComments"),
);
const MyNewsComments = lazy(
  () => import("../Pages/StudentPanel/MyNewsComments"),
);
const MyFavoraitCourses = lazy(
  () => import("../Pages/StudentPanel/MyFavoraitCourses"),
);
const MyFavoraitNews = lazy(
  () => import("../Pages/StudentPanel/MyFavoraitNews"),
);
const SecuritySetting = lazy(
  () => import("../Pages/StudentPanel/SecuritySetting"),
);
const StudentSchedulesList = lazy(
  () => import("../Pages/StudentPanel/StudentSchedulesList"),
);
const MyHomeWork = lazy(
  () => import("../Pages/StudentPanel/MyHomework"),
);
const MyNotification = lazy(
  () => import("../Pages/StudentPanel/StudentNotificationsList"),
);
const LogOut = lazy(() => import("../Pages/StudentPanel/LogOut"));

function AppRoutes() {
  const location = useLocation();

  const [isLoading, setIsLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  const isStudentPanel = location.pathname.startsWith("/student");

  // لودینگ در هر بار تغییر مسیر، به جز پنل دانشجو
  useLayoutEffect(() => {
    if (location.pathname.startsWith("/student")) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [location.key, location.pathname]);

  // بررسی وضعیت اینترنت
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
    };

    const handleOffline = () => {
      setIsOnline(false);
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // اگر اینترنت قطع باشد
  if (!isOnline) {
    return <NotFound />;
  }

  return (
    <>
      {isLoading && !isStudentPanel && <Loading />}

      <Suspense fallback={isStudentPanel ? null : <Loading />}>
        <Routes>
          {/* صفحه اصلی */}
          <Route path="/" element={<HomePage />} />

          {/* ورود */}
          <Route path="/login" element={<Login />} />
          <Route path="/login/step2" element={<LoginStep2 />} />

          {/* ثبت نام */}
          <Route path="/register" element={<VerifyCodeStep1 />} />
          <Route path="/register/step2" element={<VerifyCodeStep2 />} />
          <Route path="/register/step3" element={<VerifyCodeStep3 />} />

          {/* فراموشی رمز عبور */}
          <Route path="/reset-password" element={<ResetStep1 />} />
          <Route path="/reset-password/step2" element={<ResetStep2 />} />

          {/* جزئیات دوره */}
          <Route path="/coursedetails/:id" element={<CourseDetails />} />

          {/* اساتید */}
          <Route path="/teachers" element={<Teachers />} />

          {/* اخبار و مقالات */}
          <Route path="/news" element={<News />} />
          <Route path="/newsdetail/:id" element={<NewsDetail />} />

          {/* دوره‌ها */}
          <Route path="/course" element={<Course />} />
          <Route path="/teachersdetail/:id" element={<TeachersDetails />} />
          <Route path="/contactus" element={<ContactUs />} />

          {/* پنل دانشجو */}
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<Dashboard />} />

            <Route path="user-info" element={<GeneralInformation />} />
            <Route path="user-info2" element={<ChangeProfile />} />
            <Route path="user-info3" element={<Location />} />
            <Route path="user-info4" element={<SocialNetwork />} />

            <Route path="my-courses" element={<MyCourses />} />
            <Route path="reserved-courses" element={<ReservedCourses />} />
            <Route path="my-payments" element={<MyCoursesPayments />} />

            <Route path="my-courses-comments" element={<MyCoursesComments />} />
            <Route path="my-news-comments" element={<MyNewsComments />} />
            <Route path="/student/my-class" element={<StudentSchedulesList />} />

            <Route path="favorite-courses" element={<MyFavoraitCourses />} />
            <Route path="favorite-news" element={<MyFavoraitNews />} />
            <Route path="/student/my-home-work" element={<MyHomeWork />} />
            <Route path="/student/my-notification" element={<MyNotification />} />            

            <Route path="security-settings" element={<SecuritySetting />} />
            <Route path="logout" element={<LogOut />} />
          </Route>
          {/* تست Gemini TTS */}
          <Route path="/gemini-tts-test" element={<GeminiTTSTest />} />
          {/* مسیر نامعتبر */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default AppRoutes;

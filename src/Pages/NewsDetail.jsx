import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import wiscript from "../assets/Images/NewsDetail/Rectangle 51.png";
import InstructorCard from "../Components/Common/InstructorCard";
import profile from "../assets/Images/Ellipse 7.png";
import CourseRating from "../Components/Common/CourseRating";
import NewsCards from "../Components/Landing/NewsCards";
import { useState } from "react";
import NewsDetailsInfo from "../Components/NewsDetail/NewsDetailsInfo";
import NewsReviews from "../Components/NewsDetail/NewsReviews";
import { useParams } from "react-router-dom";
import useNewsDetail from "../hooks/NewsDetail/useNewsDetail";
import Banner from "../assets/Images/Rectangle 51.png";
import Stats from "../Components/NewsDetail/NewsDetailsStats";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../Api/news";
import BackToTop from "../Components/Common/BackToTop";

const NewsDetail = () => {
  const [activeTab, setActiveTab] = useState("details");

  const { id } = useParams();

  const { data, isLoading, isError } = useNewsDetail(id);

  const { data: newsListData } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const news = data?.detailsNewsDto;

  if (isLoading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#F7F9F9] text-sm font-medium text-gray-500 dark:bg-[#151c2b] dark:text-gray-300"
      >
        در حال دریافت خبر...
      </div>
    );
  }

  if (isError || !data?.detailsNewsDto) {
    return (
      <div
        dir="rtl"
        className="flex min-h-screen items-center justify-center bg-[#F7F9F9] text-sm font-medium text-red-500 dark:bg-[#151c2b] dark:text-red-400"
      >
        خطا در دریافت اطلاعات خبر!
      </div>
    );
  }

  const latestNews = [...(newsListData?.news ?? [])]
    .filter((item) => item.id !== id)
    .sort((a, b) => new Date(b.insertDate) - new Date(a.insertDate))
    .slice(0, 6);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F7F9F9] text-[#202B2A] transition-colors duration-300 dark:bg-[#151c2b] dark:text-gray-100 lg:bg-white dark:lg:bg-[#151c2b]">
      <Navbar />

      {/* نسخه موبایل */}
      <main dir="rtl" className="lg:hidden">
        <div className="mx-auto w-full max-w-[600px] px-4 pb-10 pt-5">
          <nav className="mb-5 flex items-center gap-2 overflow-hidden text-[11px] text-[#008C78]">
            <span className="shrink-0">صفحه اصلی</span>
            <span className="text-gray-300 dark:text-gray-600">/</span>
            <span className="shrink-0">اخبار</span>
            <span className="text-gray-300 dark:text-gray-600">/</span>
            <span className="truncate text-gray-500 dark:text-gray-400">
              {news.title}
            </span>
          </nav>

          <h1 className="mb-5 text-right text-[21px] font-extrabold leading-[1.9] text-[#202B2A] dark:text-gray-100">
            {news.title}
          </h1>

          <div className="overflow-hidden rounded-[26px] border border-[#E8EFED] bg-white shadow-[0_8px_35px_rgba(20,50,45,0.07)] transition-colors dark:border-[#344156] dark:bg-[#202a3d] dark:shadow-black/20">
            <img
              src={Banner}
              alt=""
              className="h-[230px] w-full object-cover"
            />

            <div className="p-3.5">
              <Stats
                newsId={id}
                data={news}
                state1={news?.newsCatregoryName ?? "-"}
                state2={
                  news?.insertDate
                    ? new Date(news.insertDate).toLocaleDateString("fa-IR")
                    : "—"
                }
                state3={news?.currentView ?? 0}
              />
            </div>
          </div>

          <div className="mt-4 rounded-[22px] border border-[#E8EFED] bg-white p-3.5 transition-colors dark:border-[#344156] dark:bg-[#202a3d]">
            <InstructorCard
              name={news.addUserFullName}
              profileImage={profile}
            />

            <div className="mt-3 border-t border-gray-100 pt-3 dark:border-[#3b465b]">
              <CourseRating rating={news.newsRate?.avg ?? 0} />
            </div>
          </div>

          <section className="mt-7">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-[17px] font-extrabold text-[#202B2A] dark:text-gray-100">
                جدیدترین اخبار
              </h2>
              <span className="text-[10px] font-medium text-gray-400 dark:text-gray-500">
                آخرین مطالب منتشرشده
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {latestNews.map((item) => (
                <article
                  key={item.id}
                  className="flex min-h-[100px] items-center gap-3 rounded-[20px] border border-[#E9EFED] bg-white p-2.5 transition-colors dark:border-[#344156] dark:bg-[#202a3d]"
                >
                  <img
                    src={wiscript}
                    alt={item.title}
                    className="h-[78px] w-[82px] shrink-0 rounded-[15px] object-cover"
                  />

                  <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1">
                    <h3 className="line-clamp-2 text-[12px] font-bold leading-6 text-[#263330] dark:text-gray-100">
                      {item.title}
                    </h3>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="truncate text-[10px] text-gray-400 dark:text-gray-500">
                        {item.date}
                      </span>
                      <span className="truncate text-[10px] text-[#008C78]">
                        {item.author}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-7 overflow-hidden rounded-[24px] border border-[#E9EFED] bg-white p-3.5 transition-colors dark:border-[#344156] dark:bg-[#202a3d]">
            <div className="grid grid-cols-2 gap-2 rounded-[16px] bg-[#F2F6F5] p-1.5 dark:bg-[#172235]">
              <button
                type="button"
                onClick={() => setActiveTab("details")}
                className={`h-11 rounded-[12px] text-[12px] font-bold transition-all ${
                  activeTab === "details"
                    ? "bg-[#008C78] text-white shadow-md shadow-[#008C78]/20"
                    : "text-gray-500 hover:bg-gray-200/70 dark:text-gray-400 dark:hover:bg-[#28364b]"
                }`}
              >
                جزئیات خبر
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("comments")}
                className={`h-11 rounded-[12px] text-[12px] font-bold transition-all ${
                  activeTab === "comments"
                    ? "bg-[#008C78] text-white shadow-md shadow-[#008C78]/20"
                    : "text-gray-500 hover:bg-gray-200/70 dark:text-gray-400 dark:hover:bg-[#28364b]"
                }`}
              >
                نظرات کاربران
              </button>
            </div>

            <div className="mt-5 min-w-0">
              {activeTab === "details" ? (
                <NewsDetailsInfo news={news} />
              ) : (
                <NewsReviews newsId={id} />
              )}
            </div>
          </section>

          <section className="mt-8">
            <NewsCards />
          </section>
        </div>
      </main>

      {/* نسخه دسکتاپ */}
      <div dir="rtl" className="hidden lg:block">
        <nav className="relative top-10 flex justify-center text-smalSubtitle text-[#008C78]">
          <span className="mx-1">صفحه اصلی /</span>
          <span className="mx-1">اخبار /</span>
          <span className="mx-1">{news.title}</span>
        </nav>

        <h1 className="mt-12 px-4 text-center text-[clamp(22px,3vw,32px)] font-bold leading-relaxed text-black dark:text-gray-100 sm:mt-15">
          {news.title}
        </h1>

        <div className="mx-auto mt-10 flex max-w-375 flex-col gap-6 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-stretch">
          <div className="mx-auto flex w-full max-w-120 shrink-0 flex-col gap-4 lg:mx-0 lg:w-[clamp(280px,28vw,480px)]">
            <InstructorCard
              name={news.addUserFullName}
              profileImage={profile}
            />
            <CourseRating rating={news.newsRate?.avg ?? 0} />
          </div>

          <div className="w-full lg:min-w-0 lg:flex-1">
            <img
              src={Banner}
              alt=""
              className="h-[clamp(200px,40vw,400px)] w-[95%] rounded-2xl object-cover"
            />

            <div className="mt-5 w-[95%]">
              <Stats
                newsId={id}
                data={news}
                state1={news?.newsCatregoryName ?? "-"}
                state2={
                  news?.insertDate
                    ? new Date(news.insertDate).toLocaleDateString("fa-IR")
                    : "—"
                }
                state3={news?.currentView ?? 0}
              />
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 flex max-w-375 flex-col gap-8 px-[clamp(16px,4vw,60px)] lg:flex-row lg:items-start">
          <aside className="w-full min-w-0 lg:w-[clamp(280px,28vw,425px)] lg:shrink-0">
            <div className="w-full rounded-[24px] border border-gray-100 bg-white p-4 shadow-sm transition-colors dark:border-[#344156] dark:bg-[#202a3d] dark:shadow-black/10">
              <h2 className="mb-4 text-right text-xl font-bold text-black dark:text-gray-100">
                جدیدترین اخبار
              </h2>

              <div className="flex flex-col gap-3">
                {latestNews.map((item) => (
                  <div
                    key={item.id}
                    className="flex min-h-23.75 items-center gap-3 rounded-[18px] border border-gray-200 p-2 transition-colors dark:border-[#3b465b] dark:bg-[#263247]"
                  >
                    <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch py-1 text-right">
                      <h3 className="line-clamp-2 text-sm font-bold leading-6 text-black dark:text-gray-100">
                        {item.title}
                      </h3>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
                        <span className="text-[10px] text-gray-400 dark:text-gray-500">
                          {item.date}
                        </span>

                        <span className="text-[10px] text-gray-500 dark:text-gray-400">
                          {item.author}
                        </span>
                      </div>
                    </div>

                    <img
                      src={wiscript}
                      alt={item.title}
                      className="h-[clamp(60px,8vw,78px)] w-[clamp(60px,8vw,78px)] shrink-0 rounded-[13px] object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          <section className="w-full min-w-0 flex-1">
            <div className="flex min-h-20 w-full flex-wrap gap-2 pt-4">
              <button
                onClick={() => setActiveTab("details")}
                className={`h-11 w-[clamp(110px,14vw,128px)] cursor-pointer rounded-4xl transition-colors ${
                  activeTab === "details"
                    ? "bg-[#008C78] text-white"
                    : "text-black hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#263247]"
                }`}
              >
                جزئیات خبر
              </button>

              <button
                onClick={() => setActiveTab("comments")}
                className={`h-11 w-[clamp(110px,14vw,128px)] cursor-pointer rounded-4xl transition-colors ${
                  activeTab === "comments"
                    ? "bg-[#008C78] text-white"
                    : "text-black hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#263247]"
                }`}
              >
                نظرات کاربران
              </button>
            </div>

            <div className="mt-4 w-full min-w-0">
              {activeTab === "details" ? (
                <NewsDetailsInfo news={news} />
              ) : (
                <NewsReviews newsId={id} />
              )}
            </div>
          </section>
        </div>

        <div className="mx-auto mt-16 w-full max-w-375 px-[clamp(16px,4vw,60px)]">
          <NewsCards />
        </div>
      </div>

      <BackToTop />
      <Footer />
    </div>
  );
};

export default NewsDetail;

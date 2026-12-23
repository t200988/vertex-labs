import NewsCard from "../News/NewsCard";
import NewsCardList from "../News/NewsCardList";
import news1 from "../../assets/Images/Rectangle 52.png";

import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";

import { useEffect } from "react";
import { Link } from "react-router-dom";
import AppButton from "./AppButton";

const NewsSkeleton = ({ view }) => {
  return (
    <div
      dir="rtl"
      className={
        view === "grid"
          ? "mt-8 grid w-full min-w-0 grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          : "mt-8 grid w-full grid-cols-1 gap-5"
      }
    >
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className={`relative w-full min-w-0 overflow-hidden rounded-xl bg-white shadow-sm sm:rounded-[24px] ${
            view === "grid"
              ? "h-[250px] sm:h-[443px]"
              : "min-h-[220px] flex flex-col gap-4 p-3 sm:flex-row"
          }`}
        >
          <div
            className={`skeleton-shimmer shrink-0 ${
              view === "grid"
                ? "h-[90px] w-full sm:h-[222px]"
                : "h-52 w-full rounded-xl sm:h-[180px] sm:w-1/3 lg:w-1/4"
            }`}
          />

          <div className="skeleton-shimmer absolute right-1.5 top-1.5 z-10 h-7 w-7 rounded-full sm:right-4 sm:top-4 sm:h-11 sm:w-11" />

          <div
            className={`flex min-w-0 flex-1 flex-col gap-2 sm:gap-4 ${
              view === "grid"
                ? "-mt-3 rounded-t-xl bg-white px-2 pb-2 pt-3 sm:-mt-8 sm:rounded-t-[28px] sm:px-4 sm:pb-4 sm:pt-7"
                : "py-2"
            }`}
          >
            <div className="skeleton-shimmer h-3 w-3/4 rounded-full sm:h-5" />

            <div className="flex flex-col gap-2">
              <div className="skeleton-shimmer h-2 w-full rounded-full sm:h-3" />
              <div className="skeleton-shimmer h-2 w-5/6 rounded-full sm:h-3" />
              <div className="skeleton-shimmer hidden h-3 w-2/3 rounded-full sm:block" />
            </div>

            <div className="mt-auto flex items-end justify-between pt-2 sm:pt-4">
              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="skeleton-shimmer h-3 w-10 rounded-full sm:h-4 sm:w-20" />
                <div className="skeleton-shimmer h-3 w-12 rounded-full sm:h-4 sm:w-24" />
              </div>

              <div className="flex flex-col gap-3 sm:gap-4">
                <div className="skeleton-shimmer h-3 w-7 rounded-full sm:h-4 sm:w-12" />
                <div className="skeleton-shimmer h-3 w-7 rounded-full sm:h-4 sm:w-12" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const NewsError = ({ onRetry, isFetching }) => {
  return (
    <section
      dir="rtl"
      className="col-span-full mt-5 flex w-full flex-col items-center gap-3 py-10 text-center"
    >
      <h3 className="text-lg font-bold text-red-500">
        دریافت اخبار با مشکل مواجه شد!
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

const NewsCards = ({
  view = "grid",
  search = "",
  selectedCategories = [],
  onResultsChange,
  sortBy = "newest",
  rowsPerPage = 6,
  currentPage = 1,
}) => {
  const { data, isPending, isError, refetch, isFetching } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const news = data?.news ?? [];

  const filteredNews = news.filter((item) => {
    const matchesSearch = (item.title ?? "")
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(item.newsCatregoryName);

    return matchesSearch && matchesCategory;
  });

  const sortedNews = [...filteredNews].sort((a, b) => {
    const dateA = new Date(a.insertDate).getTime() || 0;
    const dateB = new Date(b.insertDate).getTime() || 0;

    return sortBy === "newest" ? dateB - dateA : dateA - dateB;
  });

  const resultsCount = sortedNews.length;

  useEffect(() => {
    onResultsChange?.(resultsCount);
  }, [resultsCount, onResultsChange]);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const visibleNews = sortedNews.slice(startIndex, startIndex + rowsPerPage);

  if (isPending) {
    return <NewsSkeleton view={view} />;
  }

  if (isError) {
    return <NewsError onRetry={refetch} isFetching={isFetching} />;
  }

  return (
    <section dir="ltr" className="w-full min-w-0 px-0 py-8">
      {view === "grid" && (
        <div
          dir="rtl"
          className="grid w-full min-w-0 grid-cols-3 gap-2 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
        >
          {visibleNews.map((news) => (
            <Link
              key={news.id}
              to={`/newsdetail/${news.id}`}
              className="block min-w-0"
            >
              <NewsCard
                newsId={news.id}
                image={news1}
                title={news.title}
                subtitle={news.miniDescribe}
                star={news.newsRate?.avg ?? 0}
                date={
                  news.insertDate
                    ? new Date(news.insertDate).toLocaleDateString("fa-IR")
                    : "—"
                }
                eye={news.currentView ?? 0}
                type={news.newsCatregoryName}
              />
            </Link>
          ))}
        </div>
      )}

      {view === "list" && (
        <div className="grid w-full grid-cols-1 gap-5">
          {visibleNews.map((news) => (
            <NewsCardList
              key={news.id}
              image={news1}
              title={news.title}
              subtitle={news.miniDescribe}
              star={news.newsRate?.avg ?? 0}
              date={news.insertDate}
              eye={news.currentView ?? 0}
              type={news.newsCatregoryName}
            />
          ))}
        </div>
      )}

      {resultsCount === 0 && (
        <p className="py-10 text-center text-gray-500" dir="rtl">
          خبری با این مشخصات پیدا نشد.
        </p>
      )}
    </section>
  );
};

export default NewsCards;

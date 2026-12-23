import CommentForm from "../NewsDetail/NewsComment/CommentForm";
import CommentCard from "../NewsDetail/NewsComment/CommentCard";
import { getNewsComments, addNewsComment } from "../../Api/newsComments";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

const CommentSkeleton = () => {
  return (
    <>
      {/* Desktop Skeleton */}
      <section
        dir="rtl"
        className="hidden w-full animate-pulse rounded-2xl bg-white p-6 lg:block"
      >
        <div className="mb-6 h-6 w-32 rounded-lg bg-gray-200" />
        <div className="mb-6 h-6 w-28 rounded-lg bg-gray-200" />

        <div className="flex flex-col gap-5">
          <div className="h-14 w-full rounded-xl bg-gray-200" />
          <div className="h-5 w-24 rounded-lg bg-gray-200" />
          <div className="h-32 w-full rounded-xl bg-gray-200" />
          <div className="h-11 w-32 rounded-xl bg-gray-200" />
        </div>

        <div className="mt-8 space-y-6">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-xl border border-gray-200 p-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-28 rounded bg-gray-200" />
                  <div className="h-3 w-20 rounded bg-gray-200" />
                </div>
              </div>

              <div className="mt-5 h-4 w-36 rounded bg-gray-200" />

              <div className="mt-4 space-y-2">
                <div className="h-3 w-full rounded bg-gray-200" />
                <div className="h-3 w-4/5 rounded bg-gray-200" />
              </div>

              <div className="mt-5 h-5 w-24 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </section>

      {/* Mobile Skeleton */}
      <section
        dir="rtl"
        className="animate-pulse rounded-xl border border-gray-100 bg-white p-2 lg:hidden"
      >
        <div className="mb-3 h-3 w-24 rounded bg-gray-200" />
        <div className="h-8 w-full rounded-lg bg-gray-200" />
        <div className="mt-2 h-14 w-full rounded-lg bg-gray-200" />

        <div className="mt-3 space-y-2">
          {[1, 2, 3].map((item) => (
            <div key={item} className="rounded-lg border border-gray-100 p-2">
              <div className="h-2.5 w-20 rounded bg-gray-200" />
              <div className="mt-2 h-2.5 w-full rounded bg-gray-200" />
              <div className="mt-1.5 h-2.5 w-3/4 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

const NewsReviews = ({ newsId }) => {
  const [visibleComments, setVisibleComments] = useState(3);

  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["newsComments", newsId],
    queryFn: () => getNewsComments(newsId),
    enabled: !!newsId,
    staleTime: 60000,
  });

  const queryClient = useQueryClient();

  const addCommentMutation = useMutation({
    mutationFn: (commentData) =>
      addNewsComment({
        ...commentData,
        newsId,
        userIpAddress: "127.0.0.1",
        userId: Number(localStorage.getItem("id")),
      }),

    onSuccess: () => {
      toast.success("نظر شما با موفقیت ثبت شد.");

      queryClient.invalidateQueries({
        queryKey: ["newsComments", newsId],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ثبت نظر با مشکل مواجه شد.",
      );
    },
  });

  if (isPending) {
    return <CommentSkeleton />;
  }

  if (isError) {
    return (
      <section
        dir="rtl"
        className="flex w-full flex-col items-center justify-center gap-3 rounded-xl bg-white px-3 py-6 text-center lg:gap-4 lg:rounded-2xl lg:px-6 lg:py-12"
      >
        <p className="text-[11px] font-semibold text-gray-700 lg:text-base">
          دریافت نظرات با مشکل مواجه شد.
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="rounded-lg bg-[#008C78] px-4 py-2 text-[10px] text-white transition-colors hover:bg-[#007563] disabled:opacity-60 lg:rounded-xl lg:px-6 lg:py-3 lg:text-sm"
        >
          {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
        </button>
      </section>
    );
  }

  const comments = Array.isArray(data) ? data : [];
  const displayedComments = comments.slice(0, visibleComments);

  return (
    <>
      {/* Mobile */}
      <section
        dir="rtl"
        className="w-full min-w-0 rounded-xl border border-gray-100 bg-white p-2 shadow-sm lg:hidden"
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-xs font-extrabold text-[#263330]">
            نظرات کاربران
          </h2>

          <span className="rounded-md bg-[#EAF5F2] px-2 py-1 text-[9px] font-bold text-[#008C78]">
            {comments.length} نظر
          </span>
        </div>

        <div className="mb-2 border-b border-gray-100 pb-2">
          <CommentForm
            onAddComment={addCommentMutation.mutateAsync}
            isLoading={addCommentMutation.isPending}
          />
        </div>

        {comments.length === 0 && (
          <p className="py-3 text-center text-[10px] text-gray-400">
            هنوز نظری ثبت نشده است
          </p>
        )}

        <div className="space-y-2">
          {displayedComments.map((item) => (
            <div
              key={item.id}
              className="min-w-0 overflow-hidden rounded-lg border border-gray-100 bg-[#FCFDFD] p-1.5"
            >
              <CommentCard
                newsId={newsId}
                commentId={item.id}
                name={item.userFullName}
                date={item.inserDate}
                title={item.title}
                text={item.describe}
                likeCount={item.likeCount}
                dislikeCount={item.dissLikeCount}
                isLiked={item.currentUserIsLike}
                isDisliked={item.currentUserIsDissLike}
              />
            </div>
          ))}
        </div>

        {comments.length > 3 && (
          <div className="mt-2 flex justify-center gap-2">
            {visibleComments < comments.length && (
              <button
                type="button"
                onClick={() => setVisibleComments((prev) => prev + 3)}
                className="rounded-md bg-[#008C78] px-3 py-1.5 text-[10px] font-bold text-white transition hover:bg-[#007563]"
              >
                نمایش بیشتر
              </button>
            )}

            {visibleComments > 3 && (
              <button
                type="button"
                onClick={() => setVisibleComments(3)}
                className="rounded-md border border-gray-200 px-3 py-1.5 text-[10px] font-bold text-gray-500 transition hover:bg-gray-50"
              >
                نمایش کمتر
              </button>
            )}
          </div>
        )}
      </section>

      {/* Desktop */}
      <section
        dir="rtl"
        className="hidden w-full rounded-2xl bg-white p-6 lg:block"
      >
        <h2 className="mb-6 text-lg font-bold text-[#1E1E1E]">همه‌ی نظرات</h2>

        <h2 className="mb-6 text-lg font-bold text-subtitle text-[#1E1E1E]">
          عنوان دیدگاه
        </h2>

        <CommentForm
          onAddComment={addCommentMutation.mutateAsync}
          isLoading={addCommentMutation.isPending}
        />

        <div className="mt-8">
          {comments.length === 0 && (
            <p className="py-6 text-center text-gray-500">
              هنوز نظری ثبت نشده است
            </p>
          )}

          {displayedComments.map((item) => (
            <CommentCard
              key={item.id}
              newsId={newsId}
              commentId={item.id}
              name={item.userFullName}
              date={item.inserDate}
              title={item.title}
              text={item.describe}
              likeCount={item.likeCount}
              dislikeCount={item.dissLikeCount}
              isLiked={item.currentUserIsLike}
              isDisliked={item.currentUserIsDissLike}
            />
          ))}

          {comments.length > 3 && (
            <div className="mt-6 flex justify-center gap-3">
              {visibleComments < comments.length && (
                <button
                  type="button"
                  onClick={() => setVisibleComments((prev) => prev + 3)}
                  className="cursor-pointer rounded-xl border border-[#008C78] px-8 py-3 text-sm font-semibold text-[#008C78] transition hover:bg-[#008C78] hover:text-white"
                >
                  نمایش بیشتر
                </button>
              )}

              {visibleComments > 3 && (
                <button
                  type="button"
                  onClick={() => setVisibleComments(3)}
                  className="cursor-pointer rounded-xl border border-gray-300 px-8 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-100"
                >
                  نمایش کمتر
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default NewsReviews;

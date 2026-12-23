import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  addNewsLike,
  addNewsDisLike,
  deleteNewsLike,
} from "../../Api/NewsDetailApi";

const NewsInformation = ({ state1, state2, state3, newsId, data }) => {
  const queryClient = useQueryClient();

  const reaction = data?.currentUserIsLike
    ? "like"
    : data?.currentUserIsDissLike
      ? "dislike"
      : null;

  const likeMutation = useMutation({
    mutationFn: () => addNewsLike(newsId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
      });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: () => addNewsDisLike(newsId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
      });
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: () => deleteNewsLike(data?.likeId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["newsDetail", newsId],
      });
    },
  });

  const handleReaction = (type) => {
    if (type === "like") {
      if (reaction === "like") {
        deleteLikeMutation.mutate();
      } else {
        likeMutation.mutate();
      }
    } else {
      dislikeMutation.mutate();
    }
  };

  const isPending =
    likeMutation.isPending ||
    dislikeMutation.isPending ||
    deleteLikeMutation.isPending;

  return (
    <>
      {/* Mobile */}
      <div
        dir="rtl"
        className="flex w-full flex-col gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-sm lg:hidden"
      >
        <div className="flex min-w-0 items-center gap-1.5 overflow-hidden">
          <span className="max-w-[42%] truncate rounded-md bg-[#EAF5F2] px-2 py-1 text-[9px] font-bold text-[#008C78]">
            {state1}
          </span>

          <span className="truncate rounded-md bg-gray-50 px-2 py-1 text-[9px] text-gray-500">
            {state2}
          </span>

          <span className="shrink-0 rounded-md bg-gray-50 px-2 py-1 text-[9px] text-gray-500">
            {state3} بازدید
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-2">
          <span className="text-[9px] font-medium text-gray-500">
            نظرت درباره خبر؟
          </span>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              disabled={isPending}
              type="button"
              onClick={() => handleReaction("dislike")}
              className={`flex h-7 min-w-[52px] items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold transition disabled:opacity-50 ${
                reaction === "dislike"
                  ? "bg-[#008C78] text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {data?.currentDissLikeCount ?? 0}
              <ThumbsDown
                size={12}
                fill={reaction === "dislike" ? "white" : "none"}
                color={reaction === "dislike" ? "white" : "currentColor"}
              />
            </button>

            <button
              disabled={isPending}
              type="button"
              onClick={() => handleReaction("like")}
              className={`flex h-7 min-w-[52px] items-center justify-center gap-1 rounded-lg px-2 text-[10px] font-bold transition disabled:opacity-50 ${
                reaction === "like"
                  ? "bg-[#008C78] text-white"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {data?.currentLikeCount ?? 0}
              <ThumbsUp
                size={12}
                fill={reaction === "like" ? "white" : "none"}
                color={reaction === "like" ? "white" : "currentColor"}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Desktop */}
      <div
        dir="rtl"
        className="hidden w-full items-center justify-between lg:flex"
      >
        <div className="flex gap-2">
          <div className="rounded-full border border-gray-400 px-3 py-2 text-gray-900">
            {state1}
          </div>

          <div className="rounded-full px-3 py-2 text-gray-900">{state2}</div>

          <div className="rounded-full px-3 py-2 text-gray-900">{state3}</div>
        </div>

        <div className="mr-auto flex gap-2">
          <button
            disabled={isPending}
            type="button"
            onClick={() => handleReaction("dislike")}
            className={`flex min-w-18 cursor-pointer items-center gap-2 rounded-full px-3 py-2 transition-colors duration-200 ${
              reaction === "dislike"
                ? "bg-[#008C78] text-white"
                : "bg-gray-300 text-gray-950"
            }`}
          >
            {data?.currentDissLikeCount ?? 0}
            <ThumbsDown
              fill={reaction === "dislike" ? "white" : "none"}
              color={reaction === "dislike" ? "white" : "black"}
            />
          </button>

          <button
            disabled={isPending}
            type="button"
            onClick={() => handleReaction("like")}
            className={`flex min-w-18 cursor-pointer items-center gap-2 rounded-full px-3 py-2 transition-colors duration-200 ${
              reaction === "like"
                ? "bg-[#008C78] text-white"
                : "bg-gray-300 text-gray-950"
            }`}
          >
            {data?.currentLikeCount ?? 0}
            <ThumbsUp
              fill={reaction === "like" ? "white" : "none"}
              color={reaction === "like" ? "white" : "black"}
            />
          </button>
        </div>
      </div>
    </>
  );
};

export default NewsInformation;

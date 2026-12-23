import { motion } from "motion/react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  addCourseLike,
  addCourseDisLike,
  deleteCourseLike,
} from "../../Api/courseDetails";
import { ThumbsUp, ThumbsDown } from "lucide-react";

const CourseInformation = ({ courseId, data }) => {
  const reaction = data?.userIsLiked
    ? "like"
    : data?.userIsDissLike
      ? "dislike"
      : null;

  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: () => addCourseLike(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });

  const dislikeMutation = useMutation({
    mutationFn: () => addCourseDisLike(courseId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });

  const deleteLikeMutation = useMutation({
    mutationFn: () => deleteCourseLike(data?.userLikeId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["courseDetail", courseId],
      });
    },
  });

  const isPending =
    likeMutation.isPending ||
    dislikeMutation.isPending ||
    deleteLikeMutation.isPending;

  const handleReaction = (type) => {
    if (isPending) return;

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

  const itemVariants = {
    hidden: { opacity: 0, y: 12, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const buttonVariants = {
    rest: { scale: 1, y: 0 },
    hover: {
      scale: 1.06,
      y: -3,
      transition: { type: "spring", stiffness: 400, damping: 12 },
    },
    tap: {
      scale: 0.88,
      transition: { type: "spring", stiffness: 500, damping: 15 },
    },
  };

  return (
    <motion.div
      dir="rtl"
      className="flex flex-wrap items-center gap-y-3"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.1 },
        },
      }}
    >
      <div className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">
        {["HTML", "فرانت اند", "W3C"].map((tag) => (
          <motion.div
            key={tag}
            variants={itemVariants}
            whileHover={{
              y: -3,
              scale: 1.04,
              transition: { type: "spring", stiffness: 400, damping: 15 },
            }}
            className="rounded-full border border-gray-300 px-2.5 py-1.5 text-[10px] text-gray-800 transition-colors dark:border-[#3b4253] dark:text-gray-200 sm:px-3 sm:py-2 sm:text-sm"
          >
            {tag}
          </motion.div>
        ))}
      </div>

      <div className="mr-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        <motion.button
          variants={itemVariants}
          initial="rest"
          whileHover="hover"
          whileTap="tap"
          disabled={isPending}
          type="button"
          onClick={() => handleReaction("dislike")}
          className={`flex h-8 min-w-[57px] items-center justify-center gap-1.5 rounded-full px-2.5 text-xs transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:min-w-[70px] sm:gap-2 sm:px-3 sm:text-sm ${
            reaction === "dislike"
              ? "bg-[#008C78] text-white"
              : "bg-gray-200 text-gray-800 dark:bg-[#343d55] dark:text-gray-200"
          }`}
        >
          <motion.span
            key={data?.dissLikeCount}
            initial={{ scale: 1.5, y: -5 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
          >
            {data?.dissLikeCount ?? 0}
          </motion.span>

          <motion.span
            animate={
              reaction === "dislike"
                ? { rotate: [0, -18, 12, 0], scale: [1, 1.25, 1] }
                : { rotate: 0, scale: 1 }
            }
            transition={{ duration: 0.45 }}
          >
            <ThumbsDown
              size={16}
              fill={reaction === "dislike" ? "white" : "none"}
              color={reaction === "dislike" ? "white" : "currentColor"}
              className="sm:h-[18px] sm:w-[18px]"
            />
          </motion.span>
        </motion.button>

        <motion.button
          variants={itemVariants}
          initial="rest"
          whileHover="hover"
          whileTap="tap"
          disabled={isPending}
          type="button"
          onClick={() => handleReaction("like")}
          className={`flex h-8 min-w-[57px] items-center justify-center gap-1.5 rounded-full px-2.5 text-xs transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:min-w-[70px] sm:gap-2 sm:px-3 sm:text-sm ${
            reaction === "like"
              ? "bg-[#008C78] text-white"
              : "bg-gray-200 text-gray-800 dark:bg-[#343d55] dark:text-gray-200"
          }`}
        >
          <motion.span
            key={data?.likeCount}
            initial={{ scale: 1.5, y: -5 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 12 }}
          >
            {data?.likeCount ?? 0}
          </motion.span>

          <motion.span
            animate={
              reaction === "like"
                ? { rotate: [0, -15, 12, 0], scale: [1, 1.3, 1] }
                : { rotate: 0, scale: 1 }
            }
            transition={{ duration: 0.45 }}
          >
            <ThumbsUp
              size={16}
              fill={reaction === "like" ? "white" : "none"}
              color={reaction === "like" ? "white" : "currentColor"}
              className="sm:h-[18px] sm:w-[18px]"
            />
          </motion.span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CourseInformation;

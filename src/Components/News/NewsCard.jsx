import star2 from "../../assets/Images/Vector8.png";
import eye2 from "../../assets/Images/Vector22.png";
import levele from "../../assets/Images/Vector21.png";
import table from "../../assets/Images/Vector20.png";

import HeartButton from "../Common/HeartButton";
import { Tooltip } from "@heroui/react";

import { useMyFavoriteNews } from "../../hooks/Dashboard/useMyFavoriteNews";
import { useAddFavoriteNews } from "../../hooks/Dashboard/useAddFavoriteNews";
import { useDeleteFavoriteNews } from "../../hooks/Dashboard/useDeleteFavoriteNews";

import { motion, useReducedMotion } from "motion/react";

const NewsCard = ({
  newsId,
  image,
  title,
  subtitle,
  star,
  date,
  eye,
  type,
}) => {
  const reduceMotion = useReducedMotion();

  const { data: favorites = [] } = useMyFavoriteNews();

  const addFavorite = useAddFavoriteNews();
  const deleteFavorite = useDeleteFavoriteNews();

  const favorite = favorites.find((item) => item.newsId === newsId);
  const isLiked = Boolean(favorite);

  const isPending = addFavorite.isPending || deleteFavorite.isPending;

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (isPending) return;

    if (favorite) {
      deleteFavorite.mutate(favorite.id);
    } else {
      addFavorite.mutate(newsId);
    }
  };

  return (
    <motion.div
      dir="rtl"
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={
        reduceMotion
          ? undefined
          : {
              y: -7,
              transition: {
                type: "spring",
                stiffness: 250,
                damping: 20,
              },
            }
      }
      className="cards-animation group relative flex h-[250px] w-full min-w-0 flex-col overflow-hidden rounded-xl bg-white shadow-sm transition-all duration-500 hover:shadow-[0_18px_40px_rgba(0,140,120,0.14)] dark:bg-[#111827] dark:shadow-[0_5px_18px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_18px_40px_rgba(0,0,0,0.35)] min-[480px]:h-[330px] sm:h-[380px] sm:rounded-[24px]"
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative h-[90px] w-full shrink-0 overflow-hidden min-[480px]:h-[135px] sm:h-[222px]">
        <motion.img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-top"
          initial={false}
          whileHover={
            reduceMotion
              ? undefined
              : {
                  scale: 1.08,
                  transition: {
                    duration: 0.8,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }
          }
        />

        {!reduceMotion && (
          <motion.div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            initial={{ x: "-120%" }}
            whileHover={{ x: "120%" }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>

      <motion.div
        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
        whileTap={reduceMotion ? undefined : { scale: 0.9 }}
        transition={{
          type: "spring",
          stiffness: 400,
          damping: 15,
        }}
        className="absolute right-1.5 top-1.5 z-20 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/35 shadow-sm backdrop-blur-md sm:right-4 sm:top-4 sm:h-12 sm:w-12"
      >
        <HeartButton
          isLiked={isLiked}
          disabled={isPending}
          onClick={handleFavoriteClick}
        />
      </motion.div>

      <div className="relative z-10 -mt-3 flex w-full min-w-0 flex-1 flex-col rounded-t-xl bg-white px-2 pb-2 pt-1 transition-colors duration-300 dark:bg-[#111827] min-[480px]:-mt-5 min-[480px]:px-2.5 sm:-mt-8 sm:rounded-t-[28px] sm:px-4 sm:pb-4 sm:pt-3">
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.45 }}
          title={title}
          className="mt-1 w-full truncate text-right text-[10px] font-bold text-[#1E1E1E] dark:text-gray-100 min-[480px]:text-[11px] sm:mt-4 sm:text-subtitle"
        >
          {title}
        </motion.h1>

        <Tooltip content={subtitle || "توضیحی ثبت نشده است."}>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.45 }}
            className="mt-1 line-clamp-2 min-h-[30px] w-full overflow-hidden text-right text-[9px] leading-[1.7] text-[#4b4a4a] dark:text-gray-400 min-[480px]:text-[10px] sm:mt-2 sm:min-h-[42px] sm:text-smalSubtitle sm:leading-6"
          >
            {subtitle}
          </motion.p>
        </Tooltip>

        <div className="mt-auto flex w-full items-start justify-between gap-1 border-t border-gray-100 pt-2 text-[8px] text-[#848484] dark:border-[#263247] dark:text-gray-400 min-[480px]:text-[9px] sm:gap-3 sm:pt-5 sm:text-smalSubtitle">
          <div className="flex min-w-0 flex-1 flex-col gap-2 min-[480px]:gap-2.5 sm:gap-3">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="flex min-w-0 items-center gap-1"
            >
              <img
                src={levele}
                alt=""
                className="h-3 w-3 shrink-0 object-contain sm:h-5 sm:w-5"
              />
              <span className="min-w-0 truncate">{type}</span>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.32, duration: 0.4 }}
              className="flex min-w-0 items-center gap-1"
            >
              <img
                src={table}
                alt=""
                className="h-3 w-3 shrink-0 object-contain sm:h-5 sm:w-5"
              />
              <span className="min-w-0 truncate" title={date}>
                {date}
              </span>
            </motion.div>
          </div>

          <div
            className="flex shrink-0 flex-col gap-2 min-[480px]:gap-2.5 sm:gap-3"
            dir="ltr"
          >
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.28, duration: 0.4 }}
              className="flex items-center gap-1"
            >
              <img
                src={eye2}
                alt=""
                className="h-3 w-3 shrink-0 object-contain sm:h-5 sm:w-5"
              />
              <span>{eye}</span>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
              className="flex items-center gap-1 text-[#F8BC24]"
            >
              <img
                src={star2}
                alt=""
                className="h-3 w-3 shrink-0 object-contain sm:h-5 sm:w-5"
              />
              <span>{Number(star).toFixed(1)}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;

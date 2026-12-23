import { motion } from "motion/react";
import { Star } from "lucide-react";

const CourseRating = ({ rating }) => {
  const numericRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const formattedRating = numericRating.toFixed(2).replace(/\.?0+$/, "");

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="w-full rounded-xl bg-white p-3 shadow-sm dark:bg-[#283046] sm:rounded-2xl sm:p-5"
    >
      <h1 className="text-sm font-bold text-[#1E1E1E] dark:text-gray-100 sm:text-subtitle">
        رضایت کاربران از دوره
      </h1>

      <div className="mt-3 flex items-center justify-center sm:mt-0 sm:justify-start">
        <div
          dir="ltr"
          className="flex items-center justify-center gap-1 sm:translate-y-6 sm:gap-1"
        >
          {[1, 2, 3, 4, 5].map((star) => {
            const fillPercent = Math.max(
              0,
              Math.min(100, (numericRating - (star - 1)) * 100),
            );

            return (
              <motion.div
                key={star}
                initial={{ opacity: 0, scale: 0.3, rotate: -35 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: star * 0.12,
                  type: "spring",
                  stiffness: 300,
                  damping: 12,
                }}
                whileHover={{
                  scale: 1.2,
                  rotate: 12,
                  transition: { type: "spring", stiffness: 400 },
                }}
                className="relative"
              >
                <Star
                  size={20}
                  fill="none"
                  color="#D1D5DB"
                  className="sm:h-[26px] sm:w-[26px]"
                />

                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${fillPercent}%` }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: 0.65 + star * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-y-0 left-0 overflow-hidden"
                >
                  <div className="w-5 sm:w-[26px]">
                    <Star
                      size={20}
                      fill="#F5B301"
                      color="#F5B301"
                      className="sm:h-[26px] sm:w-[26px]"
                    />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.h2
        initial={{ opacity: 0, x: 12 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="mt-2 text-left text-xs font-normal text-[#848484] dark:text-gray-400 sm:mt-0 sm:text-subtitle"
      >
        {formattedRating} امتیاز
      </motion.h2>
    </motion.div>
  );
};

export default CourseRating;

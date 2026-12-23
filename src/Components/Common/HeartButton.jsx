import { motion } from "motion/react";
import { Heart } from "lucide-react";

const HeartButton = ({ isLiked = false, onClick, disabled = false }) => {
  return (
    <motion.button
      type="button"
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      whileTap={{ scale: 0.82 }}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      aria-label={isLiked ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
      aria-pressed={isLiked}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/90 text-gray-500 shadow-md backdrop-blur-md transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:opacity-50"
    >
      <motion.span
        animate={{
          scale: isLiked ? [1, 1.3, 1] : 1,
        }}
        transition={{ duration: 0.3 }}
      >
        <Heart
          size={21}
          strokeWidth={2}
          color={isLiked ? "#ef4444" : "currentColor"}
          fill={isLiked ? "#ef4444" : "none"}
        />
      </motion.span>
    </motion.button>
  );
};

export default HeartButton;

import { motion } from "motion/react";

const Loading = () => {
  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[9999] flex min-h-screen items-center justify-center overflow-hidden bg-white"
    >
      <div className="flex w-full max-w-[240px] flex-col items-center">
        {/* Animated Logo */}
        <div className="mb-8 flex h-16 items-center justify-center gap-2">
          {[0, 1, 2].map((item) => (
            <motion.div
              key={item}
              className="w-3 rounded-full bg-[#008F7A]"
              animate={{
                height: ["18px", "48px", "18px"],
                opacity: [0.45, 1, 0.45],
              }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: item * 0.15,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* Main Text */}
        <motion.h2
          className="text-2xl font-black tracking-wide text-[#008F7A]"
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
        لس هاده
        </motion.h2>
        <p className="mt-2 text-xs font-medium tracking-[3px] text-gray-400">
          لطفا صبر کنید
        </p>
        <p className="mt-2 text-xs font-medium tracking-[3px] text-gray-400">
          PLEASE WAIT
        </p>
      </div>
    </div>
  );
};

export default Loading;

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="بازگشت به بالای صفحه"
          initial={{ opacity: 0, y: 15, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.85 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="group fixed bottom-4 right-4 z-50 flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-gradient-to-br from-[#00A88F] to-[#006F60] text-white shadow-[0_5px_16px_rgba(0,140,120,0.25)] transition-all duration-500 active:scale-90 sm:bottom-7 sm:right-7 sm:h-14 sm:w-14 sm:rounded-2xl sm:hover:w-36 sm:hover:rounded-full sm:hover:shadow-[0_12px_35px_rgba(0,140,120,0.4)]"
        >
          <span className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/10 to-white/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          <span className="absolute inset-0 flex items-center justify-center transition-transform duration-500 ease-out sm:group-hover:-translate-y-16">
            <ArrowUp
              size={19}
              strokeWidth={2.5}
              className="drop-shadow-sm sm:h-[23px] sm:w-[23px]"
            />
          </span>

          <span className="absolute right-[3.7rem] hidden whitespace-nowrap text-[11px] font-bold tracking-tight opacity-0 transition-all duration-300 sm:block sm:group-hover:opacity-100">
            بازگشت به بالا
          </span>

          <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10 transition-all duration-300 sm:rounded-2xl sm:group-hover:rounded-full sm:group-hover:ring-white/25" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;

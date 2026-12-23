import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  FileText,
  Copy,
  Check,
  X,
  BookOpen,
  BrainCircuit,
  RefreshCw,
} from "lucide-react";

import TextToSpeech from "../Common/TextToSpeech";
import generateCourseInsight from "../../geminiCourseInsight";

const CourseDescribtion = ({ discribtion, title }) => {
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [aiContent, setAiContent] = useState("");
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiError, setAiError] = useState("");

  const [summary, setSummary] = useState("");
  const [isSummaryLoading, setIsSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  const paragraphs = (discribtion || []).filter(
    (block) => block.type === "paragraph",
  );

  const readableText = paragraphs.map((block) => block.data.text).join(". ");

  const handleGenerateAI = async () => {
    setIsAILoading(true);
    setAiError("");
    setAiContent("");

    try {
      const result = await generateCourseInsight(title, readableText);
      setAiContent(result);
    } catch (error) {
      console.error("AI Generation Error:", error);
      setAiError(error.message || "دریافت اطلاعات با خطا مواجه شد.");
    } finally {
      setIsAILoading(false);
    }
  };

  const handleGenerateSummary = async () => {
    if (!readableText.trim() || isSummaryLoading) return;

    setIsSummaryLoading(true);
    setSummaryError("");
    setSummary("");

    try {
      const response = await fetch("http://localhost:3001/api/course-summary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title,
          description: readableText,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "خطا در خلاصه‌سازی متن");
      }

      setSummary(data.content);
    } catch (error) {
      console.error("Summary Error:", error);
      setSummaryError(error.message || "خلاصه‌سازی با خطا مواجه شد.");
    } finally {
      setIsSummaryLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1800);
    } catch (error) {
      console.error("Copy Error:", error);
    }
  };

  const handleOpenAI = () => {
    setIsAIOpen(true);
    handleGenerateAI();
  };

  const buttonVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.035, y: -2 },
    tap: { scale: 0.97 },
  };

  const actionButton =
    "flex h-10 min-w-0 flex-1 items-center justify-center gap-1.5 rounded-xl px-2 text-[10px] font-semibold transition-all sm:h-auto sm:flex-none sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm";

  return (
    <div
      className="flex min-w-0 flex-col gap-3 text-[#1E1E1E] sm:gap-5"
      dir="rtl"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4"
      >
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F6F2] text-[#008C78] sm:h-10 sm:w-10 sm:rounded-xl">
            <BookOpen size={17} className="sm:hidden" />
            <BookOpen size={21} className="hidden sm:block" strokeWidth={1.8} />
          </div>

          <div>
            <h1 className="text-sm font-bold sm:text-[18px]">توضیحات</h1>
            <p className="mt-0.5 text-[9px] text-[#A0A0A0] sm:mt-1 sm:text-[11px]">
              با جزئیات بیشتری از این دوره آشنا شو
            </p>
          </div>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center sm:gap-2">
          <motion.button
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onClick={handleOpenAI}
            className={`${actionButton} relative overflow-hidden bg-gradient-to-l from-[#007565] to-[#009E89] text-white shadow-sm`}
          >
            <motion.span
              animate={{ rotate: [0, 12, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
            >
              <Sparkles size={14} className="sm:hidden" />
              <Sparkles size={17} className="hidden sm:block" />
            </motion.span>
            <span className="truncate">بیشتر بشناسش</span>
            <motion.span
              className="absolute inset-0 bg-white/15"
              initial={{ x: "100%" }}
              whileHover={{ x: "-100%" }}
              transition={{ duration: 0.55 }}
            />
          </motion.button>

          <motion.button
            variants={buttonVariants}
            initial="rest"
            whileHover="hover"
            whileTap="tap"
            onClick={handleGenerateSummary}
            disabled={isSummaryLoading}
            className={`${actionButton} border border-[#B9DDD4] bg-white text-[#008C78] shadow-sm hover:border-[#008C78] hover:bg-[#F1FAF7] disabled:cursor-not-allowed disabled:opacity-60`}
          >
            {isSummaryLoading ? (
              <RefreshCw
                size={13}
                className="shrink-0 animate-spin sm:h-4 sm:w-4"
              />
            ) : (
              <FileText size={13} className="shrink-0 sm:h-4 sm:w-4" />
            )}
            <span className="truncate">
              {isSummaryLoading ? "در حال خلاصه‌سازی..." : "خلاصه‌سازی هوشمند"}
            </span>
          </motion.button>

          <div className="col-span-2 flex min-w-0 justify-start sm:col-span-1 sm:block [&>div]:w-full sm:[&>div]:w-auto">
            <TextToSpeech text={readableText} />
          </div>
        </div>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.12 },
          },
        }}
        className="flex flex-col gap-2 sm:gap-3"
      >
        {paragraphs.map((block, index) => (
          <motion.div
            key={block.id || index}
            variants={{
              hidden: { opacity: 0, y: 14 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5 },
              },
            }}
          >
            <p className="text-[11px] leading-7 font-normal text-[#848484] transition-colors duration-300 hover:text-[#555] sm:cursor-pointer sm:text-subtitle sm:leading-8">
              {block.data.text}
            </p>
          </motion.div>
        ))}
      </motion.div>

      <AnimatePresence>
        {(summary || isSummaryLoading || summaryError) && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.98 }}
            transition={{ duration: 0.45 }}
            className="relative mt-1 overflow-hidden rounded-xl border border-[#DCEDE7] bg-gradient-to-br from-[#F9FCFB] to-[#EFF8F5] p-3 sm:mt-2 sm:rounded-2xl sm:p-5"
          >
            <div className="absolute -left-12 -top-12 h-36 w-36 rounded-full bg-[#008C78]/5 blur-2xl" />

            <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2 sm:mb-5 sm:gap-3">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DDF3EC] text-[#008C78] sm:h-10 sm:w-10 sm:rounded-xl">
                  <BrainCircuit size={17} className="sm:hidden" />
                  <BrainCircuit size={21} className="hidden sm:block" />
                </div>

                <div>
                  <h3 className="text-xs font-bold text-[#006F61] sm:text-base">
                    خلاصه هوشمند دوره
                  </h3>
                  <p className="mt-0.5 text-[9px] text-[#91A9A2] sm:mt-1 sm:text-[11px]">
                    تهیه‌شده با کمک هوش مصنوعی
                  </p>
                </div>
              </div>

              {summary && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 rounded-lg border border-[#DCEDE7] bg-white px-2.5 py-1.5 text-[10px] font-semibold text-[#008C78] transition hover:bg-[#E9F7F3] sm:gap-2 sm:px-3 sm:py-2 sm:text-xs"
                >
                  {isCopied ? <Check size={13} /> : <Copy size={13} />}
                  {isCopied ? "کپی شد" : "کپی خلاصه"}
                </motion.button>
              )}
            </div>

            {isSummaryLoading ? (
              <div className="flex flex-col items-center gap-3 py-6 sm:gap-4 sm:py-9">
                <div className="relative flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
                  <motion.div
                    className="absolute inset-0 rounded-full border-2 border-[#D1EAE5]"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                  <BrainCircuit size={19} className="text-[#008C78]" />
                </div>

                <p className="text-[10px] text-[#848484] sm:text-sm">
                  هوش مصنوعی در حال خلاصه‌سازی مطالب است...
                </p>
              </div>
            ) : summaryError ? (
              <div className="flex flex-col items-center gap-2 py-4 sm:gap-3 sm:py-5">
                <p className="text-[11px] text-red-500 sm:text-sm">
                  {summaryError}
                </p>
                <button
                  onClick={handleGenerateSummary}
                  className="rounded-lg bg-[#008C78] px-3 py-1.5 text-[10px] text-white transition hover:bg-[#007565] sm:rounded-xl sm:px-4 sm:py-2 sm:text-sm"
                >
                  تلاش مجدد
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="relative whitespace-pre-line text-[11px] leading-7 text-[#555] sm:text-sm sm:leading-9"
              >
                {summary}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAIOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-2 backdrop-blur-sm sm:p-4"
            onClick={() => setIsAIOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 24,
              }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/60 bg-white p-3 shadow-[0_25px_80px_rgba(0,50,45,0.22)] sm:rounded-[24px] sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative mb-3 overflow-hidden rounded-xl bg-gradient-to-l from-[#006F61] via-[#008C78] to-[#00A58D] p-3 text-white sm:mb-6 sm:rounded-2xl sm:p-5">
                <motion.div
                  className="absolute -left-8 -top-10 h-32 w-32 rounded-full bg-white/10 blur-sm"
                  animate={{ scale: [1, 1.2, 1], x: [0, 12, 0] }}
                  transition={{ duration: 5, repeat: Infinity }}
                />

                <motion.div
                  className="absolute -bottom-12 right-20 h-32 w-32 rounded-full bg-white/10 blur-sm"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />

                <div className="relative flex items-center justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                    <motion.div
                      animate={{ rotate: [0, 8, -8, 0] }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white shadow-inner backdrop-blur-sm sm:h-12 sm:w-12 sm:rounded-2xl"
                    >
                      <Sparkles size={19} className="sm:hidden" />
                      <Sparkles size={25} className="hidden sm:block" />
                    </motion.div>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold sm:text-lg">
                        بیشتر بشناسش
                      </h2>
                      <p className="mt-1 truncate text-[9px] text-white/80 sm:text-xs">
                        کشف دنیای {title} با کمک هوش مصنوعی
                      </p>
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ rotate: 90, scale: 1.08 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsAIOpen(false)}
                    className="shrink-0 rounded-lg bg-white/10 p-2 text-white transition-colors hover:bg-white/20 sm:rounded-xl sm:p-2.5"
                    aria-label="بستن پنجره"
                  >
                    <X size={17} />
                  </motion.button>
                </div>

                <div className="relative mt-3 flex items-center gap-2 text-[9px] text-white/80 sm:mt-5 sm:text-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A8FFE9]" />
                  <span>دستیار هوشمند آموزشی آکادمی بحر</span>
                </div>
              </div>

              <div className="min-h-[200px] max-h-[65vh] overflow-y-auto rounded-xl border border-[#E2F1ED] bg-gradient-to-br from-[#F8FCFA] to-[#EFF8F5] p-3 sm:min-h-[250px] sm:rounded-2xl sm:p-6">
                <h3 className="mb-3 flex items-center gap-2 text-sm font-extrabold text-[#006F61] sm:mb-4 sm:text-xl">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#DDF3EC] text-[#008C78] sm:h-9 sm:w-9 sm:rounded-xl">
                    <Sparkles size={15} />
                  </span>
                  با {title} بیشتر آشنا شو!
                </h3>

                {!isAILoading && !aiError && aiContent && (
                  <div className="mb-3 flex justify-start border-b border-[#DCEDE7] pb-3 sm:mb-5 sm:pb-4">
                    <TextToSpeech text={aiContent} />
                  </div>
                )}

                {isAILoading ? (
                  <div className="flex flex-col items-center justify-center gap-3 py-8 sm:gap-4 sm:py-12">
                    <div className="relative flex h-10 w-10 items-center justify-center sm:h-12 sm:w-12">
                      <motion.div
                        className="absolute inset-0 rounded-full border-[3px] border-[#D1EAE5] border-t-[#008C78]"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      <Sparkles size={17} className="text-[#008C78]" />
                    </div>

                    <p className="text-center text-[10px] text-[#848484] sm:text-sm">
                      هوش مصنوعی در حال آماده‌کردن مطالب جذاب برای شماست...
                    </p>
                  </div>
                ) : aiError ? (
                  <div className="flex flex-col items-center gap-3 py-6 sm:gap-4 sm:py-8">
                    <p className="text-center text-[11px] text-red-500 sm:text-sm">
                      {aiError}
                    </p>

                    <motion.button
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleGenerateAI}
                      className="flex items-center gap-2 rounded-lg bg-[#008C78] px-4 py-2 text-[10px] font-semibold text-white transition hover:bg-[#007565] sm:rounded-xl sm:px-5 sm:py-2.5 sm:text-sm"
                    >
                      <RefreshCw size={13} />
                      تلاش مجدد
                    </motion.button>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="whitespace-pre-line text-[11px] leading-7 text-[#555] sm:text-sm sm:leading-9"
                  >
                    {aiContent}
                  </motion.div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CourseDescribtion;

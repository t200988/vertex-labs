import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  Volume2,
  Gauge,
  ChevronDown,
  Check,
  GraduationCap,
  Smile,
  Zap,
  Moon,
  Play,
  Pause,
  Square,
} from "lucide-react";
import { generateSpeech } from "../../geminiTTS";

const TextToSpeech = ({ text }) => {
  const audioRef = useRef(null);
  const audioUrlRef = useRef("");

  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [rate, setRate] = useState(1);
  const [tone, setTone] = useState("با لحنی رسمی، آموزشی و واضح صحبت کن.");
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);

  const tones = [
    {
      label: "آموزشی و رسمی",
      description: "واضح و حرفه‌ای",
      value: "با لحنی رسمی، آموزشی و واضح صحبت کن.",
      icon: GraduationCap,
    },
    {
      label: "دوستانه و صمیمی",
      description: "طبیعی و راحت",
      value: "با لحنی دوستانه، صمیمی و طبیعی صحبت کن.",
      icon: Smile,
    },
    {
      label: "پرانرژی",
      description: "باانگیزه و جذاب",
      value: "با لحنی پرانرژی، باانگیزه و جذاب صحبت کن.",
      icon: Zap,
    },
    {
      label: "آرام و شمرده",
      description: "ملایم و آهسته",
      value: "با لحنی آرام، شمرده و ملایم صحبت کن.",
      icon: Moon,
    },
  ];

  const rates = [
    { label: "۰.۷۵×", description: "آهسته", value: 0.75 },
    { label: "۱×", description: "عادی", value: 1 },
    { label: "۱.۲۵×", description: "کمی سریع‌تر", value: 1.25 },
    { label: "۱.۵×", description: "سریع", value: 1.5 },
  ];

  const selectedTone = tones.find((item) => item.value === tone);
  const selectedRate = rates.find((item) => item.value === rate);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = "";
    }

    setIsPlaying(false);
    setIsPaused(false);
    setError("");

    return () => {
      if (audioRef.current) audioRef.current.pause();

      if (audioUrlRef.current) {
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = "";
      }
    };
  }, [text]);

  const handlePlay = async () => {
    if (!text?.trim() || isLoading) return;

    try {
      setError("");

      if (audioUrlRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.playbackRate = rate;
        await audioRef.current.play();
        return;
      }

      setIsLoading(true);

      const blob = await generateSpeech(text, tone);
      const url = URL.createObjectURL(blob);

      audioUrlRef.current = url;
      audioRef.current.src = url;
      audioRef.current.playbackRate = rate;

      await audioRef.current.play();
    } catch (err) {
      console.error("TTS Error:", err);
      setError(err.message || "خطا در تولید صدا");
      setIsPlaying(false);
      setIsPaused(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePause = () => {
    audioRef.current?.pause();
  };

  const handleResume = async () => {
    try {
      await audioRef.current?.play();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStop = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }

    setIsPlaying(false);
    setIsPaused(false);
  };

  const handleRateChange = (newRate) => {
    setRate(newRate);

    if (audioRef.current) {
      audioRef.current.playbackRate = newRate;
    }

    setOpenMenu(null);
  };

  const handleToneChange = (newTone) => {
    setTone(newTone);
    setError("");

    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute("src");
    }

    if (audioUrlRef.current) {
      URL.revokeObjectURL(audioUrlRef.current);
      audioUrlRef.current = "";
    }

    setIsPlaying(false);
    setIsPaused(false);
    setOpenMenu(null);
  };

  const menuVariants = {
    hidden: { opacity: 0, y: 8, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.18, staggerChildren: 0.035 },
    },
    exit: {
      opacity: 0,
      y: 6,
      scale: 0.97,
      transition: { duration: 0.13 },
    },
  };

  const optionVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 },
  };

  const buttonClass =
    "flex items-center justify-center gap-2 rounded-xl bg-[#008C78] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#007565] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

  const menuButtonClass = (menu) =>
    `group flex w-full min-w-0 items-center gap-2 rounded-xl border bg-white px-2.5 py-2.5 text-sm transition-all duration-200 sm:min-w-[155px] sm:px-3 ${
      openMenu === menu
        ? "border-[#008C78] shadow-[0_0_0_3px_rgba(0,140,120,0.09)]"
        : "border-[#DCEDE7] hover:border-[#008C78]/50"
    }`;

  return (
    <div
      className="flex w-full flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5"
      dir="rtl"
    >
      <audio
        ref={audioRef}
        onPlay={() => {
          setIsPlaying(true);
          setIsPaused(false);
        }}
        onPause={() => setIsPaused(true)}
        onEnded={() => {
          setIsPlaying(false);
          setIsPaused(false);
        }}
      />

      <div className="flex w-full gap-2 sm:w-auto">
        {!isPlaying ? (
          <button
            onClick={handlePlay}
            disabled={isLoading}
            className={`${buttonClass} min-h-11 flex-1 sm:flex-none`}
          >
            {isLoading ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                <span>در حال تولید صدا...</span>
              </>
            ) : (
              <>
                <Play size={16} fill="currentColor" />
                خواندن متن
              </>
            )}
          </button>
        ) : (
          <>
            {isPaused ? (
              <button
                onClick={handleResume}
                className={`${buttonClass} min-h-11 flex-1 sm:flex-none`}
              >
                <Play size={16} fill="currentColor" />
                ادامه
              </button>
            ) : (
              <button
                onClick={handlePause}
                className={`${buttonClass} min-h-11 flex-1 sm:flex-none`}
              >
                <Pause size={16} fill="currentColor" />
                مکث
              </button>
            )}

            <button
              onClick={handleStop}
              className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-100 active:scale-[0.98] sm:flex-none"
            >
              <Square size={14} fill="currentColor" />
              توقف
            </button>
          </>
        )}
      </div>

      <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto">
        <div className="relative min-w-0">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === "tone" ? null : "tone")}
            className={menuButtonClass("tone")}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F5F1] text-[#008C78]">
              <Volume2 size={17} />
            </span>

            <span className="flex min-w-0 flex-1 flex-col items-start">
              <span className="text-[9px] text-gray-400 sm:text-[10px]">
                لحن صدا
              </span>
              <span className="w-full truncate text-[11px] font-semibold text-[#333] sm:text-sm">
                {selectedTone?.label}
              </span>
            </span>

            <motion.span
              animate={{ rotate: openMenu === "tone" ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="shrink-0"
            >
              <ChevronDown size={15} className="text-gray-400" />
            </motion.span>
          </button>

          <AnimatePresence>
            {openMenu === "tone" && (
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute right-0 top-full z-50 mt-2 w-[min(230px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#E4EEE9] bg-white p-2 shadow-[0_12px_35px_rgba(0,50,40,0.13)]"
              >
                <div className="px-3 pb-2 pt-1 text-[11px] font-semibold text-gray-400">
                  انتخاب لحن گوینده
                </div>

                {tones.map((item) => {
                  const Icon = item.icon;
                  const active = tone === item.value;

                  return (
                    <motion.button
                      key={item.value}
                      variants={optionVariants}
                      type="button"
                      onClick={() => handleToneChange(item.value)}
                      className={`flex w-full items-center gap-3 rounded-xl p-2.5 text-right transition-all ${
                        active ? "bg-[#EAF6F2]" : "hover:bg-gray-50"
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          active
                            ? "bg-[#008C78] text-white shadow-sm"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        <Icon size={17} />
                      </span>

                      <span className="flex flex-1 flex-col items-start">
                        <span
                          className={`text-xs font-bold ${
                            active ? "text-[#008C78]" : "text-gray-700"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-1 text-[10px] text-gray-400">
                          {item.description}
                        </span>
                      </span>

                      {active && <Check size={16} className="text-[#008C78]" />}
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative min-w-0">
          <button
            type="button"
            onClick={() => setOpenMenu(openMenu === "rate" ? null : "rate")}
            className={menuButtonClass("rate")}
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E8F5F1] text-[#008C78]">
              <Gauge size={17} />
            </span>

            <span className="flex min-w-0 flex-1 flex-col items-start">
              <span className="text-[9px] text-gray-400 sm:text-[10px]">
                سرعت پخش
              </span>
              <span className="text-[11px] font-semibold text-[#333] sm:text-sm">
                {selectedRate?.label}
              </span>
            </span>

            <motion.span
              animate={{ rotate: openMenu === "rate" ? 180 : 0 }}
              transition={{ duration: 0.2 }}
              className="shrink-0"
            >
              <ChevronDown size={15} className="text-gray-400" />
            </motion.span>
          </button>

          <AnimatePresence>
            {openMenu === "rate" && (
              <motion.div
                variants={menuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute left-0 top-full z-50 mt-2 w-[190px] overflow-hidden rounded-2xl border border-[#E4EEE9] bg-white p-2 shadow-[0_12px_35px_rgba(0,50,40,0.13)] sm:right-0 sm:left-auto"
              >
                <div className="px-3 pb-2 pt-1 text-[11px] font-semibold text-gray-400">
                  تنظیم سرعت خواندن
                </div>

                {rates.map((item) => {
                  const active = rate === item.value;

                  return (
                    <motion.button
                      key={item.value}
                      variants={optionVariants}
                      type="button"
                      onClick={() => handleRateChange(item.value)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 transition-all ${
                        active ? "bg-[#EAF6F2]" : "hover:bg-gray-50"
                      }`}
                    >
                      <span className="flex flex-col items-start">
                        <span
                          className={`text-sm font-bold ${
                            active ? "text-[#008C78]" : "text-gray-700"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="mt-0.5 text-[10px] text-gray-400">
                          {item.description}
                        </span>
                      </span>

                      {active && <Check size={16} className="text-[#008C78]" />}
                    </motion.button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {error && (
        <p className="w-full rounded-xl bg-red-50 px-3 py-2 text-[11px] leading-6 text-red-600 sm:text-xs">
          {error}
        </p>
      )}
    </div>
  );
};

export default TextToSpeech;

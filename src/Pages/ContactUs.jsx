import Navbar from "../Components/Layout/Navbar";
import Footer from "../Components/Layout/Footer";
import FluxLines from "../Components/FluxLines";
import contact from "../assets/Images/Contact/Rectangle 123.png";

import {
  Phone,
  Mail,
  UserRound,
  MessageCircle,
  PhoneCall,
  Copy,
  Check,
  Sparkles,
  ArrowUpLeft,
  ChevronDown,
} from "lucide-react";

import { motion, AnimatePresence, useReducedMotion } from "motion/react";

import { useState } from "react";
import { toast } from "sonner";

const ContactBanner = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="contact-banner relative isolate h-[210px] w-full overflow-hidden bg-[#071c19] sm:h-[230px] lg:h-[clamp(180px,22vw,256px)]">
      <img
        src={contact}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <div className="absolute inset-0 bg-gradient-to-l from-[#061c19]/95 via-[#061c19]/65 to-black/45" />

      <FluxLines
        colors={["#008C78", "#00D6A5", "#7CFFE1", "#008F7A"]}
        speed={0.35}
        scale={1.6}
        turbulence={0.55}
        fluidity={0.12}
        rimWidth={0.18}
        sharpness={2.5}
        shimmer={1.2}
        glow={2}
        lineWidth={1.2}
        flowDirection="down"
        opacity={0.75}
        mouseInteraction
        mouseStrength={0.8}
        mouseRadius={0.35}
        mouseDampening={0.2}
        clickSwirl
        intro
        transparent
        className="pointer-events-none absolute inset-0"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-y-0 right-5 z-10 flex max-w-[88%] flex-col justify-center text-right sm:right-8 lg:right-[clamp(20px,5vw,80px)]"
        dir="rtl"
      >
        <span className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-medium text-white/85 backdrop-blur-md sm:text-xs">
          <Sparkles size={14} className="text-[#5de8c6]" />
          همراه شما هستیم
        </span>

        <h1 className="text-[30px] font-extrabold tracking-tight text-white sm:text-4xl lg:text-[clamp(24px,2.5vw,36px)]">
          تماس با ما
        </h1>

        <p className="mt-2 max-w-[300px] text-xs leading-7 text-white/80 sm:text-sm lg:max-w-[420px] lg:text-[clamp(11px,1vw,13px)]">
          هر سؤالی داری، ما آماده‌ایم تا راهنماییت کنیم.
        </p>
      </motion.div>

      <div className="absolute bottom-0 h-16 w-full bg-gradient-to-t from-[#061c19]/40 to-transparent" />
    </section>
  );
};

const ContactUs = () => {
  const [copied, setCopied] = useState("");
  const [showDescription, setShowDescription] = useState(false);
  const reduceMotion = useReducedMotion();

  const copyToClipboard = async (value, type) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);

      toast.success(type === "email" ? "ایمیل کپی شد" : "شماره تماس کپی شد");

      setTimeout(() => setCopied(""), 1800);
    } catch {
      toast.error("کپی کردن انجام نشد");
    }
  };

  const description =
    "ما اینجاییم تا به شما کمک کنیم بهترین تصمیم را بگیرید. اگر به دنبال خدمات حرفه‌ای، قیمت‌گذاری شفاف و پشتیبانی سریع هستید، کافیست فرم را تکمیل کنید تا کارشناسان ما در سریع‌ترین زمان ممکن با شما تماس بگیرند. فرقی نمی‌کند که سوال دارید، نیاز به راهنمایی دارید یا می‌خواهید قیمت دقیق خدمات ما را بدانید — تیم ما آماده است تا با ارائه مشاوره رایگان، مسیر را برایتان روشن‌تر کند. با تکمیل فرم زیر، بدون هیچ‌گونه تعهدی می‌توانید اطلاعات لازم را دریافت کرده و با خیال راحت انتخاب کنید.";

  const enterAnimation = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 25 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.15 },
        transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <div className="contact-page min-h-screen w-full max-w-full overflow-x-clip bg-[#f7f9f9] dark:bg-[#111827]">
      <Navbar />

      <ContactBanner />

      <main className="contact-main relative mx-auto flex w-full max-w-[1440px] flex-col items-center gap-8 px-4 py-8 sm:gap-10 sm:px-6 sm:py-10 lg:flex-row lg:items-start lg:justify-between lg:gap-[clamp(32px,5vw,72px)] lg:px-[clamp(16px,4vw,60px)] lg:py-[clamp(32px,5vw,55px)]">
        <div className="contact-background-glow pointer-events-none absolute inset-0" />

        {/* Information */}
        <section
          className="contact-info relative z-10 w-full min-w-0 text-right lg:w-[clamp(0px,44%,600px)] lg:shrink-0"
          dir="rtl"
        >
          <motion.div {...enterAnimation}>
            <span className="mb-3 inline-flex items-center gap-2 text-[11px] font-bold text-[#008F7A] sm:text-xs lg:hidden">
              <span className="h-1.5 w-1.5 rounded-full bg-[#008F7A]" />
              ارتباط مستقیم با آکادمی بحر
            </span>

            <h1 className="contact-title text-[25px] leading-[1.8] font-extrabold tracking-tight text-gray-900 sm:text-[30px] lg:text-[clamp(24px,2.7vw,37px)] lg:leading-[1.7] dark:text-white">
              به کمک نیاز دارید؟
              <br className="hidden min-[380px]:block lg:hidden" />
              ما اینجاییم تا با شما{" "}
              <span className="relative inline-block text-[#008F7A]">
                همراه باشیم
                <span className="contact-title-underline" />
              </span>
            </h1>

            <p className="contact-description mt-3 hidden text-[clamp(14px,1.45vw,20px)] leading-[2.05] font-normal text-gray-700 lg:block dark:text-gray-300">
              {description}
            </p>

            <div className="mt-3 lg:hidden">
              <p
                className={`text-[13px] leading-[2.1] text-gray-600 dark:text-gray-300 ${
                  showDescription ? "" : "line-clamp-3"
                }`}
              >
                {description}
              </p>

              <button
                type="button"
                onClick={() => setShowDescription((prev) => !prev)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#008F7A]"
              >
                {showDescription ? "بستن متن" : "بیشتر بخوانید"}
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-300 ${
                    showDescription ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </motion.div>

          {/* Contact methods */}
          <motion.div
            {...enterAnimation}
            className="mt-7 grid grid-cols-1 gap-3 min-[390px]:grid-cols-2 lg:mt-7 lg:flex lg:flex-col lg:gap-5"
          >
            <button
              type="button"
              onClick={() => copyToClipboard("011-123-45-678", "phone")}
              className="contact-detail group flex min-w-0 items-center gap-3 rounded-2xl border border-gray-200/80 bg-white p-3.5 text-right shadow-[0_5px_20px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#008F7A]/30 hover:shadow-lg min-[390px]:p-3 lg:w-fit lg:max-w-full lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:translate-y-0 lg:hover:shadow-none dark:border-gray-700 dark:bg-[#1f2937] lg:dark:bg-transparent"
            >
              <span className="contact-detail-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008F7A]/10 text-[#008F7A] transition-colors duration-300 group-hover:bg-[#008F7A] group-hover:text-white lg:h-[50px] lg:w-[50px] lg:rounded-full lg:bg-[#008F7A] lg:text-white">
                <PhoneCall size={20} />
              </span>

              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[10px] font-medium text-gray-400 lg:hidden">
                  شماره تماس
                </span>
                <span
                  dir="ltr"
                  className="break-all text-[13px] font-bold text-gray-900 transition-colors group-hover:text-[#008F7A] sm:text-sm lg:text-[clamp(15px,1.6vw,22px)] dark:text-white"
                >
                  011-123-45-678
                </span>
              </span>

              <span className="shrink-0 text-gray-400 transition-colors group-hover:text-[#008F7A]">
                {copied === "phone" ? (
                  <Check size={17} className="text-[#008F7A]" />
                ) : (
                  <Copy size={16} />
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                copyToClipboard("taha.m20.88.09@gmail.com", "email")
              }
              className="contact-detail group flex min-w-0 items-center gap-3 rounded-2xl border border-gray-200/80 bg-white p-3.5 text-right shadow-[0_5px_20px_rgba(0,0,0,0.025)] transition-all duration-300 hover:-translate-y-1 hover:border-[#008F7A]/30 hover:shadow-lg min-[390px]:p-3 lg:w-fit lg:max-w-full lg:gap-4 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:hover:translate-y-0 lg:hover:shadow-none dark:border-gray-700 dark:bg-[#1f2937] lg:dark:bg-transparent"
            >
              <span className="contact-detail-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#008F7A]/10 text-[#008F7A] transition-colors duration-300 group-hover:bg-[#008F7A] group-hover:text-white lg:h-[50px] lg:w-[50px] lg:rounded-full lg:bg-[#008F7A] lg:text-white">
                <Mail size={20} />
              </span>

              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[10px] font-medium text-gray-400 lg:hidden">
                  ایمیل
                </span>
                <span
                  dir="ltr"
                  className="break-all text-[11px] font-bold text-gray-900 transition-colors group-hover:text-[#008F7A] min-[390px]:text-xs sm:text-sm lg:text-[clamp(13px,1.6vw,22px)] dark:text-white"
                >
                  taha.m20.88.09@gmail.com
                </span>
              </span>

              <span className="shrink-0 text-gray-400 transition-colors group-hover:text-[#008F7A]">
                {copied === "email" ? (
                  <Check size={17} className="text-[#008F7A]" />
                ) : (
                  <Copy size={16} />
                )}
              </span>
            </button>
          </motion.div>
        </section>

        {/* Form */}
        <motion.section
          {...enterAnimation}
          className="contact-form-card relative z-10 w-full min-w-0 shrink-0 overflow-hidden rounded-[26px] border border-gray-100 bg-white p-4 shadow-[0_12px_45px_rgba(0,0,0,0.055)] sm:rounded-3xl sm:p-6 lg:w-[clamp(0px,42%,500px)] lg:max-w-[500px] lg:border-0 lg:p-[clamp(16px,2vw,24px)] lg:shadow-sm dark:border-gray-700 dark:bg-[#1f2937]"
        >
          <div className="absolute right-0 top-0 h-1 w-full bg-gradient-to-l from-[#008F7A] via-[#00c6a0] to-transparent lg:hidden" />

          <div className="contact-card-top flex items-center justify-between gap-3">
            <div dir="rtl">
              <span className="text-[11px] font-bold text-[#008F7A] sm:text-xs">
                پیام خود را ثبت کنید
              </span>

              <h2 className="mt-1 text-[19px] font-extrabold tracking-tight text-gray-900 sm:text-xl dark:text-white">
                با ما در ارتباط باشید
              </h2>

              <p className="mt-1 text-[11px] text-gray-400">
                فرم زیر را تکمیل کنید تا با شما تماس بگیریم.
              </p>
            </div>

            <div className="contact-card-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#008F7A]/10 text-[#008F7A] sm:h-12 sm:w-12">
              <MessageCircle size={22} />
            </div>
          </div>

          <form
            className="mt-6 flex flex-col gap-3.5 sm:mt-7 sm:gap-[clamp(18px,2.5vw,32px)]"
            onSubmit={(e) => {
              e.preventDefault();
              toast.info("اتصال فرم به سرویس ارسال پیام هنوز تنظیم نشده است.");
            }}
          >
            <label className="contact-field flex h-[54px] items-center gap-3 rounded-2xl border border-transparent bg-[#f3f5f5] px-4 transition-all duration-300 focus-within:border-[#008F7A]/40 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,143,122,0.07)] sm:rounded-full sm:px-5 lg:h-[54px] dark:bg-[#111827] dark:focus-within:bg-[#111827]">
              <UserRound
                size={19}
                className="contact-field-icon shrink-0 text-gray-400"
              />
              <input
                type="text"
                placeholder="نام و نام خانوادگی"
                aria-label="نام و نام خانوادگی"
                className="w-full min-w-0 bg-transparent text-right text-[13px] text-gray-900 outline-none placeholder:text-gray-400 sm:text-sm dark:text-white"
              />
            </label>

            <label className="contact-field flex h-[54px] items-center gap-3 rounded-2xl border border-transparent bg-[#f3f5f5] px-4 transition-all duration-300 focus-within:border-[#008F7A]/40 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,143,122,0.07)] sm:rounded-full sm:px-5 lg:h-[54px] dark:bg-[#111827] dark:focus-within:bg-[#111827]">
              <Mail
                size={19}
                className="contact-field-icon shrink-0 text-gray-400"
              />
              <input
                type="email"
                placeholder="ایمیل خود را وارد کنید"
                aria-label="ایمیل"
                className="w-full min-w-0 bg-transparent text-right text-[13px] text-gray-900 outline-none placeholder:text-gray-400 sm:text-sm dark:text-white"
              />
            </label>

            <label className="contact-field flex h-[54px] items-center gap-3 rounded-2xl border border-transparent bg-[#f3f5f5] px-4 transition-all duration-300 focus-within:border-[#008F7A]/40 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,143,122,0.07)] sm:rounded-full sm:px-5 lg:h-[54px] dark:bg-[#111827] dark:focus-within:bg-[#111827]">
              <Phone
                size={19}
                className="contact-field-icon shrink-0 text-gray-400"
              />
              <input
                type="tel"
                placeholder="شماره تماس"
                aria-label="شماره تماس"
                className="w-full min-w-0 bg-transparent text-right text-[13px] text-gray-900 outline-none placeholder:text-gray-400 sm:text-sm dark:text-white"
              />
            </label>

            <label className="contact-field flex h-[115px] items-start gap-3 rounded-2xl border border-transparent bg-[#f3f5f5] px-4 py-4 transition-all duration-300 focus-within:border-[#008F7A]/40 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(0,143,122,0.07)] sm:rounded-3xl sm:px-5 dark:bg-[#111827] dark:focus-within:bg-[#111827]">
              <MessageCircle
                size={19}
                className="contact-field-icon mt-1 shrink-0 text-gray-400"
              />
              <textarea
                placeholder="متن پیام خود را بنویسید..."
                aria-label="متن پیام"
                className="h-full w-full min-w-0 resize-none bg-transparent text-right text-[13px] leading-7 text-gray-900 outline-none placeholder:text-gray-400 sm:text-sm dark:text-white"
              />
            </label>

            <motion.button
              type="submit"
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              className="contact-submit group relative mt-1 flex h-[54px] w-full shrink-0 items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#008F7A] text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,143,122,0.2)] transition-all duration-300 hover:bg-[#007866] sm:rounded-full lg:h-[50px]"
            >
              <span className="relative z-10">ارسال پیام</span>

              <ArrowUpLeft
                size={18}
                className="relative z-10 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
              />

              <span className="contact-submit-shine" />
            </motion.button>
          </form>
        </motion.section>
      </main>

      <Footer />
    </div>
  );
};

export default ContactUs;

import { useState } from "react";
import Vector3 from "../../assets/Images/Vector3.png";
import Vector4 from "../../assets/Images/Vector4.png";
import Vector5 from "../../assets/Images/Vector5.png";
import Vector6 from "../../assets/Images/Vector6.png";
import Vector7 from "../../assets/Images/Vector7.png";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpLeft,
  Sparkles,
  Send,
  ChevronDown,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const Footer = () => {
  const [openColumn, setOpenColumn] = useState(null);

  const specialties = [
    "HTML & CSS",
    "React",
    "Next.js",
    "Node.js",
    "REST API",
    "Git & GitHub",
  ];

  const aboutLinks = [
    { title: "اخبار", to: "/news" },
    { title: "فرصت‌های شغلی" },
    { title: "تماس با ما", to: "/contactus" },
    { title: "مرکز اعتماد" },
    { title: "قوانین استفاده" },
    { title: "سیاست امنیت" },
    { title: "حریم خصوصی" },
  ];

  const fields = [
    "فرانت‌اند",
    "بک‌اند",
    "فول‌استک",
    "هوش مصنوعی",
    "سئو و بهینه‌سازی",
    "طراحی UI/UX",
    "موبایل",
  ];

  const support = ["رویدادها", "پنل کاربری", "پشتیبانی فنی", "مقالات آموزشی"];

  const columns = [
    { title: "تخصص‌ها", items: specialties },
    { title: "درباره ما", items: aboutLinks },
    { title: "حوزه‌های کاربردی", items: fields },
    { title: "آموزش و پشتیبانی", items: support },
  ];

  const socialIcons = [Vector3, Vector4, Vector5, Vector6, Vector7];

  const renderLinks = (items) =>
    items.map((item) => {
      const title = typeof item === "string" ? item : item.title;
      const to = typeof item === "string" ? null : item.to;

      const content = (
        <>
          <span className="footer-link-dot" />
          <span>{title}</span>
          <ArrowLeft size={14} className="footer-link-arrow" />
        </>
      );

      return to ? (
        <Link key={title} to={to} className="footer-link">
          {content}
        </Link>
      ) : (
        <div key={title} className="footer-link">
          {content}
        </div>
      );
    });

  return (
    <footer className="premium-footer mt-15 w-full overflow-hidden" dir="rtl">
      <div className="footer-orb footer-orb-one" />
      <div className="footer-orb footer-orb-two" />
      <div className="footer-grid-pattern" />

      <div className="relative z-10 mx-auto w-full max-w-[1428px] px-3 pt-6 sm:px-6 sm:pt-12 lg:px-8">
        {/* Newsletter */}
        <div className="footer-newsletter relative mb-6 flex min-h-0 flex-col items-center justify-between gap-4 overflow-hidden rounded-tl-[22px] rounded-br-[22px] px-4 py-5 sm:mb-10 sm:min-h-[228px] sm:flex-row sm:gap-8 sm:rounded-tl-[35px] sm:rounded-br-[35px] sm:px-10 sm:py-10 lg:px-12">
          <div className="footer-newsletter-glow" />

          <div className="relative z-10 w-full text-center sm:text-right sm:lg:w-1/2">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10px] font-semibold text-[#baffef] sm:mb-3 sm:px-4 sm:py-2 sm:text-xs">
              <Sparkles size={13} />
              همیشه یک قدم جلوتر باشید
            </div>

            <h2 className="text-[16px] leading-7 font-bold text-white sm:text-[clamp(23px,2.5vw,34px)] sm:leading-[1.8]">
              از جدیدترین اخبار و دوره‌های برنامه‌نویسی باخبر شوید
            </h2>

            <p className="mt-1.5 text-[10px] leading-5 text-white/65 sm:mt-3 sm:text-[13px] sm:leading-7">
              عضویت در خبرنامه‌ی وب‌سایت برای اطلاع از مقالات، دوره‌ها و
              تخفیف‌ها.
            </p>
          </div>

          <form
            dir="ltr"
            onSubmit={(e) => e.preventDefault()}
            className="footer-newsletter-form relative z-10 flex h-10 w-full max-w-[380px] items-center overflow-hidden rounded-full border border-white/20 bg-white p-1 sm:mt-5 sm:h-[54px] sm:p-1.5"
          >
            <button
              type="submit"
              className="footer-newsletter-button flex h-full w-[82px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#008C78] text-[11px] font-bold text-white sm:w-[112px] sm:gap-2 sm:text-sm"
            >
              ثبت نام
              <Send size={12} />
            </button>

            <input
              type="tel"
              placeholder="شماره تماس خود را وارد کنید"
              aria-label="شماره تماس"
              dir="rtl"
              className="min-w-0 flex-1 bg-transparent px-2 text-right text-[10px] text-gray-700 outline-none placeholder:text-gray-400 sm:px-3 sm:text-sm"
            />
          </form>

          <div className="footer-newsletter-decoration" />
        </div>

        {/* Desktop Columns */}
        <div className="hidden grid-cols-4 gap-5 py-2 sm:grid">
          {columns.map((column, index) => (
            <div className="footer-column min-w-0" key={column.title}>
              <div className="mb-6 flex items-center justify-between border-b border-white/15 pb-4">
                <h3 className="text-[17px] font-bold text-white">
                  {column.title}
                </h3>
                <span className="footer-column-number">0{index + 1}</span>
              </div>

              <div className="flex flex-col gap-[17px]">
                {renderLinks(column.items)}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="flex flex-col sm:hidden">
          {columns.map((column, index) => {
            const isOpen = openColumn === index;

            return (
              <div key={column.title} className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setOpenColumn(isOpen ? null : index)}
                  className="flex w-full items-center justify-between py-3 text-right"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] font-medium text-[#66cbbb]">
                      0{index + 1}
                    </span>
                    <span className="text-[12px] font-bold text-white">
                      {column.title}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="text-white/60"
                  >
                    <ChevronDown size={16} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        duration: 0.28,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="flex flex-col gap-3 pb-3 pr-5">
                        {renderLinks(column.items)}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom */}
        <div
          dir="ltr"
          className="footer-bottom mt-6 flex flex-col-reverse items-center justify-between gap-3 border-t border-white/15 py-5 sm:mt-10 sm:flex-row sm:gap-5 sm:py-7"
        >
          <div className="footer-socials flex h-10 items-center gap-2 sm:h-14 sm:gap-3">
            {socialIcons.map((icon, index) => (
              <div className="footer-social-item" key={index}>
                <img
                  src={icon}
                  alt={`شبکه اجتماعی ${index + 1}`}
                  className="h-4 w-4 object-contain sm:h-5 sm:w-5"
                />
              </div>
            ))}
          </div>

          <p className="text-center text-[10px] leading-6 text-white/65 sm:text-[13px]">
            © ۲۰۲۵ تمام حقوق برای آکادمی بحر محفوظ است.
          </p>

          <Link to="/" className="footer-brand" dir="rtl">
            <span className="footer-brand-icon">
              <Sparkles size={15} />
            </span>
            <span>آکادمی بحر</span>
            <ArrowUpLeft size={15} className="footer-brand-arrow" />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

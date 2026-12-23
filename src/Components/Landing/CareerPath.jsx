import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import Group90 from "../../assets/Images/Group 90.png";

const CareerPath = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      title: "یادگیری مهارت‌های کاربردی",
      description:
        "با تمرکز بر پروژه‌های واقعی و نیاز بازار، مهارت‌هایی یاد می‌گیرید که واقعاً به کارتون میان.",
    },
    {
      title: "مسیر یادگیری هدفمند",
      description:
        "از مبتدی تا متخصص، آموزش‌ها با برنامه‌ریزی دقیق طراحی شدن تا وقتتون هدر نره و قدم‌به‌قدم پیش برید.",
    },
    {
      title: "پشتیبانی و منتورینگ",
      description:
        "در طول دوره‌ها تنها نیستید؛ اساتید و منتورها همراه شما هستن تا سوالاتتون رو جواب بدن و راهنمایی‌تون کنن.",
    },
    {
      title: "آموزش تکنولوژی‌های به‌روز",
      description:
        "از HTML و CSS تا React، Node.js، پایتون، و هوش مصنوعی — همیشه به‌روز یاد می‌گیرید.",
    },
  ];

  const titleWords = [
    "از",
    "اولین",
    "خط",
    "کد",
    "تا",
    "ورود",
    "به",
    "بازار",
    "کار،",
    "با",
    "تو",
    "هستیم",
  ];

  return (
    <section
      ref={sectionRef}
      dir="rtl"
      className={`career-section mt-8 w-full overflow-hidden px-4 py-9 sm:px-6 sm:py-14 lg:mt-15 lg:px-6 lg:py-20 ${
        isVisible ? "career-visible" : ""
      }`}
    >
      <div className="mx-auto flex max-w-312.5 flex-col items-center gap-7 lg:flex-row lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 35 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="career-image-wrap flex w-full items-center justify-center lg:w-1/2"
        >
          <img
            src={Group90}
            alt="مسیر یادگیری برنامه نویسی"
            className="career-image w-full max-w-[280px] object-contain sm:max-w-[380px] lg:max-w-130"
          />
        </motion.div>

        <div className="career-content w-full min-w-0 lg:w-1/2">
          <div className="career-heading mb-7 sm:mb-8">
            <h1 className="text-center text-[23px] font-bold leading-[1.9] text-[#353535] sm:text-right sm:text-heading">
              {titleWords.map((word, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
                  animate={
                    isVisible
                      ? { opacity: 1, y: 0, filter: "blur(0px)" }
                      : { opacity: 0, y: 22, filter: "blur(8px)" }
                  }
                  transition={{
                    duration: 0.55,
                    delay: 0.25 + index * 0.045,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    ["ورود", "به", "بازار", "کار,"].includes(word)
                      ? "inline-block text-[#008C78]"
                      : "inline-block"
                  }
                  style={{ marginLeft: "0.25em" }}
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{
                duration: 0.7,
                delay: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="career-subtitle mx-auto mt-3 max-w-162.5 text-center text-[13px] font-normal leading-7 text-[#777] sm:mx-0 sm:mt-4 sm:text-right sm:text-subtitle sm:leading-[clamp(24px,2.5vw,32px)]"
            >
              ما مسیر یادگیری برنامه‌نویسی را ساده، کاربردی و اثربخش می‌کنیم تا
              سریع‌تر وارد بازار کار شوید.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1 lg:gap-0">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 25 }}
                animate={
                  isVisible ? { opacity: 1, x: 0 } : { opacity: 0, x: 25 }
                }
                transition={{
                  duration: 0.65,
                  delay: 1.05 + index * 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -3,
                  transition: { duration: 0.2 },
                }}
                className={`career-feature relative min-w-0 rounded-2xl border border-gray-100 bg-white/70 p-4 pr-11 shadow-[0_3px_18px_rgba(0,0,0,0.035)] dark:border-gray-700 dark:bg-[#1f2937]/60 sm:p-5 sm:pr-12 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:pr-10 lg:shadow-none ${
                  index !== features.length - 1 ? "lg:mb-7" : ""
                }`}
              >
                <motion.div
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={
                    isVisible
                      ? { scale: [0.7, 1.12, 1], opacity: 1 }
                      : { scale: 0.7, opacity: 0 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: 1.2 + index * 0.16,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="career-check absolute right-3 top-4 sm:right-4 lg:right-0 lg:top-1"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="career-check-svg h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                  >
                    <motion.path
                      d="M5 12.5L10 17L19 7"
                      stroke="#008C78"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={
                        isVisible ? { pathLength: 1 } : { pathLength: 0 }
                      }
                      transition={{
                        duration: 0.55,
                        delay: 1.25 + index * 0.16,
                        ease: "easeInOut",
                      }}
                    />
                  </svg>
                </motion.div>

                <h3 className="mb-1.5 text-[14px] font-bold leading-7 text-[#353535] dark:text-white sm:text-base lg:text-subtitle">
                  {feature.title}
                </h3>

                <p className="text-[12px] font-normal leading-6 text-[#888] sm:text-sm sm:leading-7">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareerPath;

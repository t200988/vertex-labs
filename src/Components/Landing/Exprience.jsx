import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import AppButton from "../Common/AppButton";
import Group91 from "../../assets/Images/Group 91.png";
import { ArrowUpLeftIcon } from "lucide-react";

const Exprience = () => {
  const sectionRef = useRef(null);
  const magnetRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.2,
      },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const titleWords = [
    "تجربه‌ات",
    "رو",
    "آموزش",
    "بده،",
    "تأثیر",
    "بذار",
    "و",
    "با",
    "ما،",
    "مسیر",
    "حرفه‌ای",
    "تازه‌ای",
    "رو",
    "شروع",
    "کن",
  ];

  const handleMouseMove = (event) => {
    if (!magnetRef.current || window.matchMedia("(pointer: coarse)").matches)
      return;

    const rect = magnetRef.current.getBoundingClientRect();

    const x = event.clientX - (rect.left + rect.width / 2);
    const y = event.clientY - (rect.top + rect.height / 2);

    magnetRef.current.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  };

  const handleMouseLeave = () => {
    if (magnetRef.current) {
      magnetRef.current.style.transform = "translate(0px, 0px)";
    }
  };

  return (
    <section
      ref={sectionRef}
      className="experience-section mt-40 w-full max-w-full overflow-x-clip max-[767px]:mt-20"
    >
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-8 px-4 py-8 md:flex-row md:gap-6 md:px-6 md:py-1 max-[767px]:gap-5 max-[767px]:px-5 max-[767px]:py-5">
        <div className="w-full min-w-0 text-right md:w-1/2">
          <h1 className="text-heading font-bold leading-[1.6] max-[767px]:text-[clamp(23px,6vw,29px)] max-[767px]:leading-[1.8]">
            {titleWords.map((word, index) => (
              <motion.span
                key={index}
                initial={{
                  opacity: 0,
                  y: 18,
                  filter: "blur(8px)",
                }}
                animate={
                  isVisible
                    ? {
                        opacity: 1,
                        y: 0,
                        filter: "blur(0px)",
                      }
                    : {}
                }
                transition={{
                  duration: 0.55,
                  delay: index * 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`inline-block ml-1 ${
                  index >= 9 && index <= 11 ? "text-[#008C78]" : ""
                }`}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
              filter: "blur(5px)",
            }}
            animate={
              isVisible
                ? {
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }
                : {}
            }
            transition={{
              duration: 0.8,
              delay: 0.95,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-w-140 text-subtitle font-normal leading-[clamp(24px,2.5vw,32px)] text-gray-500 max-[767px]:mt-3 max-[767px]:max-w-full max-[767px]:text-[13px] max-[767px]:leading-7"
          >
            اگه برنامه‌نویسی بلدی و دوست داری دانشت رو به دیگران منتقل کنی،
            اینجا جاییه که می‌تونی هم آموزش بدی، هم تاثیرگذار باشی و هم درآمد
            داشته باشی. به جمع مدرسین ما بپیوند و بخشی از آینده‌ی برنامه‌نویسان
            تازه‌کار باش.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 18,
            }}
            animate={
              isVisible
                ? {
                    opacity: 1,
                    y: 0,
                  }
                : {}
            }
            transition={{
              duration: 0.7,
              delay: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-5 max-[767px]:mt-4"
          >
            <div
              ref={magnetRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="inline-block max-[767px]:w-full max-[767px]:max-w-full transition-transform duration-300 ease-out"
            >
              <AppButton className="h-11 w-full justify-center bg-[#005B77] text-subtitle text-white md:w-auto max-[767px]:h-11 max-[767px]:px-5 max-[767px]:text-sm">
                به جمع اساتید بپیوندید
                <ArrowUpLeftIcon
                  size={50}
                  strokeWidth={4}
                  className="h-5! w-5! font-bold"
                />
              </AppButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{
            opacity: 0,
            x: -55,
            rotate: -3,
            filter: "blur(7px)",
          }}
          animate={
            isVisible
              ? {
                  opacity: 1,
                  x: 0,
                  rotate: 0,
                  filter: "blur(0px)",
                }
              : {}
          }
          transition={{
            duration: 1.1,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full max-w-125 min-w-0 md:w-1/2 max-[767px]:max-w-95"
        >
          <img
            src={Group91}
            alt="دعوت به همکاری با مدرسین"
            className="h-auto w-full object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Exprience;

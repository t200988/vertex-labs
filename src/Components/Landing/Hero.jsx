import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";

import AppButton from "../Common/AppButton";
import hero from "../../assets/Images/hero.png";
import { ArrowUpLeftIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BlurText = ({ text, delay = 0, stagger = 0.08, className = "" }) => {
  const words = text.split(/\s+/);
  const reduceMotion = useReducedMotion();

  return (
    <motion.span
      className={className}
      style={{ display: "inline" }}
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : stagger,
            delayChildren: reduceMotion ? 0 : delay / 1000,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          style={{
            display: "inline-block",
            marginLeft: "0.22em",
          }}
          variants={{
            hidden: reduceMotion
              ? { opacity: 1, filter: "blur(0px)", y: 0 }
              : {
                  opacity: 0,
                  filter: "blur(10px)",
                  y: 15,
                },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: {
                duration: reduceMotion ? 0 : 0.65,
                ease: [0.22, 1, 0.36, 1],
              },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
};

const Magnet = ({ children }) => {
  const magnetRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const element = magnetRef.current;

    if (!element || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const handleMouseMove = (event) => {
      if (!magnetRef.current) return;

      const rect = magnetRef.current.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distanceX = event.clientX - centerX;
      const distanceY = event.clientY - centerY;

      if (
        Math.abs(distanceX) < rect.width / 2 + 70 &&
        Math.abs(distanceY) < rect.height / 2 + 70
      ) {
        setIsActive(true);

        setPosition({
          x: distanceX * 0.18,
          y: distanceY * 0.18,
        });
      } else {
        setIsActive(false);
        setPosition({ x: 0, y: 0 });
      }
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={magnetRef}
      className="inline-flex max-w-full max-sm:w-full"
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        transition: isActive
          ? "transform 0.2s ease-out"
          : "transform 0.5s ease-in-out",
        willChange: "transform",
      }}
    >
      {children}
    </div>
  );
};

const FadeContent = ({ children }) => {
  const contentRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = contentRef.current;

    if (!element) return;

    const animation = gsap.fromTo(
      element,
      {
        autoAlpha: 0,
        y: reduceMotion ? 0 : 35,
        scale: reduceMotion ? 1 : 0.96,
        filter: reduceMotion ? "blur(0px)" : "blur(12px)",
      },
      {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        duration: reduceMotion ? 0 : 1.3,
        delay: 0.2,
        ease: "power3.out",
      },
    );

    return () => animation.kill();
  }, [reduceMotion]);

  return <div ref={contentRef}>{children}</div>;
};

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="hero-section w-full max-w-full overflow-x-clip bg-[#EEFFFC]">
      <div
        className="
          mx-auto flex w-full max-w-7xl flex-col-reverse
          items-center gap-8 overflow-x-clip px-4 py-8
          md:flex-row md:gap-6 md:px-6 md:py-1
          max-md:!gap-5
          max-md:!py-7
          max-sm:!px-5
        "
      >
        <div
          className="
            hero-content w-full min-w-0 text-right md:w-1/2
            max-md:!flex
            max-md:!flex-col
            max-md:!items-center
            max-md:!text-center
          "
        >
          <h1
            className="
              hero-title w-full max-w-full break-words text-heading font-bold leading-[1.6]
              max-md:!text-[clamp(23px,5.5vw,34px)]
              max-md:!leading-[1.9]
              max-sm:!text-[25px]
            "
          >
            <BlurText
              text="یادگیری برنامه‌نویسی با اساتید مجرب،"
              delay={100}
              stagger={0.08}
            />{" "}
            <span className="text-[#008C78]">
              <BlurText text="مسیر موفقیت" delay={650} stagger={0.1} />
            </span>{" "}
            <BlurText text="شما را هموار می‌کند" delay={1050} stagger={0.08} />
          </h1>

          <div className="mt-5 w-full min-w-0 max-md:!mt-3">
            <BlurText
              text="در دوره‌های تخصصی ما، با اساتید حرفه‌ای و با تجربه یادگیری برنامه‌نویسی را آغاز کنید. از مفاهیم پایه تا مهارت‌های پیشرفته، شما را به سطحی می‌رسانیم که آماده ورود به دنیای حرفه‌ای فناوری باشید. با روش‌های مدرن و کارآمد، به سرعت رشد کنید!"
              delay={1500}
              stagger={0.025}
              className="
                hero-description mx-auto block w-full min-w-0 max-w-140
                text-subtitle font-normal leading-[clamp(24px,2.5vw,32px)]
                text-gray-500
                max-md:!max-w-[540px]
                max-md:!text-[14px]
                max-md:!leading-[2.1]
                max-sm:!text-[13px]
              "
            />
          </div>

          <div className="hero-button mt-7 w-full min-w-0 max-md:!mt-5 max-md:!w-full">
            <Magnet>
              <AppButton
                onClick={() => navigate("/course")}
                className="
                  flex h-11 max-w-full items-center justify-center gap-2
                  bg-[#005B77] text-subtitle text-white
                  md:w-auto
                  max-md:!h-12
                  max-md:!rounded-xl
                  max-md:!px-6
                  max-md:!text-sm
                  max-sm:!w-full
                "
              >
                به جمع حرفه ای ها بپیوندید
                <ArrowUpLeftIcon size={20} strokeWidth={2.5} />
              </AppButton>
            </Magnet>
          </div>
        </div>

        <div
          className="
            hero-image-wrapper w-full min-w-0 max-w-125 md:w-1/2
            max-md:!mx-auto
            max-md:!max-w-[440px]
            max-sm:!max-w-[340px]
          "
        >
          <FadeContent>
            <motion.img
              src={hero}
              alt="یادگیری برنامه‌نویسی"
              className="
                hero-image block h-auto w-full max-w-full object-contain
                max-md:!max-h-[340px]
                max-sm:!max-h-[270px]
              "
              initial={false}
              whileHover={
                typeof window !== "undefined" &&
                window.matchMedia("(pointer: fine)").matches
                  ? { y: -5 }
                  : {}
              }
              transition={{
                duration: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
            />
          </FadeContent>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import member from "../../assets/Images/Vector13.png";
import clock from "../../assets/Images/Vector14.png";
import table from "../../assets/Images/Vector15.png";
import AppButton from "../Common/AppButton";
import useReserveCourse from "../../hooks/Dashboard/useReserveCourse";
import useMyCourseReservations from "../../hooks/Dashboard/useMyCourseReservations";
import { toast } from "sonner";
import { Percent } from "lucide-react";

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 12,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const CourseInfo = ({
  title,
  discount,
  newPrice,
  oldPrice,
  startDate,
  startTime,
  finishTime,
  capacity,
  courseId,
}) => {
  const { mutate, isPending, status } = useReserveCourse();
  const { data: reservations = [] } = useMyCourseReservations();

  const alreadyReserved = reservations.some(
    (reservation) => String(reservation.courseId) === String(courseId),
  );

  console.log("Reserve status:", status);
  console.log("Reserve pending:", isPending);
  console.log("Reserve mutation pending:", isPending);

  const reserved = alreadyReserved;

  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 22,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 22,
  });

  const spotlightBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]) =>
      `radial-gradient(280px circle at ${x}px ${y}px, rgba(0,140,120,0.07), transparent 75%)`,
  );

  const buttonX = useMotionValue(0);
  const buttonY = useMotionValue(0);

  const springButtonX = useSpring(buttonX, {
    stiffness: 180,
    damping: 18,
  });

  const springButtonY = useSpring(buttonY, {
    stiffness: 180,
    damping: 18,
  });

  const handleCardMove = (event) => {
    const rect = cardRef.current.getBoundingClientRect();

    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleButtonMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    buttonX.set((event.clientX - rect.left - rect.width / 2) * 0.035);
    buttonY.set((event.clientY - rect.top - rect.height / 2) * 0.08);
  };

  const handleButtonLeave = () => {
    buttonX.set(0);
    buttonY.set(0);
  };

  const handleReserve = () => {
    if (!courseId || isPending || reserved) return;

    mutate(courseId, {
      onSuccess: () => {
        toast.success("رزرو دوره با موفقیت انجام شد.");
      },
      onError: (error) => {
        toast.error(error?.response?.data?.message || "رزرو دوره ناموفق بود.");
      },
    });
  };

  return (
    <motion.div
      ref={cardRef}
      dir="rtl"
      onMouseMove={handleCardMove}
      initial={{
        opacity: 0,
        y: 22,
        filter: "blur(5px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full rounded-2xl bg-white border border-gray-200 p-5 mt-10 overflow-hidden"
    >
      <style>{`
        .course-info-row {
          transition: transform .3s ease;
        }

        .course-info-row:hover {
          transform: translateX(-3px);
        }

        .course-info-icon {
          transition: transform .35s cubic-bezier(.2,.8,.2,1);
        }

        .course-info-row:hover .course-info-icon {
          transform: scale(1.08);
        }

        .course-discount {
          transition: box-shadow .3s ease, transform .3s ease;
        }

        .course-discount:hover {
          box-shadow: 0 5px 16px rgba(239,68,68,.15);
        }

        .course-reserve-button {
          position: relative;
          overflow: hidden;
          transition:
            box-shadow .3s ease,
            filter .3s ease;
          box-shadow: 0 3px 10px rgba(0,140,120,.12);
        }

        .course-reserve-button::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(
            110deg,
            transparent 35%,
            rgba(255,255,255,.2) 50%,
            transparent 65%
          );
          transform: translateX(-120%);
          transition: transform .65s ease;
          pointer-events: none;
        }

        .course-reserve-button:hover:not(:disabled) {
          box-shadow: 0 6px 18px rgba(0,140,120,.2);
          filter: brightness(1.03);
        }

        .course-reserve-button:hover:not(:disabled)::after {
          transform: translateX(120%);
        }

        .course-reserve-button:disabled {
          cursor: not-allowed;
        }

        @media (prefers-reduced-motion: reduce) {
          .course-info-row,
          .course-info-icon,
          .course-discount,
          .course-reserve-button,
          .course-reserve-button::after {
            transition: none;
          }
        }
      `}</style>

      <motion.div
        style={{
          background: spotlightBackground,
        }}
        className="pointer-events-none absolute inset-0 z-0"
      />

      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <h1 className="text-[20px] flex justify-start">{title}</h1>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.1,
              delayChildren: 0.1,
            },
          },
        }}
        className="relative z-10 rounded-2xl mt-15 w-full justify-between space-y-5"
      >
        <motion.div
          variants={itemVariants}
          className="course-info-row flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 250 }}
              src={table}
              alt=""
              className="course-info-icon"
            />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              تاریخ شروع
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {startDate}
          </h2>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="course-info-row flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ rotate: 8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 250 }}
              src={clock}
              alt=""
              className="course-info-icon"
            />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ساعت شروع
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {startTime}
          </h2>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="course-info-row flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 250 }}
              src={clock}
              alt=""
              className="course-info-icon"
            />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ساعت پایان
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {finishTime}
          </h2>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="course-info-row flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-3">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 250 }}
              src={member}
              alt=""
              className="course-info-icon"
            />
            <h2 className="font-normal text-[#1E1E1E] text-subtitle">
              ظرفیت دوره
            </h2>
          </div>
          <h2 className="font-normal text-[#848484] text-subtitle">
            {capacity}
          </h2>
        </motion.div>

        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.12, rotate: -8 }}
          transition={{ type: "spring", stiffness: 400, damping: 14 }}
          className="relative flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-full bg-gradient-to-br from-[#FF647C] to-[#E9234F] text-white shadow-[0_4px_12px_rgba(233,35,79,0.3)]"
        >
          <span className="text-[13px] font-black leading-none">
            {discount}
          </span>
          <span className="mt-1 text-[9px] font-semibold">تخفیف</span>
          <div className="absolute inset-1 rounded-full border border-dashed border-white/50" />
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="self-end text-left -mt-18"
        >
          <h1 className="text-smalSubtitle font-normal text-[#1E1E1E] ml-22">
            قیمت
          </h1>

          <motion.h1
            initial={{ opacity: 0, y: 7 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-bold text-[18px] text-[#008C78]"
          >
            {newPrice} تومان
          </motion.h1>

          <h1 className="font-normal text-smalSubtitle text-[#848484] line-through -mt-10">
            {oldPrice}
          </h1>
        </motion.div>

        <motion.div
          variants={itemVariants}
          style={{
            x: springButtonX,
            y: springButtonY,
          }}
          onMouseMove={handleButtonMove}
          onMouseLeave={handleButtonLeave}
          whileTap={{ scale: 0.985 }}
          className="mt-5"
        >
          <AppButton
            onClick={handleReserve}
            disabled={isPending || reserved}
            className="course-reserve-button w-full h-16 mt-5 bg-[#24D0B7] text-white"
          >
            {isPending
              ? "در حال ثبت رزرو..."
              : reserved
                ? "دوره قبلاً رزرو شده"
                : "همین حالا رزرو کنید"}
          </AppButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default CourseInfo;

import { motion } from "motion/react";
import { UsersRound, Timer, Gauge, Activity } from "lucide-react";

const CourseStats = ({ member, time, levele, now }) => {
  const stats = [
    {
      title: "تعداد دانشجو",
      value: `${member} نفر`,
      Icon: UsersRound,
      color: "#008C78",
      light: "#E3F5F1",
    },
    {
      title: "مدت زمان",
      value: `${time} دقیقه`,
      Icon: Timer,
      color: "#5279C7",
      light: "#EAF0FC",
    },
    {
      title: "سطح دوره",
      value: levele,
      Icon: Gauge,
      color: "#9270C7",
      light: "#F1EAFB",
    },
    {
      title: "وضعیت دوره",
      value: now,
      Icon: Activity,
      color: "#D28B42",
      light: "#FCF1E4",
    },
  ];

  return (
    <div className="w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="mt-6 text-base font-bold text-[#1E1E1E] dark:text-gray-100 sm:mt-10 sm:text-[18px]">
          جزئیات
        </h1>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.14 },
          },
        }}
        className="mt-4 grid w-full grid-cols-2 gap-2.5 sm:mt-10 sm:grid-cols-4 sm:gap-3"
      >
        {stats.map((stat) => {
          const Icon = stat.Icon;

          return (
            <motion.div
              key={stat.title}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 25,
                  scale: 0.94,
                  filter: "blur(5px)",
                },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  filter: "blur(0px)",
                  transition: {
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  },
                },
              }}
              whileHover={{
                y: -5,
                transition: {
                  type: "spring",
                  stiffness: 300,
                  damping: 18,
                },
              }}
              className="group relative flex min-h-[112px] w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-xl border border-[#F0F0F0] bg-white px-2 py-3 transition-shadow duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] dark:border-[#3b4253] dark:bg-[#283046] sm:h-20 sm:min-h-0 sm:rounded-2xl sm:gap-2 sm:px-2 sm:py-0"
            >
              <motion.div
                className="absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ backgroundColor: stat.light }}
              />

              <h2 className="relative z-10 text-[10px] font-normal text-[#848484] dark:text-gray-400 sm:text-smalSubtitle">
                {stat.title}
              </h2>

              <div className="relative z-10 flex min-w-0 items-center justify-center gap-2">
                <motion.div
                  whileHover={{
                    rotateY: 15,
                    rotateX: -10,
                    scale: 1.12,
                    y: -2,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 350,
                    damping: 14,
                  }}
                  className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border shadow-sm sm:h-10 sm:w-10 sm:rounded-2xl"
                  style={{
                    background: `linear-gradient(145deg, white, ${stat.light})`,
                    borderColor: `${stat.color}30`,
                    boxShadow: `0 4px 12px ${stat.color}12`,
                  }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-xl sm:rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}12, transparent 70%)`,
                    }}
                  />

                  <motion.div className="absolute inset-[3px] rounded-[9px] border border-white/80 sm:rounded-[13px]" />

                  <motion.div
                    initial={{ scale: 0.5, opacity: 0, rotate: -25 }}
                    whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 13,
                    }}
                    className="relative z-10"
                    style={{ color: stat.color }}
                  >
                    <Icon
                      size={18}
                      strokeWidth={2}
                      className="sm:h-[21px] sm:w-[21px]"
                    />
                  </motion.div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: 0.12 }}
                  className="min-w-0 truncate text-[11px] font-medium text-[#1E1E1E] dark:text-gray-100 sm:text-subtitle"
                >
                  {stat.value}
                </motion.h2>
              </div>

              <motion.div
                className="absolute bottom-0 right-0 h-[2px] w-0 transition-all duration-500 group-hover:w-full"
                style={{ backgroundColor: stat.color }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
};

export default CourseStats;

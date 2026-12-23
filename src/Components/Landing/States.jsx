import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import { getStats } from "../../Api/States";

const CountUp = ({ value, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const motionValue = useMotionValue(0);

  const springValue = useSpring(motionValue, {
    damping: 25,
    stiffness: 65,
  });

  const displayValue = useTransform(springValue, (latest) =>
    Math.round(latest).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (!isInView) return;

    const timeout = setTimeout(() => {
      motionValue.set(Number(value) || 0);
    }, delay);

    return () => clearTimeout(timeout);
  }, [isInView, value, delay, motionValue]);

  return <motion.span ref={ref}>{displayValue}</motion.span>;
};

const StatItem = ({ stat, index }) => {
  return (
    <div className="flex h-full w-1/4 shrink-0 flex-col items-center justify-center gap-1 px-1 text-center text-white sm:flex-row-reverse sm:gap-3 sm:px-3">
      <span className="whitespace-nowrap text-[clamp(16px,4.5vw,22px)] font-bold leading-tight tabular-nums sm:text-titr">
        <CountUp value={stat.value} delay={(index % 4) * 130} />+
      </span>

      <span className="whitespace-nowrap text-[clamp(9px,2.5vw,11px)] font-medium text-white/90 sm:text-base sm:text-title">
        {stat.title}
      </span>
    </div>
  );
};

const Marquee = ({ stats }) => {
  return (
    <div className="states-marquee w-full">
      <div className="states-marquee-track">
        {[0, 1].map((group) => (
          <div
            key={group}
            className="states-marquee-group"
            aria-hidden={group === 1}
          >
            {stats.map((stat, index) => (
              <StatItem key={`${group}-${index}`} stat={stat} index={index} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

const StatesSkeleton = () => {
  return (
    <section className="states-section">
      <div className="states-marquee">
        <div className="states-marquee-track">
          {[0, 1].map((group) => (
            <div key={group} className="states-marquee-group">
              {[1, 2, 3, 4].map((item) => (
                <div key={`${group}-${item}`} className="states-skeleton-item">
                  <div className="h-7 w-12 rounded-lg skeleton-shimmer-green" />
                  <div className="h-3 w-16 rounded-md skeleton-shimmer-green" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const StatesError = ({ onRetry, isFetching }) => {
  return (
    <section className="w-full overflow-hidden bg-[#008C78]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 px-4 py-8 text-center text-white">
        <p className="text-lg font-bold">دریافت آمار با مشکل مواجه شد!</p>

        <p className="text-sm text-white/80">
          لطفاً اتصال اینترنت خود را بررسی کنید.
        </p>

        <button
          onClick={onRetry}
          disabled={isFetching}
          className="mt-2 rounded-lg bg-white px-5 py-2 text-sm font-bold text-[#008C78] transition hover:bg-white/90 disabled:opacity-50"
        >
          {isFetching ? "در حال تلاش..." : "تلاش مجدد"}
        </button>
      </div>
    </section>
  );
};

const States = () => {
  const { data, isPending, isError, isFetching, refetch } = useQuery({
    queryKey: ["stats"],
    queryFn: getStats,
    staleTime: 60000,
  });

  if (isPending) return <StatesSkeleton />;

  if (isError) {
    return <StatesError onRetry={refetch} isFetching={isFetching} />;
  }

  const stats = [
    {
      value: data.teacherCount,
      title: "اساتید برتر",
    },
    {
      value: data.studentCount,
      title: "دانشجوها",
    },
    {
      value: data.courseCount,
      title: "دوره‌های آموزشی",
    },
    {
      value: 1,
      title: "اخبار و مقالات",
    },
  ];

  return (
    <section className="states-section" dir="rtl">
      <Marquee stats={stats} />
    </section>
  );
};

export default States;

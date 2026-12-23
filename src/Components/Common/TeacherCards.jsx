import TeacherCard from "./TeacherCard";
import { useQuery } from "@tanstack/react-query";
import { getTeachers } from "../../Api/teachers";

import teacher1 from "../../assets/Images/Rectangle 56.png";
import teacher2 from "../../assets/Images/Rectangle 58.png";
import teacher3 from "../../assets/Images/Rectangle 60.png";
import teacher4 from "../../assets/Images/Rectangle 39.jpg";

import Loading from "../auth/Loading";
import NotFound from "../auth/NotFound";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

const teachers = [
  {
    id: 2,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 3,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 4,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 5,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 6,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 7,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 8,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 9,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 10,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 11,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 12,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 13,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
  {
    id: 14,
    image: teacher3,
    name: "خانم لینا سیمون",
    coursesCount: 15,
    articlesCount: 5,
  },
  {
    id: 15,
    image: teacher2,
    name: "مهندس ترنر میجی",
    coursesCount: 5,
    articlesCount: 0,
  },
  {
    id: 16,
    image: teacher1,
    name: "دکتر محمد حسین بحرالعلومی",
    coursesCount: 12,
    articlesCount: 3,
  },
];

// Card Animation
const TeacherCardItem = ({ teacher, index }) => {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });

  const handleMouseMove = (e) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);

    cardRef.current.style.setProperty(
      "--mouse-x",
      `${e.clientX - rect.left}px`,
    );

    cardRef.current.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <Link
      to={`/teachersdetail/${teacher.id}`}
      className="block h-full min-w-0 outline-none focus-visible:rounded-2xl focus-visible:ring-2 focus-visible:ring-[#008C78] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#151c2b]"
    >
      <motion.div
        ref={cardRef}
        initial={{
          opacity: 0,
          y: 35,
          scale: 0.96,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        viewport={{
          once: true,
          amount: 0.12,
        }}
        transition={{
          duration: 0.55,
          delay: (index % 4) * 0.07,
          ease: [0.16, 1, 0.3, 1],
        }}
        style={{
          rotateX,
          rotateY,
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        }}
        whileHover={{
          y: -7,
          scale: 1.015,
          transition: {
            duration: 0.3,
            ease: "easeOut",
          },
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="teacher-spotlight relative h-full rounded-2xl"
      >
        <div className="relative z-10 h-full">
          <TeacherCard
            image={teacher.image}
            name={teacher.name}
            coursesCount={teacher.coursesCount}
            articlesCount={teacher.articlesCount}
            linkedin={teacher.linkedin}
          />
        </div>
      </motion.div>
    </Link>
  );
};

const TeacherCards = ({
  submittedSearch = "",
  rowsPerPage = null,
  currentPage = 1,
  setTotalTeachers,
}) => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["teachers"],
    queryFn: getTeachers,
    staleTime: 60000,
  });

  const apiTeachers = (data || []).map((teacher) => ({
    id: teacher.teacherId,
    image: teacher.pictureAddress || teacher4,
    name: teacher.fullName,
    coursesCount: teacher.courseCounts,
    articlesCount: teacher.articlesCount,
    linkedin: teacher.linkdinProfileLink,
  }));

  const originalTeachers = [...apiTeachers, ...teachers];

  const allTeachers = originalTeachers.map((teacher) => ({
    ...teacher,
    id: teacher.teacherId ?? teacher.id,
  }));

  const filteredTeachers = allTeachers.filter((teacher) =>
    (teacher.name || "")
      .toLowerCase()
      .includes(submittedSearch.trim().toLowerCase()),
  );

  useEffect(() => {
    setTotalTeachers?.(filteredTeachers.length);
  }, [filteredTeachers.length, setTotalTeachers]);

  const pageSize = rowsPerPage || 16;

  const startIndex = (currentPage - 1) * pageSize;

  const visibleTeachers = filteredTeachers.slice(
    startIndex,
    startIndex + pageSize,
  );

  if (isPending) {
    return <Loading />;
  }

  if (isError) {
    return <NotFound />;
  }

  return (
    <>
      <style>{`
        .teacher-spotlight {
          --mouse-x: 50%;
          --mouse-y: 50%;
          isolation: isolate;
          transition:
            box-shadow .35s ease,
            border-color .35s ease;
        }

        .teacher-spotlight::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 2;
          pointer-events: none;
          border-radius: inherit;
          background: radial-gradient(
            300px circle at var(--mouse-x) var(--mouse-y),
            rgba(0, 140, 120, 0.16),
            transparent 75%
          );
          opacity: 0;
          transition: opacity .35s ease;
        }

        .teacher-spotlight:hover::before {
          opacity: 1;
        }

        .teacher-spotlight:hover {
          box-shadow:
            0 18px 40px rgba(0, 140, 120, 0.10),
            0 4px 12px rgba(0, 0, 0, 0.04);
        }

        @media (pointer: coarse) {
          .teacher-spotlight::before {
            display: none;
          }

          .teacher-spotlight {
            transform: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .teacher-spotlight,
          .teacher-spotlight::before {
            transition: none;
          }
        }
      `}</style>

      <section
        dir="rtl"
        className="
          relative z-0 mx-auto w-full max-w-[1400px]
          overflow-visible px-3 py-6
          sm:px-5 sm:py-8
          md:px-7 md:py-10
          lg:px-10
        "
      >
        {visibleTeachers.length > 0 ? (
          <div
            className="
              grid grid-cols-2 items-stretch
              gap-3
              min-[420px]:gap-4
              sm:grid-cols-2 sm:gap-5
              lg:grid-cols-3 lg:gap-6
              xl:grid-cols-4
            "
          >
            {visibleTeachers.map((teacher, index) => (
              <TeacherCardItem
                key={teacher.id}
                teacher={teacher}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[220px] flex-col items-center justify-center rounded-2xl border border-dashed border-gray-300 bg-white px-4 text-center dark:border-[#3b465b] dark:bg-[#202a3d]">
            <p className="text-base font-bold text-gray-700 dark:text-gray-200">
              استادی پیدا نشد!
            </p>

            <p className="mt-2 text-sm text-gray-400 dark:text-gray-500">
              عبارت جستجو را تغییر بده و دوباره امتحان کن.
            </p>
          </div>
        )}
      </section>
    </>
  );
};

export default TeacherCards;

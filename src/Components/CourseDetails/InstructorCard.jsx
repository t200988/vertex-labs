import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import AppButton from "../Common/AppButton";

const InstructorCard = ({ name, profileImage, teacherId }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 35, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="flex w-full flex-col items-center justify-center rounded-xl bg-white p-3 dark:bg-[#283046] sm:rounded-2xl sm:p-0"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.75, rotate: -8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          type: "spring",
          stiffness: 180,
          damping: 14,
        }}
        className="mt-1 sm:mt-5"
      >
        <motion.img
          whileHover={{ scale: 1.06, rotate: 2 }}
          transition={{ type: "spring", stiffness: 300, damping: 15 }}
          className="h-20 w-20 rounded-full object-cover sm:h-auto sm:w-auto sm:rounded-none"
          src={profileImage}
          alt={name}
        />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="flex flex-col items-center"
      >
        <h1 className="mt-2 text-xs font-normal text-[#848484] dark:text-gray-400 sm:mt-3 sm:text-subtitle">
          مدرس دوره :
        </h1>

        <h1 className="mt-1 max-w-full truncate text-sm font-bold text-[#1E1E1E] dark:text-gray-100 sm:text-[18px]">
          {name}
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="mt-4 flex w-full justify-center sm:mt-10"
      >
        <motion.div
          whileHover={{ scale: 1.035, y: -3 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 350, damping: 15 }}
          className="mb-1 w-full sm:mb-5 sm:w-[90%]"
        >
          <AppButton
            onClick={() => navigate(`/teachersdetail/${teacherId}`)}
            className="w-full rounded-full bg-[#1E1E1E] py-2.5 text-xs text-white dark:bg-[#008C78] sm:py-0 sm:text-sm"
          >
            اطلاعات بیشتر
          </AppButton>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default InstructorCard;

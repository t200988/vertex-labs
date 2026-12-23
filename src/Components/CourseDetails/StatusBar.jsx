import { motion } from "motion/react";
import AppButton from "../Common/AppButton";

const StatusBar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "details", label: "مشخصات دوره" },
    { id: "reviews", label: "نظرات کاربران" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <div className="flex w-full items-center gap-2 sm:gap-4">
        {tabs.map((tab, index) => {
          const isActive = activeTab === tab.id;

          return (
            <motion.div
              key={tab.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.45 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="min-w-0 flex-1 sm:flex-none"
            >
              <AppButton
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex w-full items-center justify-center overflow-hidden rounded-full py-3 text-xs font-normal transition-all duration-300 sm:w-auto sm:py-0 sm:text-subtitle ${
                  isActive
                    ? "bg-[#008C78] text-white shadow-[0_4px_14px_rgba(0,140,120,0.2)]"
                    : "bg-[#F3F4F6] text-[#1E1E1E] dark:bg-[#343d55] dark:text-gray-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 rounded-full bg-[#008C78]"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10 whitespace-nowrap">
                  {tab.label}
                </span>
              </AppButton>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default StatusBar;

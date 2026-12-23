import { Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X, LogOut, ShieldAlert, ArrowLeft } from "lucide-react";
import { toast } from "sonner";

import StudentSidebar from "../Sidebar/StudentSidebar";
import StudentHeader from "../Header/StudentHeader";
import DodgeField from "../../DodgeField";

const StudentLayout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("isLoggedIn");

    setShowLogoutModal(false);
    setIsSidebarOpen(false);

    window.dispatchEvent(new Event("auth-change"));

    toast.success("با موفقیت از حساب کاربری خارج شدید.");

    navigate("/");
  };

  return (
    <div
      dir="rtl"
      className="flex h-screen gap-6 overflow-hidden bg-white p-2 transition-colors duration-300 dark:bg-[#030712] lg:p-4"
    >
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 dark:bg-black/75 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50 h-screen lg:h-full
          transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "translate-x-full"}
          lg:static lg:translate-x-0
        `}
      >
        <button
          onClick={() => setIsSidebarOpen(false)}
          className="mb-3 flex text-gray-700 dark:text-gray-300 lg:hidden"
        >
          <X size={22} />
        </button>

        <StudentSidebar
          onNavigate={() => setIsSidebarOpen(false)}
          onLogoutClick={() => setShowLogoutModal(true)}
        />
      </aside>

      <main className="flex min-w-0 w-full flex-1 flex-col gap-6">
        <StudentHeader onMenuClick={() => setIsSidebarOpen(true)} />

        <div className="mr-0 min-h-0 w-full flex-1 overflow-y-auto rounded-3xl border border-transparent bg-[#F3F4F6] p-3 transition-all duration-300 dark:border-[#202B40] dark:bg-[#0B1220] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] lg:mr-6 lg:w-[1110px] lg:p-6">
          <Outlet />
        </div>
      </main>

      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            key="logout-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setShowLogoutModal(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#101827]/65 p-4 backdrop-blur-md dark:bg-black/80"
          >
            <motion.div
              key="logout-modal"
              initial={{ opacity: 0, y: 35, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 25,
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[390px] overflow-hidden rounded-[28px] border border-white/80 bg-white shadow-[0_30px_100px_rgba(0,0,0,0.25)] transition-colors duration-300 dark:border-[#293449] dark:bg-[#111827] dark:shadow-[0_30px_100px_rgba(0,0,0,0.65)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-l from-[#008C78] via-emerald-300 to-transparent" />

              <div className="relative px-6 pb-6 pt-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 rounded-full bg-red-50 px-3 py-1.5 text-red-500 dark:bg-red-500/10 dark:text-red-400">
                    <ShieldAlert size={15} />
                    <span className="text-[11px] font-bold">
                      خروج از حساب کاربری
                    </span>
                  </div>

                  <button
                    onClick={() => setShowLogoutModal(false)}
                    className="flex h-9 w-9 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all duration-300 hover:rotate-90 hover:bg-red-50 hover:text-red-500 dark:bg-[#1B263B] dark:text-gray-400 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                    aria-label="بستن"
                  >
                    <X size={18} />
                  </button>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
                  animate={{ opacity: 1, scale: 1, rotate: 0 }}
                  transition={{
                    delay: 0.12,
                    type: "spring",
                    stiffness: 220,
                    damping: 14,
                  }}
                  className="mt-8 flex justify-center"
                >
                  <div className="relative flex h-[82px] w-[82px] items-center justify-center rounded-[26px] bg-red-50 dark:bg-red-500/10">
                    <div className="absolute inset-2 rounded-[20px] border border-red-100 dark:border-red-400/20" />

                    <motion.div
                      animate={{ x: [0, -3, 0] }}
                      transition={{
                        duration: 2.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <LogOut
                        size={34}
                        strokeWidth={1.6}
                        className="text-red-500 dark:text-red-400"
                      />
                    </motion.div>

                    <span className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full border-[3px] border-white bg-[#008C78] dark:border-[#111827]" />
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.35 }}
                  className="mt-6 text-center"
                >
                  <h2 className="text-xl font-extrabold tracking-tight text-gray-800 dark:text-gray-100">
                    داری از پیشمون میری؟
                  </h2>

                  <p className="mx-auto mt-3 max-w-[285px] text-[13px] leading-7 text-gray-500 dark:text-gray-400">
                    مطمئنی می‌خوای از حساب کاربریت خارج بشی؟ هنوز کلی چیز برای
                    یاد گرفتن داریم!
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.28 }}
                  className="mt-7 overflow-hidden rounded-[20px] border border-[#008C78]/15 bg-[#008C78]/[0.035] px-2 dark:border-[#008C78]/25 dark:bg-[#008C78]/[0.08]"
                >
                  <DodgeField
                    taunts={[
                      "نه! کجا می‌خوای بری؟ 🥺",
                      "توروخدا نرو! 😭",
                      "باشه... برو 💔",
                    ]}
                    patience={2}
                    fieldHeight={190}
                    reach={65}
                    radius={130}
                    fleeDuration={130}
                    returnDuration={620}
                    inkColor="#008C78"
                    contrastColor="#ffffff"
                    onCatch={handleLogout}
                  />
                </motion.div>

                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowLogoutModal(false)}
                  className="group mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-600 transition-all duration-300 hover:border-[#008C78]/30 hover:bg-[#008C78]/[0.04] hover:text-[#008C78] dark:border-[#303B50] dark:bg-[#1B263B] dark:text-gray-300 dark:hover:border-[#008C78]/50 dark:hover:bg-[#008C78]/10 dark:hover:text-[#00B89C]"
                >
                  نه، می‌مونم!
                  <ArrowLeft
                    size={17}
                    className="transition-transform duration-300 group-hover:-translate-x-1"
                  />
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default StudentLayout;

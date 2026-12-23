import { useEffect, useState } from "react";
import ThemeToggle from "../../Common/CircularThemeToggle";
import pinki from "../../../assets/Images/Dashboard/pinki.jpg";
import { House, Menu } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";

const StudentHeader = ({ name, onMenuClick }) => {
  const navigate = useNavigate();
  const { data, isLoading } = useProfileInfo();

  const [mounted, setMounted] = useState(false);
  const [homeHovered, setHomeHovered] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const profileImage = data?.userPicture?.some(
    (photo) => photo.puctureAddress === data?.currentPictureAddress,
  )
    ? data.currentPictureAddress
    : pinki;

  const fullName =
    `${data?.fName ?? ""} ${data?.lName ?? ""}`.trim() || name || "";

  const reveal = (delay) => ({
    opacity: mounted ? 1 : 0,
    transform: mounted ? "translateY(0)" : "translateY(9px)",
    transition: `opacity 550ms ease ${delay}ms, transform 550ms cubic-bezier(.2,.8,.2,1) ${delay}ms`,
  });

  return (
    <header className="relative isolate mr-0 flex w-full items-center overflow-hidden rounded-3xl border border-transparent bg-[#F3F4F6] p-3 transition-all duration-300 dark:border-[#252F43] dark:bg-[#0B1120] dark:shadow-[0_8px_28px_rgba(0,0,0,0.3)] lg:mr-6 lg:w-[1110px]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-3xl">
        <div className="absolute -right-16 -top-20 h-36 w-36 rounded-full bg-[#008C78]/[0.045] blur-3xl dark:bg-[#008C78]/[0.12]" />
        <div className="absolute -bottom-20 left-1/3 h-32 w-32 rounded-full bg-[#008C78]/[0.035] blur-3xl dark:bg-[#008C78]/[0.08]" />
      </div>

      <button
        onClick={onMenuClick}
        aria-label="باز کردن منو"
        style={reveal(0)}
        className="group ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-700 transition-all duration-300 hover:bg-white hover:text-[#008C78] active:scale-90 dark:text-gray-300 dark:hover:bg-[#1B263B] dark:hover:text-[#00B89C] lg:hidden"
      >
        <Menu size={23} strokeWidth={2} />
      </button>

      <div
        style={reveal(80)}
        className="group relative h-12 w-12 shrink-0 rounded-full lg:h-14 lg:w-14"
      >
        <div className="absolute -inset-[3px] rounded-full border border-transparent transition-all duration-500 group-hover:scale-110 group-hover:border-[#008C78]/40 dark:group-hover:border-[#00B89C]/50" />

        <img
          src={profileImage}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = pinki;
          }}
          alt="profile"
          className="relative h-full w-full rounded-full object-cover shadow-sm transition-all duration-500 group-hover:scale-[1.045]"
        />

        <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-[2px] border-[#F3F4F6] bg-[#008C78] dark:border-[#0B1120] dark:bg-[#00B89C] lg:h-3.5 lg:w-3.5" />
      </div>

      <div
        style={reveal(160)}
        className="mr-3 min-w-0 flex-1 lg:mr-0 lg:flex-none"
      >
        <h1 className="truncate text-[13px] font-extrabold text-gray-800 transition-colors duration-300 hover:text-[#008C78] dark:text-gray-100 dark:hover:text-[#00B89C] lg:pr-5 lg:text-[20px] lg:font-semibold">
          {isLoading ? "در حال بارگذاری..." : fullName || "کاربر عزیز"}
        </h1>

        <p className="mt-1 text-[9px] text-gray-400 dark:text-gray-500 lg:hidden">
          به پنل کاربری آکادمی بحر خوش آمدید
        </p>
      </div>

      <div
        style={reveal(240)}
        className="mr-auto flex shrink-0 items-center gap-1.5 lg:gap-3"
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 hover:scale-105 lg:h-auto lg:w-auto lg:pl-3">
          <ThemeToggle />
        </div>

        <button
          onClick={() => navigate("/")}
          onMouseEnter={() => setHomeHovered(true)}
          onMouseLeave={() => setHomeHovered(false)}
          aria-label="صفحه اصلی"
          className="group relative flex h-10 w-10 cursor-pointer items-center justify-center overflow-hidden rounded-xl bg-[#008C78] text-white shadow-[0_3px_8px_rgba(0,140,120,0.15)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#007766] hover:shadow-[0_6px_16px_rgba(0,140,120,0.25)] active:scale-90 dark:bg-[#007D6C] dark:shadow-[0_3px_12px_rgba(0,0,0,0.4)] dark:hover:bg-[#009681] lg:h-11 lg:w-11 lg:rounded-full"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full rounded-full bg-white/15 transition-transform duration-500 group-hover:translate-x-full" />

          <House
            size={22}
            strokeWidth={2.1}
            className={`relative transition-transform duration-300 lg:h-[27px] lg:w-[27px] ${
              homeHovered ? "scale-110 rotate-[-8deg]" : "scale-100 rotate-0"
            }`}
          />
        </button>
      </div>
    </header>
  );
};

export default StudentHeader;

import { useEffect, useState } from "react";
import logo from "../../../assets/Images/logo.png";
import {
  Menu,
  UserRound,
  BookOpenText,
  BookMarked,
  CalendarDays,
  CreditCard,
  Shield,
  LogOut,
  Bell,
  ClipboardList,
} from "lucide-react";
import StudentSidebarGroup from "./StudentSidebarGroup";
import { NavLink } from "react-router-dom";

const StudentSidebarItem = ({ onNavigate, onLogoutClick }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const menuItems = [
    { title: "داشبورد", icon: Menu, to: "/student", end: true },
    { title: "مشخصات کاربری", icon: UserRound, to: "/student/user-info" },
    { title: "دوره های من", icon: BookOpenText, to: "/student/my-courses" },
    {
      title: "دوره های رزرو شده",
      icon: BookMarked,
      to: "/student/reserved-courses",
    },
    { title: "پرداختی های من", icon: CreditCard, to: "/student/my-payments" },
    { title: "کلاس های من", icon: CalendarDays, to: "/student/my-class" },
    { title: "اعلان های من", icon: Bell, to: "/student/my-notification" },
    { title: "تکالیف من", icon: ClipboardList, to: "/student/my-home-work" },
  ];

  const generalItems = [
    { title: "تنظیمات امنیتی", icon: Shield, to: "/student/security-settings" },
    { title: "خروج از حساب", icon: LogOut, to: "/", isLogout: true },
  ];

  const renderItem = (item, index) => {
    const Icon = item.icon;

    return (
      <NavLink
        key={item.to}
        to={item.to}
        end={item.end}
        onClick={(event) => {
          if (item.isLogout) {
            event.preventDefault();
            onLogoutClick?.();
          }

          onNavigate?.();
        }}
        style={{
          transitionDelay: mounted ? `${index * 35}ms` : "0ms",
        }}
        className={({ isActive }) =>
          `group/item relative flex min-w-0 items-center gap-3 rounded-xl py-2 transition-all duration-300 lg:mt-5 lg:gap-4 lg:py-1.5 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
          } ${
            isActive && !item.isLogout
              ? "translate-x-[-2px]"
              : "hover:translate-x-[-2px]"
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span
              className={`pointer-events-none absolute -inset-x-2 -inset-y-0.5 -z-10 rounded-xl transition-all duration-300 ${
                item.isLogout
                  ? "bg-red-500/[0.045] opacity-0 group-hover/item:opacity-100"
                  : isActive
                    ? "bg-[#008C78]/[0.09] opacity-100"
                    : "bg-[#008C78]/[0.035] opacity-0 group-hover/item:opacity-100"
              }`}
            />

            <span
              className={`absolute -right-3 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full transition-all duration-300 ${
                item.isLogout
                  ? "bg-red-500 opacity-0 group-hover/item:h-4 group-hover/item:opacity-70"
                  : `bg-[#008C78] ${
                      isActive
                        ? "h-6 opacity-100 lg:h-7"
                        : "opacity-0 group-hover/item:h-4 group-hover/item:opacity-60"
                    }`
              }`}
            />

            <Icon
              size={22}
              strokeWidth={1.8}
              className={`shrink-0 transition-all duration-300 lg:h-[26px] lg:w-[26px] ${
                item.isLogout
                  ? "fill-red-500/10 text-red-500 group-hover/item:scale-110"
                  : isActive
                    ? "fill-[#008C78] text-white"
                    : "fill-[#707070] text-white group-hover/item:scale-105 dark:fill-gray-400"
              }`}
            />

            <span
              className={`truncate text-[12px] transition-colors duration-300 lg:text-subtitle ${
                item.isLogout
                  ? "font-medium text-red-500 group-hover/item:text-red-600"
                  : isActive
                    ? "font-bold text-black dark:text-white"
                    : "font-normal text-[#848484] group-hover/item:text-black dark:text-gray-400 dark:group-hover/item:text-white"
              }`}
            >
              {item.title}
            </span>
          </>
        )}
      </NavLink>
    );
  };

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-col overflow-hidden">
      <div className="group/logo flex shrink-0 items-center gap-2 px-1">
        <img
          className="relative -top-0.5 h-auto w-9 transition-transform duration-300 group-hover/logo:scale-105 lg:w-[clamp(32px,4vw,56px)]"
          src={logo}
          alt="آکادمی بحر"
        />

        <div className="whitespace-nowrap text-sm font-bold text-black transition-colors duration-300 group-hover/logo:text-[#008C78] dark:text-white lg:text-title">
          آکادمی بحر
        </div>
      </div>

      <div
        dir="ltr"
        className="
          mt-4 min-h-0 min-w-0 flex-1
          overflow-y-auto overflow-x-hidden px-2
          [scrollbar-width:thin]
          [scrollbar-color:rgba(0,140,120,0.5)_transparent]
          [&::-webkit-scrollbar]:w-[4px]
          [&::-webkit-scrollbar-thumb]:rounded-full
          [&::-webkit-scrollbar-thumb]:bg-[#008C78]/40
          lg:mt-10 lg:pr-3
        "
      >
        <div dir="rtl" className="min-w-0">
          <div className="mb-1 text-[11px] font-bold text-gray-500 dark:text-gray-400 lg:text-subtitle lg:text-black lg:dark:text-white">
            منو
          </div>

          {menuItems.map(renderItem)}

          <StudentSidebarGroup onNavigate={onNavigate} />

          <div className="mb-1 mt-4 text-[11px] font-bold text-gray-500 dark:text-gray-400 lg:mt-5 lg:text-subtitle lg:text-black lg:dark:text-white">
            عمومی
          </div>

          {generalItems.map((item, index) =>
            renderItem(item, menuItems.length + index),
          )}
        </div>
      </div>
    </div>
  );
};

export default StudentSidebarItem;

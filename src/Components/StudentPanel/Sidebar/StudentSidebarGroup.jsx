import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { ChevronDown, MessageCircle, Heart } from "lucide-react";

const StudentSidebarGroup = ({ onNavigate }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isCommentsRoute = [
    "/student/my-courses-comments",
    "/student/my-news-comments",
  ].includes(pathname);

  const isFavoritesRoute = [
    "/student/favorite-courses",
    "/student/favorite-news",
  ].includes(pathname);

  const subLinkClass = ({ isActive }) =>
    `group/link relative flex items-center gap-2.5 text-[11px] transition-all duration-300 lg:gap-3 lg:text-sm ${
      isActive
        ? "translate-x-[-2px] font-bold text-[#008C78]"
        : "font-normal text-gray-400 hover:translate-x-[-2px] hover:text-[#008C78]"
    }`;

  const handleGroupClick = (isActive, target) => {
    navigate(isActive ? "/student" : target);
    onNavigate?.();
  };

  const renderGroup = ({ title, Icon, isActive, firstRoute, links }) => (
    <div className="group/section">
      <button
        type="button"
        aria-expanded={isActive}
        onClick={() => handleGroupClick(isActive, firstRoute)}
        className="mt-2 flex w-full items-center gap-3 rounded-xl py-2 text-right transition-all duration-300 hover:translate-x-[-2px] lg:mt-5 lg:py-0"
      >
        <Icon
          size={22}
          className={`shrink-0 transition-all duration-300 lg:h-[26px] lg:w-[26px] ${
            isActive
              ? "fill-[#008C78] text-white"
              : "fill-[#707070] text-white group-hover/section:scale-105 dark:fill-gray-400"
          }`}
        />

        <span
          className={`flex-1 text-right text-[12px] transition-colors duration-300 lg:text-subtitle ${
            isActive
              ? "font-bold text-black dark:text-white"
              : "font-normal text-[#848484] group-hover/section:text-black dark:text-gray-400 dark:group-hover/section:text-white"
          }`}
        >
          {title}
        </span>

        <ChevronDown
          size={17}
          className={`shrink-0 text-gray-400 transition-transform duration-300 lg:h-5 lg:w-5 ${
            isActive ? "rotate-180 text-[#008C78]" : "rotate-0"
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
          isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`mt-1 flex flex-col gap-3 pr-8 transition-all duration-300 lg:pr-10 ${
              isActive ? "translate-y-0" : "-translate-y-2 pointer-events-none"
            }`}
          >
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => onNavigate?.()}
                className={subLinkClass}
              >
                {({ isActive: active }) => (
                  <>
                    <span
                      className={`h-3 w-3 shrink-0 rounded-full border transition-all duration-300 lg:h-4 lg:w-4 ${
                        active
                          ? "scale-90 border-[#008C78] bg-[#008C78]/10"
                          : "border-current group-hover/link:border-[#008C78]"
                      }`}
                    />
                    <span>{link.title}</span>
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div dir="rtl" className="w-full">
      {renderGroup({
        title: "دیدگاه‌های من",
        Icon: MessageCircle,
        isActive: isCommentsRoute,
        firstRoute: "/student/my-courses-comments",
        links: [
          {
            title: "دیدگاه‌های من در دوره‌ها",
            to: "/student/my-courses-comments",
          },
          { title: "دیدگاه‌های من در اخبار", to: "/student/my-news-comments" },
        ],
      })}

      {renderGroup({
        title: "علاقه‌مندی‌های من",
        Icon: Heart,
        isActive: isFavoritesRoute,
        firstRoute: "/student/favorite-courses",
        links: [
          { title: "دوره‌های مورد علاقه من", to: "/student/favorite-courses" },
          { title: "اخبار مورد علاقه من", to: "/student/favorite-news" },
        ],
      })}
    </div>
  );
};

export default StudentSidebarGroup;

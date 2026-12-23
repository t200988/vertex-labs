import StudentSidebarItem from "../Sidebar/StudentSidebarItem";

const StudentSidebar = ({ onNavigate, onLogoutClick }) => {
  return (
    <div
      className="
        group relative mr-0 h-full w-full min-w-0
        rounded-2xl bg-[#F3F4F6] p-3
        transition-shadow duration-500
        hover:shadow-[0_12px_30px_rgba(0,0,0,0.045)]
        dark:bg-[#283046]
        lg:mr-5 lg:w-75 lg:rounded-3xl lg:p-3
      "
    >
      <div className="pointer-events-none absolute inset-0 rounded-2xl border border-[#008C78]/0 transition-colors duration-500 group-hover:border-[#008C78]/10 lg:rounded-3xl" />

      <StudentSidebarItem
        onNavigate={onNavigate}
        onLogoutClick={onLogoutClick}
      />
    </div>
  );
};

export default StudentSidebar;

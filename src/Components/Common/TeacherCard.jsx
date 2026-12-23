import { FaLinkedin } from "react-icons/fa";

const TeacherCard = ({
  image,
  name,
  coursesCount,
  articlesCount,
  linkedin,
}) => {
  return (
    <div className="h-full min-w-0 rounded-2xl border border-gray-200 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg cards-animation max-[599px]:rounded-xl max-[599px]:p-2 max-[599px]:hover:translate-y-0">
      <div className="overflow-hidden rounded-xl">
        <img
          className="h-45 w-full rounded-xl object-cover object-top transition-transform duration-500 hover:scale-105 max-[599px]:h-28"
          src={image}
          alt={name}
          loading="lazy"
        />
      </div>

      <h3 className="mt-4 truncate text-center font-bold text-gray-800 max-[599px]:mt-3 max-[599px]:text-xs">
        {name}
      </h3>

      <div className="flex min-w-0 items-center justify-center gap-1">
        <FaLinkedin className="shrink-0 text-[#008C78]" size={19} />

        <p className="mt-2 truncate text-center text-sm text-[#008C78] max-[599px]:text-[10px]">
          پروفایل لیندکین
        </p>
      </div>

      <div className="mt-5 flex items-center justify-center gap-10 text-center max-[599px]:mt-3 max-[599px]:gap-3">
        <div className="border-l-2 border-gray-300 pl-10 max-[599px]:pl-3">
          <p className="text-lg text-gray-700 max-[599px]:text-sm">
            {coursesCount}
          </p>

          <p className="mt-2 text-sm text-gray-400 max-[599px]:mt-1 max-[599px]:text-[10px]">
            دوره‌ها
          </p>
        </div>

        <div>
          <p className="text-lg text-gray-700 max-[599px]:text-sm">
            {articlesCount ?? "-"}
          </p>

          <p className="mt-2 text-sm text-gray-400 max-[599px]:mt-1 max-[599px]:text-[10px]">
            مقالات
          </p>
        </div>
      </div>
    </div>
  );
};

export default TeacherCard;

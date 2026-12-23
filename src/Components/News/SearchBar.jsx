import { Search, X } from "lucide-react";

function SearchBar({ value, onChange, onBlur }) {
  return (
    <div dir="ltr" className="relative flex w-full min-w-0">
      <div className="mb-1 flex h-11 w-full min-w-0 items-center gap-2 rounded-xl border border-gray-100 bg-white px-3 shadow-sm transition-all duration-300 focus-within:border-[#008C78]/40 focus-within:shadow-[0_0_0_3px_rgba(0,140,120,0.07)] dark:border-[#202B40] dark:bg-[#0B1220] dark:focus-within:border-[#008C78]/60 dark:focus-within:shadow-[0_0_0_3px_rgba(0,140,120,0.12)] sm:mb-2 sm:h-12 sm:gap-3 sm:px-4 lg:mb-6 lg:ml-auto lg:w-100 lg:max-w-70">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center sm:h-11 sm:w-11">
          <Search
            size={19}
            className="shrink-0 text-gray-500 dark:text-gray-400 sm:h-5 sm:w-5"
          />
        </div>

        <input
          onBlur={onBlur}
          value={value}
          onChange={onChange}
          type="text"
          placeholder="جستجو ..."
          dir="rtl"
          className="min-w-0 flex-1 bg-transparent px-1 text-right text-xs text-gray-700 outline-none placeholder:text-gray-400 dark:text-gray-100 dark:placeholder:text-gray-500 sm:px-2 sm:text-sm"
        />

        {value && (
          <button
            type="button"
            onClick={() =>
              onChange({
                target: { value: "" },
              })
            }
            aria-label="پاک کردن جستجو"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-[#1B263B] dark:hover:text-gray-200"
          >
            <X size={15} />
          </button>
        )}
      </div>
    </div>
  );
}

export default SearchBar;

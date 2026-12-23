import { useState } from "react";
import { Search, ChevronDown, Check, SlidersHorizontal } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";

const SearchTypeDropdown = ({
  searchType,
  onSearchTypeChange,
  compact = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const options = [
    { label: "دوره‌ها", value: "courses" },
    { label: "خبرها", value: "news" },
  ];

  const selectedOption = options.find((option) => option.value === searchType);

  const toggleMenu = () => setIsOpen((prev) => !prev);

  const dropdown = (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.button
            type="button"
            aria-label="بستن منوی انتخاب نوع جستجو"
            className="fixed inset-0 z-[140] cursor-default"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />

          <motion.div
            initial={{ opacity: 0, y: -7, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -5, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="
              absolute right-0 top-full z-[150] mt-2 w-32
              overflow-hidden rounded-xl border border-gray-100
              bg-white p-1.5 shadow-xl shadow-black/10
              dark:border-[#3b4253] dark:bg-[#283046]
            "
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onSearchTypeChange(option.value);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-right text-xs transition-colors ${
                  searchType === option.value
                    ? "bg-[#008C78]/10 font-bold text-[#008C78]"
                    : "text-gray-600 hover:bg-gray-50 hover:text-[#008C78] dark:text-gray-300 dark:hover:bg-[#343d55]"
                }`}
              >
                <span>{option.label}</span>
                {searchType === option.value && <Check size={14} />}
              </button>
            ))}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return (
    <div className="relative z-20 shrink-0">
      <button
        type="button"
        onClick={toggleMenu}
        aria-label="انتخاب نوع جستجو"
        aria-expanded={isOpen}
        className={`
          h-9 w-9 items-center justify-center rounded-xl
          bg-[#008C78]/10 text-[#008C78]
          transition-all duration-200 hover:bg-[#008C78]/15
          active:scale-90
          ${compact ? "hidden max-lg:flex" : "hidden"}
        `}
      >
        <SlidersHorizontal size={18} />
      </button>

      <button
        type="button"
        onClick={toggleMenu}
        aria-label="انتخاب نوع جستجو"
        aria-expanded={isOpen}
        className={`
          h-10 w-28 items-center justify-between rounded-xl
          bg-white px-3 text-sm text-gray-600
          transition-colors hover:bg-gray-50
          ${compact ? "flex max-lg:hidden" : "flex"}
        `}
      >
        <span>{selectedOption?.label}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#008C78]" : "text-gray-400"
          }`}
        />
      </button>

      {dropdown}
    </div>
  );
};

function SearchBar({
  value,
  onChange,
  searchType,
  onSearchTypeChange,
  compact = false,
}) {
  return (
    <div
      className="
        relative flex h-11 w-full min-w-0 items-center gap-1
        rounded-full border border-gray-200 bg-white
        transition-all duration-300
        dark:border-[#3b4253] dark:bg-[#1f2937]
      "
    >
      <div
        className="
          flex h-10 w-10 shrink-0 items-center justify-center
          rounded-full bg-[#008C78]
        "
      >
        <Search className="text-white" size={22} />
      </div>

      <SearchTypeDropdown
        searchType={searchType}
        onSearchTypeChange={onSearchTypeChange}
        compact={compact}
      />

      <input
        type="text"
        placeholder="جستجو کنید..."
        className="
          h-full min-w-0 flex-1 bg-transparent px-2
          text-right text-sm text-gray-600 outline-none
          placeholder:text-gray-400
          dark:text-white dark:placeholder:text-gray-500
        "
        dir="rtl"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}

export default SearchBar;

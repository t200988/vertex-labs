import SearchBar2 from "../../Components/Common/SearchBar2";
import AppButton from "../Common/AppButton";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Search } from "lucide-react";

const Header = ({
  search,
  setSearch,
  setSubmittedSearch,
  rowsPerPage,
  setRowsPerPage,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [canOpenOnHover, setCanOpenOnHover] = useState(true);

  const magnetRef = useRef(null);

  const handleSearch = () => {
    setSubmittedSearch(search.trim());
  };

  const handleSelect = (count) => {
    setRowsPerPage(count);
    setIsOpen(false);
    setCanOpenOnHover(false);
  };

  const handleMagnetMove = (e) => {
    if (!magnetRef.current || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const rect = magnetRef.current.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    magnetRef.current.style.transform = `translate(${x * 0.12}px, ${y * 0.15}px)`;
  };

  const resetMagnet = () => {
    if (magnetRef.current) {
      magnetRef.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <>
      <style>{`
        .header-search-box {
          position: relative;
          isolation: isolate;
          border-radius: 14px;
          transition: box-shadow .35s ease;
        }

        .header-search-box:focus-within {
          box-shadow:
            0 0 0 4px rgba(0,140,120,.07),
            0 8px 25px rgba(0,140,120,.08);
        }

        .header-search-box::after {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          border: 1px solid transparent;
          background: linear-gradient(
            110deg,
            transparent,
            rgba(0,140,120,.5),
            transparent
          ) border-box;
          mask:
            linear-gradient(#fff 0 0) padding-box,
            linear-gradient(#fff 0 0);
          mask-composite: exclude;
          opacity: 0;
          pointer-events: none;
          transition: opacity .3s ease;
        }

        .header-search-box:focus-within::after {
          opacity: 1;
        }

        .header-star-border {
          padding: 1.5px;
          border-radius: 14px;
          background: conic-gradient(
            from var(--angle),
            #008C78,
            #bafff1,
            #008C78,
            transparent 60%,
            #008C78
          );
          animation: borderRotate 4s linear infinite;
        }

        @property --angle {
          syntax: "<angle>";
          initial-value: 0deg;
          inherits: false;
        }

        @keyframes borderRotate {
          to { --angle: 360deg; }
        }

        .header-button-inner {
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          background: #008C78;
        }

        .header-button-inner::after {
          content: "";
          position: absolute;
          inset: -100%;
          background: linear-gradient(
            110deg,
            transparent 40%,
            rgba(255,255,255,.35) 50%,
            transparent 60%
          );
          transform: translateX(-100%);
          transition: transform .7s ease;
          pointer-events: none;
        }

        .header-button-inner:hover::after {
          transform: translateX(100%);
        }

        .header-magnet {
          transition: transform .2s cubic-bezier(.2,.8,.2,1);
          will-change: transform;
        }

        .header-dropdown-item {
          transition: padding .25s ease, background .25s ease;
        }

        .header-dropdown-item:hover {
          padding-right: 22px;
        }

        .header-title-line {
          background: linear-gradient(
            90deg,
            transparent,
            #008C78,
            transparent
          );
        }

        @media (max-width: 640px) {
          .header-star-border {
            animation-duration: 6s;
          }

          .header-magnet {
            will-change: auto;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .header-star-border,
          .header-magnet {
            animation: none;
            transition: none;
          }
        }
      `}</style>

      <div className="relative z-50 flex w-full flex-col items-center gap-6 px-3 sm:gap-8 sm:px-5">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-7 flex justify-center text-xs font-normal text-[#008C78] sm:mt-12 sm:text-smalSubtitle"
        >
          <span className="mx-1">صفحه اصلی /</span>
          <span className="mx-1">اساتید</span>
        </motion.nav>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.7,
            delay: 0.1,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="relative flex flex-col items-center gap-2"
        >
          <h1 className="text-[26px] font-bold text-[#1E1E1E] dark:text-gray-100 sm:text-[32px]">
            اساتید
          </h1>

          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 75, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="header-title-line h-[2px] rounded-full"
          />
        </motion.div>

        {/* Search Toolbar */}
        <motion.div
          dir="rtl"
          initial={{ opacity: 0, y: 25, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 0.2,
            duration: 0.65,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            relative z-[50] flex w-full max-w-[1250px]
            flex-row items-center gap-3 rounded-2xl
            border border-gray-100 bg-white px-4 py-4
            shadow-[0_5px_25px_rgba(0,0,0,0.035)]
            transition-colors dark:border-[#344156]
            dark:bg-[#202a3d] dark:shadow-black/10
            sm:gap-4 sm:px-5 sm:py-4
            max-sm:flex-wrap
          "
        >
          {/* Search Input */}
          <motion.div
            dir="ltr"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="header-search-box order-1 min-w-0 w-full flex-1 sm:max-w-162"
          >
            <SearchBar2
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </motion.div>

          {/* Controls */}
          <div className="order-2 flex w-full shrink-0 items-center gap-2 sm:w-auto sm:gap-3">
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45 }}
              className="relative z-[60] min-w-0 flex-1 sm:flex-none"
              onMouseEnter={() => {
                if (
                  canOpenOnHover &&
                  window.matchMedia("(hover: hover)").matches
                ) {
                  setIsOpen(true);
                }
              }}
              onMouseLeave={() => {
                setIsOpen(false);
                setCanOpenOnHover(true);
              }}
            >
              <motion.button
                type="button"
                aria-expanded={isOpen}
                onClick={() => {
                  setIsOpen((prev) => !prev);
                  setCanOpenOnHover(false);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 16,
                }}
                className="
                  flex h-12 w-full items-center justify-between gap-2
                  rounded-xl border border-gray-200 bg-white px-3
                  text-xs text-[#848484] transition-colors
                  hover:border-[#008C78] dark:border-[#46516a]
                  dark:bg-[#263247] dark:text-gray-300
                  sm:w-auto sm:min-w-[145px] sm:px-5 sm:text-sm
                "
              >
                <span>
                  {rowsPerPage === null
                    ? "تعداد نمایش"
                    : `${rowsPerPage} استاد`}
                </span>

                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ChevronDown size={15} />
                </motion.span>
              </motion.button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: -12,
                      scale: 0.92,
                      filter: "blur(5px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 8,
                      scale: 1,
                      filter: "blur(0px)",
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      scale: 0.95,
                      filter: "blur(4px)",
                    }}
                    transition={{
                      duration: 0.25,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="
                      absolute top-full right-0 z-[100] mt-1
                      w-full min-w-[145px] origin-top overflow-hidden
                      rounded-xl border border-gray-200 bg-white
                      shadow-[0_15px_40px_rgba(0,0,0,0.15)]
                      dark:border-[#46516a] dark:bg-[#263247]
                    "
                  >
                    {[4, 8, 16].map((count, index) => (
                      <motion.button
                        key={count}
                        type="button"
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.06 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleSelect(count)}
                        className={`header-dropdown-item block w-full px-3 py-3 text-center text-sm ${
                          rowsPerPage === count
                            ? "bg-[#EEFFFC] font-bold text-[#008C78] dark:bg-[#16443f]"
                            : "text-[#848484] hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#344156]"
                        }`}
                      >
                        {count} استاد
                      </motion.button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Search Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, x: -15 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                delay: 0.5,
                type: "spring",
                stiffness: 180,
                damping: 14,
              }}
              className="shrink-0"
              onMouseMove={handleMagnetMove}
              onMouseLeave={resetMagnet}
            >
              <div ref={magnetRef} className="header-magnet">
                <motion.div
                  whileHover={{ scale: 1.035 }}
                  whileTap={{ scale: 0.94 }}
                >
                  <div className="header-star-border">
                    <div className="header-button-inner">
                      <AppButton
                        onClick={handleSearch}
                        className="bg-[#008C78] text-white"
                      >
                        <span className="relative z-10 flex items-center gap-1.5 text-xs sm:gap-2 sm:text-sm">
                          <Search size={16} />
                          جستجو
                        </span>
                      </AppButton>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default Header;

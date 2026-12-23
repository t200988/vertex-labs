import Navbar from "../../Components/Layout/Navbar";
import Header from "../../Components/News/Header";
import NewsCards from "../../Components/Common/NewsCards";
import Footer from "../../Components/Layout/Footer";
import StatusBarNews from "../../Components/News/StatusBarNews";
import CheckBoxNews from "../../Components/News/CheckBoxNews";
import Pagination from "../../Components/Common/Pagination";
import BackToTop from "../../Components/Common/BackToTop";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getNews } from "../../Api/news";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

const News = () => {
  const [activeTab, setActiveTab] = useState("details");
  const [search, setSearch] = useState("");
  const [resultsCount, setResultsCount] = useState(0);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sortBy, setSortBy] = useState("newest");
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const shouldReduceMotion = useReducedMotion();

  const totalPages = Math.ceil(resultsCount / rowsPerPage);

  const { data } = useQuery({
    queryKey: ["news"],
    queryFn: getNews,
    staleTime: 60000,
  });

  const categories = [
    ...new Set(
      (data?.news ?? []).map((item) => item.newsCatregoryName).filter(Boolean),
    ),
  ];

  const handleCategoriesChange = (value) => {
    setSelectedCategories(value);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const pageTransition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      };

  const revealVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, y: 22, filter: "blur(5px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: pageTransition,
    },
  };

  const sidebarVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, x: 25, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { ...pageTransition, delay: 0.12 },
    },
  };

  const contentVariants = {
    hidden: shouldReduceMotion
      ? { opacity: 1 }
      : { opacity: 0, x: -25, filter: "blur(4px)" },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { ...pageTransition, delay: 0.2 },
    },
  };

  return (
    <div
      dir="rtl"
      className="relative min-h-screen overflow-x-clip bg-[#F8FAFC] transition-colors duration-300 dark:bg-[#080D18]"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[550px] overflow-hidden">
        <motion.div
          initial={false}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, 35, -15, 0],
                  y: [0, 25, 45, 0],
                  scale: [1, 1.08, 0.96, 1],
                }
          }
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-emerald-400/[0.07] blur-[110px] dark:bg-emerald-400/[0.035]"
        />

        <motion.div
          initial={false}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  x: [0, -30, 20, 0],
                  y: [0, -20, 30, 0],
                  scale: [1, 0.95, 1.07, 1],
                }
          }
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-32 h-[400px] w-[400px] rounded-full bg-teal-400/[0.06] blur-[110px] dark:bg-teal-400/[0.035]"
        />
      </div>

      <div className="relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Navbar />
        </motion.div>

        <motion.div
          variants={revealVariants}
          initial="hidden"
          animate="visible"
        >
          <Header result={resultsCount} />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.65,
            delay: 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          <StatusBarNews
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            search={search}
            setSearch={handleSearchChange}
            sortBy={sortBy}
            setSortBy={setSortBy}
            rowsPerPage={rowsPerPage}
            setRowsPerPage={(value) => {
              setRowsPerPage(value);
              setCurrentPage(1);
            }}
            setCurrentPage={setCurrentPage}
          />
        </motion.div>

        <div className="mx-auto mt-6 flex w-full max-w-[1440px] flex-col items-stretch gap-5 px-3 sm:mt-8 sm:gap-6 sm:px-6 lg:mt-0 lg:flex-row lg:gap-6">
          <motion.div
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            className="w-full min-w-0 lg:w-[21%] lg:shrink-0"
          >
            <motion.div
              whileHover={
                shouldReduceMotion
                  ? {}
                  : { y: -3, transition: { duration: 0.3 } }
              }
              className="relative rounded-2xl transition-shadow duration-500 hover:shadow-[0_12px_35px_-18px_rgba(0,140,120,0.2)]"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-emerald-500/0 transition duration-300 hover:ring-emerald-500/10" />

              <CheckBoxNews
                categories={categories}
                selectedCategories={selectedCategories}
                setSelectedCategories={handleCategoriesChange}
              />
            </motion.div>
          </motion.div>

          <motion.div
            variants={contentVariants}
            initial="hidden"
            animate="visible"
            className="min-w-0 w-full flex-1"
          >
            <motion.div
              layout
              className="relative min-w-0"
              transition={{
                layout: {
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${activeTab}-${currentPage}-${sortBy}-${search}-${selectedCategories.join(",")}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 12, filter: "blur(3px)" }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: "blur(0px)",
                  }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -8, filter: "blur(3px)" }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.3,
                    ease: "easeOut",
                  }}
                >
                  <NewsCards
                    search={search}
                    selectedCategories={selectedCategories}
                    onResultsChange={setResultsCount}
                    view={activeTab === "reviews" ? "list" : "grid"}
                    sortBy={sortBy}
                    rowsPerPage={rowsPerPage}
                    currentPage={currentPage}
                  />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>

        <AnimatePresence mode="wait">
          {totalPages > 1 && (
            <motion.div
              key={`pagination-${currentPage}-${totalPages}`}
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className="mt-6 px-3 sm:mt-8 sm:px-6"
            >
              <Pagination
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                totalPages={totalPages}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
        >
          <BackToTop />
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Footer />
        </motion.div>
      </div>
    </div>
  );
};

export default News;

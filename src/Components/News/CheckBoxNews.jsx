import { Button, Checkbox, CheckboxGroup } from "@heroui/react";
import { ChevronUp } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const CheckBoxNews = ({
  categories = [],
  selectedCategories,
  setSelectedCategories,
}) => {
  const [isOpen, setIsOpen] = useState(true);

  const itemVariants = {
    hidden: {
      opacity: 0,
      x: 14,
      filter: "blur(5px)",
    },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        delay: index * 0.045,
        duration: 0.35,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
    exit: {
      opacity: 0,
      x: 10,
      filter: "blur(4px)",
      transition: {
        duration: 0.16,
      },
    },
  };

  return (
    <div dir="rtl" className="w-full min-w-0 lg:relative lg:left-5 lg:top-3">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.55,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{
          y: -2,
          transition: { duration: 0.25 },
        }}
        className="w-full min-w-0 rounded-xl bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-5 lg:max-w-70 lg:p-6 dark:bg-[#283046]"
      >
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-sm font-bold text-[#1E1E1E] sm:text-subtitle dark:text-white">
            دسته بندی ها
          </h2>

          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.88 }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 15,
            }}
          >
            <Button
              isIconOnly
              variant="light"
              aria-label="باز و بسته کردن دسته‌بندی‌ها"
              aria-expanded={isOpen}
              onPress={() => setIsOpen((prev) => !prev)}
              className="min-w-0 text-[#202020] dark:text-white"
            >
              <motion.div
                animate={{ rotate: isOpen ? 0 : 180 }}
                transition={{
                  type: "spring",
                  stiffness: 220,
                  damping: 17,
                }}
              >
                <ChevronUp size={24} />
              </motion.div>
            </Button>
          </motion.div>
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="categories"
              initial={{
                height: 0,
                opacity: 0,
                y: -8,
              }}
              animate={{
                height: "auto",
                opacity: 1,
                y: 0,
              }}
              exit={{
                height: 0,
                opacity: 0,
                y: -8,
              }}
              transition={{
                height: {
                  duration: 0.38,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.25 },
                y: { duration: 0.3 },
              }}
              className="overflow-hidden"
            >
              <CheckboxGroup
                name="newsCategories"
                value={selectedCategories}
                onChange={setSelectedCategories}
                className="gap-2 pt-2"
              >
                {categories.map((category, index) => (
                  <motion.div
                    key={category}
                    custom={index}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    whileHover={{
                      x: -3,
                      transition: { duration: 0.2 },
                    }}
                    className="origin-right"
                  >
                    <Checkbox
                      value={category}
                      className="group w-full cursor-pointer"
                    >
                      <Checkbox.Content className="flex items-center gap-2">
                        <Checkbox.Control className="size-5 shrink-0 rounded-md border-2 border-gray-300 bg-white transition-all duration-200 group-hover:border-[#008C78] data-[selected]:scale-105 data-[selected]:border-[#008C78] data-[selected]:bg-[#008C78]">
                          <Checkbox.Indicator className="text-white" />
                        </Checkbox.Control>

                        <motion.span
                          className="text-sm text-gray-700 transition-colors duration-200 group-hover:text-[#008C78] dark:text-gray-200"
                          animate={{
                            opacity: selectedCategories.includes(category)
                              ? 1
                              : 0.85,
                          }}
                        >
                          {category}
                        </motion.span>
                      </Checkbox.Content>
                    </Checkbox>
                  </motion.div>
                ))}
              </CheckboxGroup>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default CheckBoxNews;

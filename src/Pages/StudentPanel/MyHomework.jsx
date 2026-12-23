import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useFormik } from "formik";
import * as Yup from "yup";
import { motion, AnimatePresence } from "motion/react";
import {
  FileText,
  Paperclip,
  Upload,
  X,
  ChevronDown,
  ArrowUpLeft,
  LoaderCircle,
  Check,
} from "lucide-react";
import { toast } from "sonner";

import axiosInstance from "../../Api/axios";
import { submitHomework } from "../../Api/homeworkApi";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.2 },
  },
};

const validationSchema = Yup.object({
  files: Yup.array()
    .min(1, "حداقل یک فایل انتخاب کنید.")
    .required("حداقل یک فایل انتخاب کنید."),
});

const formatFileSize = (size) => {
  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(0)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const HomeworkCard = ({ homework, index }) => {
  const [isDragging, setIsDragging] = useState(false);

  const mutation = useMutation({
    mutationFn: submitHomework,
    onSuccess: () => {
      formik.resetForm();
      toast.success("تکلیف با موفقیت ارسال شد.");
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "ارسال تکلیف با خطا مواجه شد.",
      );
    },
  });

  const formik = useFormik({
    initialValues: { files: [] },
    validationSchema,
    onSubmit: (values) => {
      mutation.mutate({
        homeworkId: homework.homeWorkId,
        courseStudentId: homework.courseStudentId,
        files: values.files,
      });
    },
  });

  const addFiles = (newFiles) => {
    const currentFiles = formik.values.files;

    const uniqueFiles = Array.from(newFiles).filter(
      (newFile) =>
        !currentFiles.some(
          (file) =>
            file.name === newFile.name &&
            file.size === newFile.size &&
            file.lastModified === newFile.lastModified,
        ),
    );

    if (uniqueFiles.length) {
      formik.setFieldValue("files", [...currentFiles, ...uniqueFiles]);
      formik.setFieldTouched("files", true, false);
    }
  };

  const removeFile = (fileIndex) => {
    formik.setFieldValue(
      "files",
      formik.values.files.filter((_, index) => index !== fileIndex),
    );
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    if (!mutation.isPending) {
      addFiles(event.dataTransfer.files);
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      layout
      whileHover={{
        y: -3,
        transition: { duration: 0.2 },
      }}
      className="group flex min-w-0 flex-col rounded-2xl border border-gray-200 bg-white p-3.5 transition-shadow duration-300 hover:shadow-[0_12px_35px_-18px_rgba(0,140,120,0.25)] sm:p-4 dark:border-[#3b4253] dark:bg-[#283046]"
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10 text-[#008C78] sm:h-10 sm:w-10 dark:bg-[#008C78]/15">
            <FileText size={18} strokeWidth={1.8} />
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-xs font-bold text-gray-800 sm:text-sm dark:text-white">
              {homework.hwTitle}
            </h2>

            <span className="mt-1 block text-[10px] text-gray-400 sm:text-[11px]">
              تکلیف شماره {index + 1}
            </span>
          </div>
        </div>

        <span className="shrink-0 rounded-lg bg-gray-100 px-2 py-1 text-[9px] font-medium text-gray-500 sm:px-2.5 sm:text-[10px] dark:bg-[#343d55] dark:text-gray-300">
          ارسال تکلیف
        </span>
      </div>

      {homework.hwDescribe && (
        <p className="mt-3 line-clamp-2 min-h-9 text-[11px] leading-5 text-gray-500 sm:mt-4 sm:text-xs sm:leading-6 dark:text-gray-400">
          {homework.hwDescribe}
        </p>
      )}

      <div className="mt-3 sm:mt-4">
        <label
          onDragOver={(event) => {
            event.preventDefault();
            if (!mutation.isPending) setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`relative flex min-h-[86px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed px-3 py-3 transition-all duration-200 sm:min-h-[100px] ${
            isDragging
              ? "border-[#008C78] bg-[#008C78]/10"
              : "border-gray-300 bg-gray-50 hover:border-[#008C78]/60 hover:bg-[#008C78]/5 dark:border-[#4b556b] dark:bg-[#222b3d]"
          } ${mutation.isPending ? "pointer-events-none opacity-50" : ""}`}
        >
          <input
            type="file"
            multiple
            disabled={mutation.isPending}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
            onChange={(event) => {
              addFiles(event.target.files);
              event.target.value = "";
            }}
          />

          <motion.div
            animate={isDragging ? { y: -4, scale: 1.1 } : { y: 0, scale: 1 }}
            className="mb-1.5 text-[#008C78]"
          >
            <Upload size={20} strokeWidth={1.8} />
          </motion.div>

          <span className="text-[11px] font-semibold text-gray-600 sm:text-xs dark:text-gray-300">
            فایل‌ها را انتخاب کنید
          </span>

          <span className="mt-1 text-[9px] text-gray-400 sm:text-[10px]">
            یا فایل را اینجا رها کنید
          </span>
        </label>

        <AnimatePresence mode="popLayout">
          {formik.values.files.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-2.5 space-y-1.5 overflow-hidden sm:mt-3 sm:space-y-2"
            >
              {formik.values.files.map((file, fileIndex) => (
                <motion.div
                  key={`${file.name}-${file.lastModified}`}
                  layout
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10, height: 0 }}
                  className="flex items-center justify-between gap-2 rounded-lg bg-gray-100 px-2.5 py-2 sm:px-3 dark:bg-[#343d55]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <Paperclip size={13} className="shrink-0 text-[#008C78]" />

                    <div className="min-w-0">
                      <p className="truncate text-[10px] text-gray-700 sm:text-[11px] dark:text-gray-200">
                        {file.name}
                      </p>

                      <span className="text-[9px] text-gray-400">
                        {formatFileSize(file.size)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={mutation.isPending}
                    onClick={() => removeFile(fileIndex)}
                    className="relative z-20 flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-gray-400 transition-colors hover:bg-red-50 hover:text-red-500 disabled:opacity-40 dark:hover:bg-red-500/10"
                  >
                    <X size={14} />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {formik.touched.files && formik.errors.files && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-[10px] text-red-500"
          >
            {formik.errors.files}
          </motion.p>
        )}
      </div>

      <div className="mt-auto border-t border-gray-100 pt-3 sm:mt-4 dark:border-[#3b4253]">
        <motion.button
          type="button"
          disabled={mutation.isPending}
          onClick={() => formik.handleSubmit()}
          whileTap={{ scale: 0.97 }}
          className="flex h-9 w-full items-center justify-center gap-2 rounded-xl bg-[#008C78] text-[11px] font-semibold text-white transition-colors hover:bg-[#007563] disabled:cursor-not-allowed disabled:opacity-60 sm:h-10 sm:text-xs"
        >
          {mutation.isPending ? (
            <>
              <LoaderCircle size={14} className="animate-spin" />
              در حال ارسال...
            </>
          ) : (
            <>
              ارسال تکلیف
              <ArrowUpLeft size={15} />
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};

const MyHomework = () => {
  const [visibleCount, setVisibleCount] = useState(4);

  const {
    data: homeworks = [],
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["student-homeworks"],
    queryFn: async () => {
      const response = await axiosInstance.get("/Session/StudentHomeworkList");

      return response.data;
    },
  });

  const visibleHomeworks = homeworks.slice(0, visibleCount);
  const hasMore = visibleCount < homeworks.length;

  if (isLoading) {
    return (
      <div
        dir="rtl"
        className="grid grid-cols-1 gap-3 p-2.5 sm:grid-cols-2 sm:gap-4 sm:p-4 xl:grid-cols-3"
      >
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[245px] animate-pulse rounded-2xl border border-gray-200 bg-gray-100 sm:h-[270px] dark:border-[#3b4253] dark:bg-[#283046]"
          />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <motion.div
        dir="rtl"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center gap-4 p-8 text-center sm:p-10"
      >
        <p className="text-xs text-gray-500 sm:text-sm dark:text-gray-300">
          دریافت تکالیف با خطا مواجه شد.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-xl bg-[#008C78] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#007563]"
        >
          تلاش مجدد
        </button>
      </motion.div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen min-w-0 p-2.5 sm:p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-4 flex items-center justify-between gap-3 sm:mb-6"
      >
        <div className="min-w-0">
          <h1 className="text-base font-extrabold text-gray-800 sm:text-lg dark:text-white">
            تکالیف من
          </h1>

          <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
            تکالیف دوره‌های ثبت‌نام‌شده
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-200 bg-white px-2.5 py-2 sm:px-3 dark:border-[#3b4253] dark:bg-[#283046]">
          <FileText size={15} className="text-[#008C78]" />
          <span className="text-[10px] text-gray-400 sm:text-xs">تعداد</span>

          <span className="text-xs font-bold text-[#008C78]">
            {homeworks.length}
          </span>
        </div>
      </motion.div>

      {homeworks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-dashed border-gray-300 py-12 text-center sm:py-16 dark:border-[#3b4253]"
        >
          <FileText
            size={26}
            strokeWidth={1.5}
            className="mx-auto mb-3 text-gray-400"
          />

          <p className="text-xs font-semibold text-gray-600 sm:text-sm dark:text-gray-300">
            هنوز تکلیفی برای شما ثبت نشده است.
          </p>
        </motion.div>
      ) : (
        <>
          <motion.div
            layout
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {visibleHomeworks.map((homework, index) => (
                <HomeworkCard
                  key={homework.homeWorkId}
                  homework={homework}
                  index={index}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {hasMore && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-5 flex justify-center sm:mt-7"
              >
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={() =>
                    setVisibleCount((previous) =>
                      Math.min(previous + 4, homeworks.length),
                    )
                  }
                  className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-[10px] font-semibold text-gray-600 transition-colors hover:border-[#008C78]/40 hover:text-[#008C78] sm:px-5 sm:py-3 sm:text-xs dark:border-[#3b4253] dark:bg-[#283046] dark:text-gray-300"
                >
                  بیشتر دیدن
                  <ChevronDown size={14} />
                </motion.button>
              </motion.div>
            )}

            {!hasMore && homeworks.length > 4 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-5 flex justify-center sm:mt-7"
              >
                <button
                  onClick={() => setVisibleCount(4)}
                  className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-[10px] font-semibold text-gray-400 transition-colors hover:text-[#008C78] sm:text-xs"
                >
                  نمایش کمتر
                  <ChevronDown size={14} className="rotate-180" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
};

export default MyHomework;

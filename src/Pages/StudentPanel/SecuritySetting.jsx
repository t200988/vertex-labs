import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, ShieldCheck, LockKeyhole } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import useChangePassword from "../../hooks/Dashboard/useChangePassword";
import useSecurityInfo from "../../hooks/Dashboard/useSecurityInfo";
import useEditSecurity from "../../hooks/Dashboard/useEditSecurity";

const inputClass =
  "w-full h-11 max-sm:h-10 rounded-xl border border-gray-200 dark:border-[#3b4253] bg-white dark:bg-[#202637] px-4 pl-11 text-sm max-sm:text-xs text-gray-700 dark:text-gray-200 outline-none transition-all duration-300 focus:border-[#008C78] focus:ring-4 focus:ring-[#008C78]/10";

const errorClass = "mt-1.5 text-xs max-sm:text-[10px] text-red-500";

const PasswordField = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  touched,
  visible,
  onToggle,
  placeholder,
}) => (
  <div className="w-full min-w-0">
    <label className="mb-2 max-sm:mb-1.5 block text-sm max-sm:text-xs font-medium text-gray-600 dark:text-gray-300">
      {label}
    </label>

    <div className="relative">
      <input
        type={visible ? "text" : "password"}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        className={inputClass}
        dir="rtl"
      />

      <button
        type="button"
        onClick={onToggle}
        aria-label={visible ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 transition-colors hover:text-[#008C78]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={visible ? "visible" : "hidden"}
            initial={{ opacity: 0, scale: 0.7, rotate: -25 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.7, rotate: 25 }}
            transition={{ duration: 0.16 }}
            className="flex"
          >
            {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>

    <AnimatePresence>
      {touched && error && (
        <motion.p
          initial={{ opacity: 0, y: -5, height: 0 }}
          animate={{ opacity: 1, y: 0, height: "auto" }}
          exit={{ opacity: 0, y: -5, height: 0 }}
          className={errorClass}
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

const SecuritySettings = () => {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showSecurity, setShowSecurity] = useState(false);
  const [twoStep, setTwoStep] = useState(false);

  const { mutate: changePassword, isPending: passwordLoading } =
    useChangePassword();

  const {
    data,
    isLoading: securityLoading,
    isError: securityError,
  } = useSecurityInfo();

  const { mutate: editSecurity, isPending: securityLoadingSave } =
    useEditSecurity();

  const passwordFormik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
    },
    validationSchema: Yup.object({
      currentPassword: Yup.string().required("رمز عبور فعلی را وارد کنید"),
      newPassword: Yup.string()
        .required("رمز عبور جدید را وارد کنید")
        .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد")
        .notOneOf(
          [Yup.ref("currentPassword")],
          "رمز عبور جدید باید متفاوت باشد",
        ),
    }),
    onSubmit: (values, { resetForm }) => {
      changePassword(
        {
          oldPassword: values.currentPassword,
          newPassword: values.newPassword,
        },
        {
          onSuccess: () => {
            resetForm();
            setShowCurrent(false);
            setShowNew(false);
            toast.success("رمز عبور با موفقیت تغییر کرد");
          },
          onError: () => toast.error("تغییر رمز عبور انجام نشد"),
        },
      );
    },
  });

  const securityFormik = useFormik({
    initialValues: {
      securityPassword: "",
      twoStep: false,
    },
    validationSchema: Yup.object({
      securityPassword: Yup.string().when("twoStep", {
        is: true,
        then: (schema) => schema.required("رمز عبور را وارد کنید"),
        otherwise: (schema) => schema.notRequired(),
      }),
    }),
    onSubmit: (values) => {
      editSecurity(
        {
          twoStepAuth: values.twoStep,
          recoveryEmail: data?.recoveryEmail ?? "",
          telegramUsername: data?.userTelegrams ?? "",
        },
        {
          onSuccess: (response) => {
            if (response?.success && !response?.message?.includes("اشتباه")) {
              toast.success("تنظیمات امنیتی ذخیره شد");
              securityFormik.setFieldValue("securityPassword", "");
              setShowSecurity(false);
            } else {
              toast.error(response?.message || "ذخیره تنظیمات انجام نشد");
            }
          },
          onError: () => toast.error("ذخیره تنظیمات انجام نشد"),
        },
      );
    },
  });

  useEffect(() => {
    if (data) {
      const enabled = Boolean(data.twoStepAuth);
      setTwoStep(enabled);
      securityFormik.setValues({
        securityPassword: "",
        twoStep: enabled,
      });
    }
  }, [data]);

  const handleTwoStep = () => {
    const nextValue = !twoStep;

    setTwoStep(nextValue);
    securityFormik.setFieldValue("twoStep", nextValue);
    securityFormik.setFieldValue("securityPassword", "");
    securityFormik.setFieldTouched("securityPassword", false);
    setShowSecurity(false);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="w-full min-w-0 rounded-2xl bg-[#F3F4F6] px-5 py-6 max-sm:rounded-xl max-sm:px-3.5 max-sm:py-4 dark:bg-[#283046] md:px-7"
      dir="rtl"
    >
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 max-sm:mb-5"
      >
        <h2 className="text-lg max-sm:text-base font-bold text-gray-800 dark:text-white">
          تنظیمات امنیتی
        </h2>
        <p className="mt-1 text-sm max-sm:text-xs text-gray-500 dark:text-gray-400">
          مدیریت رمز عبور و امنیت حساب کاربری
        </p>
      </motion.div>

      <motion.form
        onSubmit={passwordFormik.handleSubmit}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="space-y-5 max-sm:space-y-4"
      >
        <div className="mb-5 max-sm:mb-3 flex items-center gap-2">
          <LockKeyhole size={19} className="shrink-0 text-[#008C78]" />
          <h3 className="text-sm max-sm:text-[13px] font-bold text-gray-700 dark:text-gray-200">
            تغییر رمز عبور
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 max-sm:gap-3 md:grid-cols-2">
          <PasswordField
            label="رمز عبور فعلی"
            name="currentPassword"
            value={passwordFormik.values.currentPassword}
            onChange={passwordFormik.handleChange}
            onBlur={passwordFormik.handleBlur}
            error={passwordFormik.errors.currentPassword}
            touched={passwordFormik.touched.currentPassword}
            visible={showCurrent}
            onToggle={() => setShowCurrent((prev) => !prev)}
            placeholder="رمز عبور فعلی"
          />

          <PasswordField
            label="رمز عبور جدید"
            name="newPassword"
            value={passwordFormik.values.newPassword}
            onChange={passwordFormik.handleChange}
            onBlur={passwordFormik.handleBlur}
            error={passwordFormik.errors.newPassword}
            touched={passwordFormik.touched.newPassword}
            visible={showNew}
            onToggle={() => setShowNew((prev) => !prev)}
            placeholder="رمز عبور جدید"
          />
        </div>

        <motion.button
          type="submit"
          disabled={passwordLoading}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="h-10 max-sm:h-10 min-w-32 max-sm:w-full rounded-xl bg-[#008C78] px-6 text-sm max-sm:text-xs font-semibold text-white shadow-md shadow-[#008C78]/15 transition-colors hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {passwordLoading ? "در حال ذخیره..." : "تغییر رمز عبور"}
        </motion.button>
      </motion.form>

      <div className="my-9 max-sm:my-6 h-px w-full bg-gray-200 dark:bg-[#3b4253]" />

      <motion.form
        onSubmit={securityFormik.handleSubmit}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="space-y-6 max-sm:space-y-4"
      >
        <div className="flex items-center gap-2">
          <ShieldCheck size={20} className="shrink-0 text-[#008C78]" />
          <h3 className="text-sm max-sm:text-[13px] font-bold text-gray-700 dark:text-gray-200">
            تأیید هویت دو مرحله‌ای
          </h3>
        </div>

        {securityLoading ? (
          <div className="h-28 max-sm:h-24 animate-pulse rounded-2xl bg-gray-200 dark:bg-[#202637]" />
        ) : securityError ? (
          <p className="text-sm max-sm:text-xs text-red-500">
            دریافت اطلاعات امنیتی با خطا مواجه شد.
          </p>
        ) : (
          <>
            <motion.div
              layout
              className={`relative overflow-hidden rounded-2xl max-sm:rounded-xl border p-4 max-sm:p-3.5 transition-colors duration-300 ${
                twoStep
                  ? "border-[#008C78]/40 bg-[#008C78]/[0.07]"
                  : "border-gray-200 bg-white/60 dark:border-[#3b4253] dark:bg-[#202637]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm max-sm:text-[13px] font-semibold text-gray-800 dark:text-gray-100">
                    ورود دو مرحله‌ای
                  </p>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={twoStep ? "enabled" : "disabled"}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="mt-1 text-xs max-sm:text-[10px] leading-6 text-gray-500 dark:text-gray-400"
                    >
                      {twoStep
                        ? "حساب شما با تأیید دو مرحله‌ای محافظت می‌شود."
                        : "برای امنیت بیشتر حساب خود، این قابلیت را فعال کنید."}
                    </motion.p>
                  </AnimatePresence>
                </div>

                <motion.button
                  type="button"
                  role="switch"
                  aria-checked={twoStep}
                  onClick={handleTwoStep}
                  whileTap={{ scale: 0.94 }}
                  className={`relative flex h-10 max-sm:h-9 w-[76px] max-sm:w-[68px] shrink-0 items-center rounded-full p-1 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#008C78]/20 ${
                    twoStep ? "bg-[#008C78]" : "bg-gray-300 dark:bg-[#465064]"
                  }`}
                >
                  <motion.span
                    layout
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 32,
                    }}
                    className={`absolute top-1 flex h-8 max-sm:h-7 w-8 max-sm:w-7 items-center justify-center rounded-full bg-white shadow-md ${
                      twoStep ? "right-1" : "right-[40px] max-sm:right-[36px]"
                    }`}
                  >
                    <motion.span
                      animate={{
                        rotate: twoStep ? 0 : -35,
                        scale: twoStep ? 1 : 0.9,
                      }}
                      transition={{ duration: 0.25 }}
                    >
                      <ShieldCheck
                        size={16}
                        className={twoStep ? "text-[#008C78]" : "text-gray-400"}
                      />
                    </motion.span>
                  </motion.span>

                  <span
                    className={`absolute left-3 max-sm:left-2.5 text-[10px] font-bold text-white transition-opacity duration-200 ${
                      twoStep ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    روشن
                  </span>

                  <span
                    className={`absolute right-3 max-sm:right-2.5 text-[10px] font-bold text-white transition-opacity duration-200 ${
                      twoStep ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    خاموش
                  </span>
                </motion.button>
              </div>

              <AnimatePresence>
                {twoStep && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: -8 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 max-sm:mt-3 border-t border-[#008C78]/15 pt-4 max-sm:pt-3">
                      <PasswordField
                        label="رمز عبور برای تأیید"
                        name="securityPassword"
                        value={securityFormik.values.securityPassword}
                        onChange={securityFormik.handleChange}
                        onBlur={securityFormik.handleBlur}
                        error={securityFormik.errors.securityPassword}
                        touched={securityFormik.touched.securityPassword}
                        visible={showSecurity}
                        onToggle={() => setShowSecurity((prev) => !prev)}
                        placeholder="رمز عبور حساب خود را وارد کنید"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            <motion.button
              type="submit"
              disabled={securityLoadingSave}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="h-10 max-sm:h-10 min-w-32 max-sm:w-full rounded-xl bg-[#008C78] px-6 text-sm max-sm:text-xs font-semibold text-white shadow-md shadow-[#008C78]/15 transition-colors hover:bg-[#007565] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {securityLoadingSave ? "در حال ذخیره..." : "ذخیره تنظیمات"}
            </motion.button>
          </>
        )}
      </motion.form>
    </motion.section>
  );
};

export default SecuritySettings;

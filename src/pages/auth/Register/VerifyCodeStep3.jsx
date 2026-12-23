import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";

import useRegister from "../../../hooks/auth/useRegister";
import verify3Image from "../../../assets/Images/Auth/rejister-3.png";

const registerSchema = Yup.object({
  phoneNumber: Yup.string()
    .required("شماره موبایل الزامی است.")
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست."),

  password: Yup.string()
    .required("رمز عبور الزامی است.")
    .min(8, "رمز عبور باید حداقل ۸ کاراکتر باشد."),

  confirmPassword: Yup.string()
    .required("تکرار رمز عبور الزامی است.")
    .oneOf([Yup.ref("password")], "رمزهای عبور یکسان نیستند."),
});

function VerifyCodeStep3() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const registerMutation = useRegister();

  const formik = useFormik({
    initialValues: {
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },

    validationSchema: registerSchema,

    onSubmit: async (values) => {
      if (!email) {
        toast.error(
          "ایمیل پیدا نشد؛ لطفاً مراحل ثبت‌نام را دوباره انجام دهید.",
        );
        return;
      }

      try {
        const result = await registerMutation.mutateAsync({
          gmail: email,
          phoneNumber: values.phoneNumber.trim(),
          password: values.password,
        });

        if (result.data.success) {
          toast.success("ثبت‌نام با موفقیت انجام شد.");
          navigate("/login");
        } else {
          toast.error(result.data.message || "ثبت‌نام انجام نشد.");
        }
      } catch (error) {
        toast.error("ثبت‌نام ناموفق بود.", {
          description:
            error.response?.data?.message ||
            error.response?.data?.errors?.[0]?.msg ||
            "ارتباط با سرور برقرار نشد. دوباره تلاش کنید.",
        });
      }
    },
  });

  return (
    <AuthLayout image={verify3Image}>
      <div dir="rtl" className="mx-auto w-full max-w-[400px]">
        {/* بازگشت */}
        <button
          type="button"
          onClick={() => navigate("/register/step2", { state: { email } })}
          className="
            mb-5 flex items-center gap-2
            text-xs font-bold text-[#006B85]
            transition-colors hover:text-[#009E89]
            sm:mb-8 sm:text-sm
            dark:text-[#24C6AE]
          "
        >
          <span>←</span>
          بازگشت
        </button>

        {/* عنوان */}
        <h1
          className="
          text-center text-xl font-extrabold
          text-[#009E89] sm:text-2xl
        "
        >
          تکمیل اطلاعات
        </h1>

        <p
          className="
          mt-2 text-center text-xs
          leading-6 text-[#353535]
          sm:mt-3 sm:text-sm
          dark:text-gray-300
        "
        >
          اطلاعات حساب کاربری خود را وارد کنید.
        </p>

        {/* ایمیل */}
        <div
          className="
          mt-3 flex flex-wrap items-center
          justify-center gap-1 text-xs
          sm:mt-4 sm:text-sm
        "
        >
          <span className="text-[#353535] dark:text-gray-300">
            ایمیل تأییدشده:
          </span>

          <span
            className="
              break-all font-medium
              text-[#009E89] dark:text-[#24C6AE]
            "
            dir="ltr"
          >
            {email || "یافت نشد"}
          </span>
        </div>

        <form onSubmit={formik.handleSubmit}>
          {/* شماره موبایل */}
          <div className="mt-5 sm:mt-6">
            <FormInput
              placeholder="شماره موبایل"
              type="tel"
              name="phoneNumber"
              value={formik.values.phoneNumber}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.touched.phoneNumber && formik.errors.phoneNumber,
              )}
            />

            {formik.touched.phoneNumber && formik.errors.phoneNumber && (
              <p className="mt-1 text-xs text-red-500">
                {formik.errors.phoneNumber}
              </p>
            )}
          </div>

          {/* رمز عبور */}
          <div className="mt-4 sm:mt-5">
            <FormInput
              placeholder="رمز عبور"
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.password && formik.errors.password)}
            />

            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-xs text-red-500">
                {formik.errors.password}
              </p>
            )}
          </div>

          {/* تکرار رمز عبور */}
          <div className="mt-4 sm:mt-5">
            <FormInput
              placeholder="تکرار رمز عبور"
              type="password"
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.touched.confirmPassword && formik.errors.confirmPassword,
              )}
            />

            {formik.touched.confirmPassword &&
              formik.errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-500">
                  {formik.errors.confirmPassword}
                </p>
              )}
          </div>

          {/* ثبت نام */}
          <div className="mt-5 sm:mt-6">
            <AuthButton type="submit" disabled={registerMutation.isPending}>
              {registerMutation.isPending ? "در حال ثبت‌نام..." : "ثبت نام"}
            </AuthButton>
          </div>
        </form>

        {/* ورود */}
        <div
          className="
          mt-4 flex flex-wrap items-center
          justify-center gap-1 text-xs
          sm:mt-5 sm:text-sm
        "
        >
          <span className="text-[#353535] dark:text-gray-300">
            حساب کاربری دارید؟
          </span>

          <button
            type="button"
            onClick={() => navigate("/login")}
            className="font-bold text-[#009E89] dark:text-[#24C6AE]"
          >
            وارد شوید
          </button>
        </div>
      </div>
    </AuthLayout>
  );
}

export default VerifyCodeStep3;

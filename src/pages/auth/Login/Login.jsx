import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";
import Loading from "../../../Components/auth/Loading";
import NotFound from "../../../Components/auth/NotFound";
import useLogin from "../../../hooks/auth/useLogin";

import loginImage from "../../../assets/Images/Auth/login-image.png";

const loginSchema = Yup.object({
  email: Yup.string()
    .required("ایمیل یا شماره موبایل الزامی است.")
    .test(
      "email-or-phone",
      "ایمیل یا شماره موبایل معتبر نیست.",
      (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value || "") ||
        /^09\d{9}$/.test(value || ""),
    ),

  password: Yup.string().required("رمز عبور الزامی است."),
});

const Login = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const navigate = useNavigate();
  const loginMutation = useLogin();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },

    validationSchema: loginSchema,

    onSubmit: async (values) => {
      try {
        const response = await loginMutation.mutateAsync({
          phoneOrGmail: values.email.trim(),
          password: values.password,
          rememberMe,
        });

        if (response.data?.success) {
          const token = response.data.token;

          if (!token) {
            toast.error("توکن ورود دریافت نشد.");
            return;
          }

          localStorage.setItem("token", token);
          localStorage.setItem("isLoggedIn", "true");

          window.dispatchEvent(new Event("auth-change"));

          toast.success("با موفقیت وارد حساب کاربری شدید.");
          navigate("/");
        } else {
          toast.error(
            response.data?.message || "ورود ناموفق بود. اطلاعات را بررسی کنید.",
          );
        }
      } catch (err) {
        toast.error("ورود انجام نشد.", {
          description:
            err.response?.data?.message || "اطلاعات واردشده را بررسی کنید.",
        });
      }
    },
  });

  const goToPage = (path) => {
    setLoading(true);
    setError(false);

    setTimeout(() => {
      if (!navigator.onLine) {
        setLoading(false);
        setError(true);
        return;
      }

      setLoading(false);
      navigate(path);
    }, 1500);
  };

  if (error) return <NotFound />;
  if (loading) return <Loading />;

  return (
    <AuthLayout image={loginImage}>
      <div
        dir="rtl"
        className="
          mx-auto w-full max-w-[420px] min-w-0
          px-1
          sm:px-2
          md:max-w-[440px]
          lg:max-w-[460px]
        "
      >
        <button
          type="button"
          onClick={() => goToPage("/")}
          className="
            mb-6 flex w-fit items-center justify-start gap-2
            rounded-xl py-2 text-[#006B85]
            transition-all duration-200 hover:gap-3
            sm:mb-8
          "
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3 3 10v10a1 1 0 0 0 1 1h6v-6h4v6h6a1 1 0 0 0 1-1V10l-9-7Z" />
          </svg>
          <span className="text-sm font-bold">صفحه اصلی</span>
        </button>

        <div className="mb-6 sm:mb-8">
          <h1 className="text-xl font-extrabold leading-relaxed text-[#009E89] sm:text-2xl">
            ورود به حساب کاربری
          </h1>
          <p className="mt-1 text-xs leading-6 text-gray-500 sm:text-sm">
            برای ادامه، اطلاعات حساب کاربری خود را وارد کنید.
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="w-full">
          <div className="min-w-0">
            <FormInput
              placeholder="ایمیل یا شماره تماس"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.email && formik.errors.email)}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
                </svg>
              }
            />

            {formik.touched.email && formik.errors.email && (
              <p className="mt-1.5 text-xs leading-5 text-red-500">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div className="mt-6 min-w-0 sm:mt-7">
            <FormInput
              placeholder="رمز عبور"
              type="password"
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(formik.touched.password && formik.errors.password)}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2Zm-7-2a2 2 0 0 1 4 0v2h-4V6Zm7 12H7v-8h10v8Z" />
                </svg>
              }
            />

            {formik.touched.password && formik.errors.password && (
              <p className="mt-1.5 text-xs leading-5 text-red-500">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div
            className="
            mt-4 flex flex-wrap items-center justify-between
            gap-x-3 gap-y-3
            sm:mt-5
          "
          >
            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#353535] sm:text-sm">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="peer hidden"
              />
              <span
                className="
                flex h-5 w-5 shrink-0 items-center justify-center
                rounded-md border-2 border-[#009E89]
                transition-colors duration-200
                peer-checked:bg-[#009E89]
                sm:h-6 sm:w-6 sm:rounded-[8px]
              "
              >
                {rememberMe && (
                  <span className="text-base font-bold text-white sm:text-xl">
                    ✓
                  </span>
                )}
              </span>
              مرا به خاطر بسپار
            </label>

            <button
              type="button"
              onClick={() => goToPage("/reset-password")}
              className="
                text-xs font-medium text-[#009E89]
                transition-colors hover:text-[#006B85]
                sm:text-sm
              "
            >
              فراموشی رمز عبور
            </button>
          </div>

          <div className="mt-6 sm:mt-8">
            <AuthButton type="submit" disabled={loginMutation.isPending}>
              {loginMutation.isPending
                ? "در حال ورود..."
                : "ورود به حساب کاربری"}
            </AuthButton>
          </div>
        </form>

        <div
          className="
          mt-5 flex flex-wrap items-center justify-center
          gap-1 text-center text-xs sm:mt-6 sm:text-sm
        "
        >
          <span className="text-[#353535]">حساب کاربری ندارید؟</span>

          <button
            type="button"
            onClick={() => goToPage("/register")}
            className="
              font-bold text-[#009E89]
              transition-colors hover:text-[#006B85]
            "
          >
            ثبت نام
          </button>
        </div>
      </div>
    </AuthLayout>
  );
};

export default Login;

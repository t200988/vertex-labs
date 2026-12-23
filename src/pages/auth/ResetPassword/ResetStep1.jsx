import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";

import useForgetPassword from "../../../hooks/auth/useForgetPassword";
import reset1Image from "../../../assets/Images/Auth/reset-1.png";

const resetSchema = Yup.object({
  email: Yup.string()
    .required("ایمیل الزامی است.")
    .email("فرمت ایمیل معتبر نیست."),
});

function ResetStep1() {
  const navigate = useNavigate();
  const forgetPasswordMutation = useForgetPassword();

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: resetSchema,

    onSubmit: async (values) => {
      const trimmedEmail = values.email.trim();

      try {
        const result = await forgetPasswordMutation.mutateAsync({
          email: trimmedEmail,
          baseUrl: `${window.location.origin}/reset-password/step2`,
        });

        if (result.data.success) {
          toast.success("درخواست بازیابی رمز عبور ارسال شد.");

          navigate("/reset-password/step2", {
            state: { email: trimmedEmail },
          });
        } else {
          toast.error(result.data.message || "ارسال درخواست ناموفق بود.");
        }
      } catch (error) {
        toast.error(
          error.response?.data?.message ||
            error.response?.data?.errors?.[0]?.msg ||
            "ارسال درخواست انجام نشد. دوباره تلاش کنید.",
        );
      }
    },
  });

  return (
    <AuthLayout image={reset1Image}>
      <div
        dir="rtl"
        className="mx-auto flex h-full w-full max-w-[400px] flex-col"
      >
        {/* بازگشت */}
        <div className="mt-5 flex w-full justify-start sm:mt-10 lg:mt-15">
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="
              flex items-center gap-2 text-xs font-bold
              text-[#006B85] transition-colors hover:text-[#009E89]
              sm:text-sm dark:text-[#24C6AE]
            "
          >
            <span>بازگشت</span>
            <span>←</span>
          </button>
        </div>

        {/* عنوان و توضیحات */}
        <div className="mt-8 text-center sm:mt-10 lg:mt-12.5">
          <h1 className="text-xl font-bold leading-8 text-[#009E89] sm:text-2xl">
            فراموشی رمز عبور
          </h1>

          <p className="mt-4 text-xs leading-6 text-[#353535] sm:mt-6 sm:text-sm dark:text-gray-300">
            ایمیل خود را برای تغییر رمز درخواست وارد کنید
          </p>
        </div>

        <form onSubmit={formik.handleSubmit}>
          {/* ورودی ایمیل */}
          <div className="mt-6 w-full sm:mt-8">
            <FormInput
              placeholder="ایمیل خود را وارد کنید"
              name="email"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              error={Boolean(
                formik.errors.email &&
                (formik.touched.email || formik.submitCount > 0),
              )}
              icon={
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              }
            />

            {formik.touched.email && formik.errors.email && (
              <p className="mt-1.5 text-xs text-red-500 sm:mt-2">
                {formik.errors.email}
              </p>
            )}
          </div>

          {/* دکمه ارسال درخواست */}
          <div className="mt-4 w-full sm:mt-5">
            <AuthButton
              type="submit"
              disabled={forgetPasswordMutation.isPending}
            >
              {forgetPasswordMutation.isPending
                ? "در حال ارسال..."
                : "ارسال درخواست"}
            </AuthButton>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}

export default ResetStep1;

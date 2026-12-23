import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import FormInput from "../../../Components/auth/FormInput";
import AuthButton from "../../../Components/auth/AuthButton";

import useSendVerifyMessage from "../../../hooks/auth/useSendVerifyMessage";

import verify1Image from "../../../assets/Images/Auth/rejister-1.png";

const verifyEmailSchema = Yup.object({
  email: Yup.string()
    .trim()
    .required("وارد کردن ایمیل الزامی است.")
    .email("فرمت ایمیل معتبر نیست."),
});

function VerifyCodeStep1() {
  const navigate = useNavigate();
  const sendVerifyMutation = useSendVerifyMessage();

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    validationSchema: verifyEmailSchema,

    onSubmit: async (values) => {
      const trimmedEmail = values.email.trim();

      try {
        const result = await sendVerifyMutation.mutateAsync({
          gmail: trimmedEmail,
        });

        if (result.data.success) {
          toast.success("کد تأیید ارسال شد.", {
            description: "ایمیل خود را بررسی کنید.",
          });

          navigate("/register/step2", {
            state: { email: trimmedEmail },
          });
        } else {
          toast.error("ارسال کد تأیید ناموفق بود.", {
            description: result.data.message || "لطفاً دوباره تلاش کنید.",
          });
        }
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ارسال کد انجام نشد.", {
          description:
            error.response?.data?.message || "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });

  return (
    <AuthLayout image={verify1Image}>
      <form
        onSubmit={formik.handleSubmit}
        dir="rtl"
        className="mx-auto w-full max-w-[400px]"
      >
        {/* بازگشت */}
        <button
          type="button"
          onClick={() => navigate("/login")}
          className="
            mb-6 flex items-center gap-2
            text-xs font-bold text-[#006B85]
            transition-colors hover:text-[#009E89]
            sm:mb-10 sm:text-sm
            dark:text-[#24C6AE]
          "
        >
          <span>←</span>
          بازگشت
        </button>

        {/* عنوان */}
        <div className="text-center">
          <h1
            className="
            text-xl font-extrabold text-[#009E89]
            sm:text-2xl
          "
          >
            ایجاد حساب کاربری
          </h1>

          <p
            className="
            mx-auto mt-2 max-w-[300px]
            text-xs leading-6 text-[#353535]
            sm:mt-3 sm:max-w-none sm:text-sm
            dark:text-gray-300
          "
          >
            ایمیل خود را برای ایجاد حساب کاربری وارد کنید
          </p>
        </div>

        {/* ایمیل */}
        <div className="mt-6 sm:mt-8">
          <FormInput
            name="email"
            placeholder="ایمیل خود را وارد کنید"
            type="email"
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
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
              </svg>
            }
          />

          {formik.touched.email && formik.errors.email && (
            <p className="mt-2 text-xs text-red-500 sm:text-sm">
              {formik.errors.email}
            </p>
          )}
        </div>

        {/* ارسال کد */}
        <div className="mt-5 sm:mt-6">
          <AuthButton type="submit" disabled={sendVerifyMutation.isPending}>
            {sendVerifyMutation.isPending
              ? "در حال ارسال..."
              : "ارسال کد تأیید به ایمیل"}
          </AuthButton>
        </div>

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
            className="
              font-bold text-[#009E89]
              hover:text-[#006B85]
              dark:text-[#24C6AE]
            "
          >
            وارد شوید
          </button>
        </div>
      </form>
    </AuthLayout>
  );
}

export default VerifyCodeStep1;

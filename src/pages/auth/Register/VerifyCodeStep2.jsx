import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";

import AuthLayout from "../../../Components/auth/AuthLayout";
import AuthButton from "../../../Components/auth/AuthButton";

import useVerifyMessage from "../../../hooks/auth/useVerifyMessage";
import useSendVerifyMessage from "../../../hooks/auth/useSendVerifyMessage";

import verify2Image from "../../../assets/Images/Auth/rejister-2.png";

const verifyCodeSchema = Yup.object({
  code: Yup.string()
    .required("کد تأیید را وارد کنید.")
    .matches(/^\d{6}$/, "کد تأیید باید ۶ رقم باشد."),
});

function VerifyCodeStep2() {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const verifyMutation = useVerifyMessage();
  const resendMutation = useSendVerifyMessage();

  const formik = useFormik({
    initialValues: {
      code: "",
    },

    validationSchema: verifyCodeSchema,

    onSubmit: async (values) => {
      if (!email) {
        toast.error("ایمیل پیدا نشد.", {
          description: "لطفاً دوباره ثبت‌نام را شروع کنید.",
        });
        return;
      }

      try {
        const result = await verifyMutation.mutateAsync({
          gmail: email,
          verifyCode: values.code,
        });

        if (result.data.success) {
          toast.success("ایمیل با موفقیت تأیید شد.");
          navigate("/register/step3", {
            state: { email },
          });
        } else {
          toast.error("کد تأیید صحیح نیست.", {
            description: result.data.message || "دوباره تلاش کنید.",
          });
        }
      } catch (error) {
        toast.error("بررسی کد تأیید ناموفق بود.", {
          description:
            error.response?.data?.message ||
            error.response?.data?.errors?.[0]?.msg ||
            "دوباره تلاش کنید.",
        });
      }
    },
  });

  const [code, setCode] = useState(["", "", "", "", "", ""]);

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    formik.setFieldValue("code", newCode.join(""));
    formik.setFieldTouched("code", true, false);

    if (value !== "" && index < code.length - 1) {
      document.getElementById(`register-code-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && code[index] !== "") {
      const newCode = [...code];
      newCode[index] = "";
      setCode(newCode);
      formik.setFieldValue("code", newCode.join(""));
    }

    if (e.key === "Backspace" && code[index] === "" && index > 0) {
      document.getElementById(`register-code-${index - 1}`)?.focus();

      const newCode = [...code];
      newCode[index - 1] = "";
      setCode(newCode);
      formik.setFieldValue("code", newCode.join(""));
    }
  };

  async function handleResendCode() {
    if (!email) {
      toast.error("ایمیل پیدا نشد.", {
        description: "به مرحله اول برگردید.",
      });
      return;
    }

    try {
      const result = await resendMutation.mutateAsync({
        gmail: email,
      });

      if (result.data.success) {
        setCode(["", "", "", "", "", ""]);
        formik.resetForm();

        toast.success("کد تأیید دوباره ارسال شد.", {
          description: result.data.message || "ایمیل خود را بررسی کنید.",
        });
      } else {
        toast.error("ارسال مجدد کد ناموفق بود.", {
          description: result.data.message || "دوباره تلاش کنید.",
        });
      }
    } catch (error) {
      toast.error("ارسال مجدد کد انجام نشد.", {
        description:
          error.response?.data?.message ||
          error.response?.data?.errors?.[0]?.msg ||
          "دوباره تلاش کنید.",
      });
    }
  }

  return (
    <AuthLayout image={verify2Image}>
      <div dir="rtl" className="mx-auto w-full max-w-[400px]">
        {/* بازگشت */}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="
            mb-6 flex items-center gap-2
            text-xs font-bold text-[#006B85]
            transition-colors hover:text-[#009E89]
            sm:mb-8 sm:text-sm
            dark:text-[#24C6AE]
          "
        >
          <span>←</span>
          بازگشت
        </button>

        <form onSubmit={formik.handleSubmit}>
          {/* عنوان */}
          <h1
            className="
            text-center text-xl font-extrabold
            text-[#009E89] sm:text-2xl
          "
          >
            تأیید ایمیل
          </h1>

          <p
            className="
            mx-auto mt-3 max-w-[320px]
            text-center text-xs leading-7
            text-[#353535] sm:max-w-none sm:text-sm
            dark:text-gray-300
          "
          >
            کد ارسال‌شده به ایمیل
            <span className="mx-1 font-bold text-[#009E89] dark:text-[#24C6AE] break-all">
              {email || "شما"}
            </span>
            را وارد کنید.
          </p>

          {/* ورودی کد */}
          <div
            dir="ltr"
            className="
              mt-7 flex w-full items-center
              justify-center gap-2
              min-[380px]:gap-3 sm:mt-8 sm:gap-3
            "
          >
            {code.map((digit, index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                id={`register-code-${index}`}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`
                  h-11 w-11 shrink-0 rounded-xl
                  border-2 text-center text-lg
                  font-bold outline-none transition-all
                  min-[380px]:h-12 min-[380px]:w-12
                  sm:h-13.75 sm:w-13.75 sm:text-xl
                  bg-[#F3F3F3] dark:bg-[#283046]
                  dark:text-white
                  ${
                    formik.errors.code && formik.submitCount > 0
                      ? "border-[#E53935] bg-[#FFF5F5] dark:bg-red-500/10"
                      : "border-transparent focus:border-[#009E89]"
                  }
                `}
                aria-label={`رقم ${index + 1} کد تأیید`}
              />
            ))}
          </div>

          {(formik.touched.code || formik.submitCount > 0) &&
            formik.errors.code && (
              <p className="mt-3 text-center text-xs text-red-500 sm:text-sm">
                {formik.errors.code}
              </p>
            )}

          {/* ارسال مجدد */}
          <div
            className="
            mt-5 flex flex-wrap items-center
            justify-center gap-1 text-xs
            sm:mt-6 sm:text-sm
          "
          >
            <span className="text-[#353535] dark:text-gray-300">
              هنوز کد را دریافت نکرده‌اید؟
            </span>

            <button
              type="button"
              onClick={handleResendCode}
              disabled={resendMutation.isPending}
              className="
                font-bold text-[#009E89]
                transition-colors hover:text-[#006B85]
                disabled:opacity-50
                dark:text-[#24C6AE]
              "
            >
              {resendMutation.isPending ? "در حال ارسال..." : "ارسال مجدد"}
            </button>
          </div>

          {/* تأیید */}
          <div className="mt-5 sm:mt-6">
            <AuthButton type="submit" disabled={verifyMutation.isPending}>
              {verifyMutation.isPending
                ? "در حال بررسی..."
                : "تأیید کد یکبار مصرف"}
            </AuthButton>
          </div>
        </form>
      </div>
    </AuthLayout>
  );
}

export default VerifyCodeStep2;

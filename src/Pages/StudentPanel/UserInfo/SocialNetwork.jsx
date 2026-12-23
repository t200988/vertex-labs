import { useEffect } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "sonner";
import { Mail, Send, Save, LoaderCircle } from "lucide-react";

import useProfileInfo from "../../../hooks/Dashboard/useProfileInfo";
import useUpdateProfileInfo from "../../../hooks/Dashboard/useUpdateProfileInfo";
import createProfileFormData from "../../../Utils/profileFormData";

const LinkedinIcon = ({ size = 16, className }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 10H5.67v8h2.67v-8Zm-1.33-4a1.55 1.55 0 1 0 0 3.1 1.55 1.55 0 0 0 0-3.1ZM18.33 13.42c0-2.41-1.29-3.53-3.01-3.53a2.6 2.6 0 0 0-2.34 1.29V10h-2.66v8h2.66v-4.37c0-1.15.22-2.26 1.64-2.26 1.4 0 1.42 1.31 1.42 2.33V18h2.66l-.37-4.58Z" />
  </svg>
);

const socialValidationSchema = Yup.object({
  email: Yup.string().email("فرمت ایمیل معتبر نیست."),

  telegram: Yup.string().matches(
    /^(@?[A-Za-z0-9_]{5,32}|(https?:\/\/)?(www\.)?t\.me\/[A-Za-z0-9_]{5,32}\/?)?$/,
    "لینک تلگرام معتبر نیست.",
  ),

  linkedin: Yup.string().matches(
    /^(https?:\/\/)?(www\.)?linkedin\.com\/in\/[A-Za-z0-9_-]+\/?$/,
    "لینک لینکدین معتبر نیست.",
  ),
});

const SocialNetwork = ({ birthDay }) => {
  const updateProfile = useUpdateProfileInfo();
  const { data } = useProfileInfo();

  const socialFormik = useFormik({
    initialValues: {
      email: "",
      telegram: "",
      linkedin: "",
    },

    validationSchema: socialValidationSchema,

    onSubmit: async (values) => {
      const formData = createProfileFormData(
        {
          LinkedinProfile: values.linkedin,
          TelegramLink: values.telegram,
        },
        birthDay,
      );

      try {
        await updateProfile.mutateAsync(formData);

        toast.success("اطلاعات با موفقیت ذخیره شد.", {
          description: "شبکه‌های اجتماعی شما به‌روزرسانی شدند.",
        });
      } catch (error) {
        console.error(error.response?.data || error.message);

        toast.error("ذخیره اطلاعات ناموفق بود.", {
          description: "لطفاً دوباره تلاش کنید.",
        });
      }
    },
  });

  useEffect(() => {
    if (data) {
      socialFormik.setValues({
        email: data.email ?? "",
        telegram: data.telegramLink ?? "",
        linkedin: data.linkedinProfile ?? "",
      });
    }
  }, [data]);

  const inputClass =
    "h-[42px] max-sm:h-10 w-full rounded-[13px] max-sm:rounded-xl border border-[#E8E8E8] bg-white px-3 pr-10 text-right text-[14px] max-sm:text-[12px] text-black outline-none transition-all duration-200 placeholder:text-[#929292] hover:border-[#cbd8d5] focus:border-[#008F7A] focus:ring-[3px] focus:ring-[#008F7A]/10";

  const labelClass =
    "mb-2 max-sm:mb-1.5 block text-[13px] max-sm:text-xs font-semibold text-[#333333]";

  const getError = (field) =>
    (socialFormik.touched[field] || socialFormik.submitCount > 0) &&
    socialFormik.errors[field];

  const fields = [
    {
      id: "email",
      label: "ایمیل",
      placeholder: "example@gmail.com",
      icon: Mail,
      type: "email",
      ltr: true,
    },
    {
      id: "telegram",
      label: "تلگرام",
      placeholder: "t.me/example",
      icon: Send,
      type: "text",
    },
    {
      id: "linkedin",
      label: "لینکدین",
      placeholder: "linkedin.com/in/example",
      icon: LinkedinIcon,
      type: "text",
      ltr: true,
    },
  ];

  return (
    <form
      dir="rtl"
      onSubmit={socialFormik.handleSubmit}
      className="mt-5 max-sm:mt-4 grid w-full min-w-0 grid-cols-1 gap-x-9 gap-y-6 max-sm:gap-y-4 overflow-x-hidden md:grid-cols-2"
    >
      {fields.map(({ id, label, placeholder, icon: Icon, type, ltr }) => (
        <div key={id} className="min-w-0">
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>

          <div className="group relative">
            <Icon
              size={16}
              strokeWidth={1.8}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AAA7] transition-colors duration-200 group-focus-within:text-[#008F7A]"
            />

            <input
              id={id}
              name={id}
              type={type}
              dir={ltr ? "ltr" : "rtl"}
              value={socialFormik.values[id]}
              onChange={socialFormik.handleChange}
              onBlur={socialFormik.handleBlur}
              placeholder={placeholder}
              className={`${inputClass} ${ltr ? "text-left" : ""} ${
                getError(id)
                  ? "border-red-400 focus:border-red-400 focus:ring-red-400/10"
                  : ""
              }`}
            />
          </div>

          {getError(id) && (
            <p className="mt-1.5 text-[11px] max-sm:text-[10px] text-red-500">
              {socialFormik.errors[id]}
            </p>
          )}
        </div>
      ))}

      <div className="flex items-end justify-start">
        <button
          type="submit"
          disabled={updateProfile.isPending}
          className="group flex h-[42px] max-sm:h-10 max-sm:w-full items-center justify-center gap-2 rounded-[13px] max-sm:rounded-xl bg-[#008F7A] px-5 text-[14px] max-sm:text-xs font-medium text-white shadow-[0_3px_9px_rgba(0,143,122,0.15)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#007866] hover:shadow-[0_5px_14px_rgba(0,143,122,0.2)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
        >
          {updateProfile.isPending ? (
            <>
              <LoaderCircle size={16} className="animate-spin" />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Save
                size={16}
                className="transition-transform duration-200 group-hover:scale-110"
              />
              ویرایش اطلاعات
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default SocialNetwork;

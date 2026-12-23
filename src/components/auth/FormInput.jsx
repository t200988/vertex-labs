import { TextField, Input } from "@heroui/react";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const FormInput = ({
  placeholder,
  name = "email",
  type = "text",
  icon,
  value,
  onChange,
  onBlur,
  error,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";

  return (
    <TextField className="w-full min-w-0">
      <div className="relative w-full">
        <Input
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          aria-label={placeholder}
          type={isPassword && !showPassword ? "password" : "text"}
          placeholder={placeholder}
          className={`
            h-[54px] w-full rounded-2xl
            px-5 pr-12
            text-[14px] font-medium
            outline-none ring-0
            transition-all duration-200
            focus:outline-none focus:ring-0
            focus-visible:outline-none focus-visible:ring-0

            bg-[#F4F7F7] text-gray-700
            placeholder:text-gray-400
            border border-transparent

            dark:bg-[#283046]
            dark:text-gray-100
            dark:placeholder:text-gray-500

            ${
              error
                ? `
                  border border-red-300 bg-red-50/70
                  dark:border-red-500/50 dark:bg-red-500/10
                `
                : `
                  focus:border-[#009E89]
                  focus:bg-white
                  focus:shadow-[0_0_0_3px_rgba(0,158,137,0.07)]

                  dark:focus:border-[#009E89]
                  dark:focus:bg-[#303a52]
                  dark:focus:shadow-[0_0_0_3px_rgba(0,158,137,0.12)]
                `
            }

            sm:h-[50px] sm:rounded-full sm:text-sm
          `}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"}
            className="
              absolute left-3 top-1/2 z-10
              flex h-10 w-10 -translate-y-1/2
              items-center justify-center rounded-xl
              text-gray-400
              transition-all duration-200
              hover:bg-[#009E89]/10 hover:text-[#009E89]
              active:scale-90
              dark:text-gray-400
              dark:hover:bg-[#009E89]/15
              dark:hover:text-[#24C6AE]
              sm:left-3
            "
          >
            {showPassword ? (
              <EyeOff size={19} strokeWidth={1.8} />
            ) : (
              <Eye size={19} strokeWidth={1.8} />
            )}
          </button>
        )}

        {icon && (
          <div
            className="
              pointer-events-none absolute right-4 top-1/2
              -translate-y-1/2
              text-gray-400
              dark:text-gray-500
            "
          >
            {icon}
          </div>
        )}
      </div>
    </TextField>
  );
};

export default FormInput;

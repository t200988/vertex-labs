import { Button } from "@heroui/react";

const AuthButton = ({ children, onClick, type = "button", disabled }) => {
  return (
    <Button
      type={type}
      isDisabled={disabled}
      onClick={onClick}
      className="
        mt-5 flex h-[54px] w-full
        items-center justify-center
        rounded-2xl
        bg-[#009E89]
        text-[15px] font-bold text-white
        shadow-[0_6px_18px_rgba(0,158,137,0.18)]
        transition-all duration-200
        hover:bg-[#008C78]
        hover:shadow-[0_8px_22px_rgba(0,158,137,0.25)]
        active:scale-[0.98]
        disabled:cursor-not-allowed
        disabled:opacity-60
        sm:mt-6 sm:h-[50px] sm:rounded-full
        sm:text-sm
      "
    >
      {children}
    </Button>
  );
};

export default AuthButton;

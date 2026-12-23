import ThemeToggle from "../../Components/Common/CircularThemeToggle";

function AuthLayout({ children, image }) {
  return (
    <div
      dir="rtl"
      className="
        flex min-h-screen w-full items-center justify-center
        overflow-x-hidden bg-[#F3F4F6]
        p-0 sm:p-4 lg:p-8
      "
    >
      <div
        className="
          relative flex min-h-screen w-full max-w-275 flex-col
          overflow-hidden bg-white
          shadow-none
          sm:min-h-0 sm:rounded-[28px] sm:shadow-[8px_10px_30px_rgba(0,0,0,0.10)]
          lg:rounded-[40px]
        "
      >
        <div className="absolute left-4 top-4 z-30 sm:left-6 sm:top-6">
          <ThemeToggle />
        </div>

        <div className="grid min-h-full flex-1 grid-cols-1 md:grid-cols-2">
          {/* موبایل */}
          <div
            className="
            flex flex-col items-center
            px-6 pb-8 pt-20
            sm:px-10 sm:pt-24
            md:hidden
          "
          >
            {/* <div className="
              mb-8 flex h-[68px] w-[68px] items-center justify-center
              rounded-[22px] bg-[#EFFFFC]
              shadow-[0_8px_25px_rgba(0,158,137,0.08)]
            ">
              <svg
                width="36"
                height="36"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#009E89"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3 3 10v10a1 1 0 0 0 1 1h6v-6h4v6h6a1 1 0 0 0 1-1V10l-9-7Z" />
              </svg>
            </div> */}

            <div className="mb-8 w-full text-center">
              <h2 className="text-xl font-extrabold text-[#006B85]">
                به دنیای یادگیری خوش آمدید!
              </h2>
              <p className="mt-2 text-xs leading-6 text-gray-500">
                مسیر رشد و پیشرفتت رو از همین‌جا شروع کن.
              </p>
            </div>

            <div className="w-full max-w-[440px] mt-10">{children}</div>
          </div>

          {/* دسکتاپ */}
          <div
            dir="rtl"
            className="
              order-1 hidden min-w-0 items-center justify-center
              px-8 py-12 md:order-1 md:flex
              lg:px-12
            "
          >
            <div className="w-full max-w-[460px]">{children}</div>
          </div>

          <div
            className="
            relative order-2 hidden min-h-[540px]
            rounded-[30px] bg-[#EFFFFC]
            md:block md:m-3 lg:m-4
          "
          >
            <div
              className="
              flex h-full flex-col items-center
              px-5 pb-8 pt-12 lg:px-8
            "
            >
              {image && (
                <img
                  src={image}
                  alt="تصویر صفحه"
                  className="
                    mt-4 h-[clamp(220px,28vw,360px)]
                    w-full object-contain
                  "
                />
              )}

              <h2 className="mt-5 text-center text-xl font-bold text-[#006B85]">
                به دنیای یادگیری خوش آمدید!
              </h2>

              <p
                className="
                mt-3 max-w-[440px] px-4 text-center
                text-xs leading-6 text-[#333333]
              "
              >
                با ورود به حساب کاربریتان، به محتوای آموزشی، دوره‌ها و ابزارهای
                پیشرفته دسترسی خواهید داشت. اولین قدم برای رشد و پیشرفت همیشه با
                شماست!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;

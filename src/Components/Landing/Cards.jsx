import { useState } from "react";

import pic1 from "../../assets/Images/Group 66.png";
import pic2 from "../../assets/Images/Group 65.png";
import pic3 from "../../assets/Images/Group 64.png";
import pic5 from "../../assets/Images/Group 59.png";

import { useScrollReveal } from "../../hooks/useScrollReveal";
import "./Cards.css";

const cards = [
  {
    image: pic1,
    alt: "آموزش های مدرن",
    title: "آموزش های مدرن",
    description:
      "تمامی آموزش ها بروز هستند و مدرن ترین مطالب را در کنار ما یاد میگیرید.",
  },
  {
    image: pic2,
    alt: "ساخت مسیر شغلی حرفه‌ای",
    title: "ساخت مسیر شغلی حرفه‌ای",
    description:
      "هدف ما این است که افراد پس از آموزش، آماده‌ی ورود به بازار کار شوند.",
  },
  {
    image: pic3,
    alt: "رشد و یادگیری مستمر",
    title: "ایجاد روحیه‌ی رشد و یادگیری مستمر",
    description:
      "تکنولوژی همیشه در حال تغییر است. ما باور داریم که یادگیری هیچ وقت متوقف نمی‌شود.",
  },
  {
    image: pic5,
    alt: "مهارت های حل مسئله",
    title: "پرورش مهارت‌های حل مسئله",
    description:
      "برنامه‌نویسی فقط نوشتن کد نیست؛ ما به دانشجویان خود تفکر منطقی و تحلیل چالش‌ها را آموزش می‌دهیم.",
  },
];

const FeatureCard = ({ card, index }) => {
  const reveal = useScrollReveal({
    delay: index * 100,
  });

  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const handlePointerMove = (event) => {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    setRotation({
      x: (0.5 - y) * 10,
      y: (x - 0.5) * 10,
    });
  };

  const resetRotation = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      ref={reveal.ref}
      style={reveal.style}
      className={`scroll-reveal h-full min-w-0 ${
        reveal.isVisible ? "is-visible" : ""
      }`}
    >
      <article
        className="feature-card h-full max-[639px]:!min-h-0 max-[639px]:!rounded-xl max-[639px]:!p-2"
        onPointerMove={handlePointerMove}
        onPointerLeave={resetRotation}
        style={{
          transform: `perspective(900px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
        }}
      >
        {/* Desktop */}
        <div className="feature-card-content max-[639px]:!hidden">
          <div className="feature-card-icon">
            <img src={card.image} alt={card.alt} />
          </div>

          <h3>{card.title}</h3>

          <p>{card.description}</p>
        </div>

        {/* Mobile */}
        <div className="hidden max-[639px]:flex max-[639px]:h-full max-[639px]:min-h-0 max-[639px]:items-center max-[639px]:gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#008C78]/10">
            <img
              src={card.image}
              alt={card.alt}
              className="h-8 w-8 object-contain"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
            <h3 className="line-clamp-2 text-right text-[11px] font-bold leading-[1.8] text-gray-800 dark:text-white">
              {card.title}
            </h3>

            <p className="line-clamp-2 text-right text-[10px] leading-[1.7] text-gray-500 dark:text-gray-400">
              {card.description}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

const Cards = () => {
  const titleReveal = useScrollReveal();

  return (
    <section
      className="feature-section w-full max-w-full overflow-hidden px-3 py-5 sm:px-5 sm:py-16"
      dir="rtl"
    >
      <div
        ref={titleReveal.ref}
        style={titleReveal.style}
        className={`scroll-reveal mx-auto mb-6 w-full max-w-4xl text-center sm:mb-16 ${
          titleReveal.isVisible ? "is-visible" : ""
        }`}
      >
        <h1 className="mb-1 text-[19px] font-bold leading-[1.8] text-[#008C78] sm:mb-4 sm:text-heading sm:leading-relaxed">
          با ما، در برنامه‌نویسی پیشتاز باشید
        </h1>

        <h2 className="text-[11px] font-normal leading-6 text-[#353535] dark:text-gray-300 sm:text-title sm:leading-relaxed">
          از مبتدی تا حرفه‌ای، همراه شما در مسیر برنامه‌نویسی
        </h2>
      </div>

      <div className="mx-auto grid w-full max-w-375 grid-cols-2 items-stretch gap-2 sm:gap-7 lg:grid-cols-4">
        {cards.map((card, index) => (
          <FeatureCard key={index} card={card} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Cards;

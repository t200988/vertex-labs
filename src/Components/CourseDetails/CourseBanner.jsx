import { motion } from "motion/react";

const CourseBanner = ({ image, title }) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
        scale: 0.96,
        filter: "blur(8px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
      }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mt-2 w-full overflow-hidden rounded-xl sm:mt-10 sm:rounded-2xl"
    >
      <style>{`
        @keyframes prismMove {
          0%, 100% {
            transform: translate(-20%, -15%) rotate(0deg) scale(1);
          }
          50% {
            transform: translate(20%, 15%) rotate(12deg) scale(1.3);
          }
        }

        @keyframes prismSweep {
          0% {
            transform: translateX(-150%) rotate(20deg);
            opacity: 0;
          }
          15% {
            opacity: 0.8;
          }
          55% {
            opacity: 0.5;
          }
          100% {
            transform: translateX(250%) rotate(20deg);
            opacity: 0;
          }
        }

        @keyframes prismPulse {
          0%, 100% {
            opacity: 0.25;
          }
          50% {
            opacity: 0.65;
          }
        }

        .prism-overlay {
          position: absolute;
          inset: 0;
          overflow: hidden;
          border-radius: inherit;
          pointer-events: none;
          z-index: 2;
        }

        .prism-overlay::before {
          content: "";
          position: absolute;
          inset: -60%;
          background: conic-gradient(
            from 0deg,
            transparent 0deg,
            rgba(0, 255, 210, 0.2) 65deg,
            transparent 120deg,
            rgba(0, 140, 120, 0.22) 190deg,
            transparent 250deg,
            rgba(255, 255, 255, 0.16) 310deg,
            transparent 360deg
          );
          filter: blur(35px);
          animation: prismMove 10s ease-in-out infinite;
        }

        .prism-sweep {
          position: absolute;
          top: -40%;
          left: 0;
          width: 30%;
          height: 180%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.12),
            rgba(0, 255, 210, 0.32),
            rgba(255, 255, 255, 0.18),
            transparent
          );
          filter: blur(13px);
          animation: prismSweep 7s ease-in-out infinite;
        }

        .prism-glow {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background:
            radial-gradient(
              circle at 15% 20%,
              rgba(0, 255, 210, 0.25),
              transparent 40%
            ),
            radial-gradient(
              circle at 85% 85%,
              rgba(0, 140, 120, 0.3),
              transparent 45%
            );
          mix-blend-mode: screen;
          animation: prismPulse 5s ease-in-out infinite;
        }

        .prism-border {
          position: absolute;
          inset: 0;
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: inherit;
          box-shadow:
            inset 0 0 35px rgba(0, 158, 137, 0.2),
            0 0 25px rgba(0, 158, 137, 0.12);
          pointer-events: none;
        }

        @media (max-width: 639px) {
          .prism-overlay::before {
            filter: blur(22px);
            opacity: 0.65;
          }

          .prism-sweep {
            filter: blur(8px);
          }

          .prism-glow {
            animation-duration: 7s;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .prism-overlay::before,
          .prism-sweep,
          .prism-glow {
            animation: none;
          }
        }
      `}</style>

      <img
        src={image}
        alt={title || "بنر دوره"}
        className="block h-[155px] w-full rounded-xl object-cover sm:h-auto sm:rounded-2xl"
      />

      <div className="prism-overlay">
        <div className="prism-glow" />
        <div className="prism-sweep" />
      </div>

      <div className="prism-border" />
    </motion.div>
  );
};

export default CourseBanner;

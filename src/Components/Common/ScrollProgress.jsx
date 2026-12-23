import { useEffect, useState } from "react";

const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;

    const updateProgress = () => {
      if (ticking) return;

      ticking = true;

      requestAnimationFrame(() => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;

        const value = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

        setProgress(Math.min(100, Math.max(0, value)));
        ticking = false;
      });
    };

    updateProgress();

    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div className="scroll-progress-container">
      <div className="scroll-progress-fill" style={{ width: `${progress}%` }}>
        <div className="scroll-progress-glow" />
        <div className="scroll-progress-dot" />
      </div>
    </div>
  );
};

export default ScrollProgress;

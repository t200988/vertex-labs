import { useState, useEffect } from "react";
import { flushSync } from "react-dom";
import { ThemeContext } from "./theme-context";

function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = (event) => {
    const root = document.documentElement;

    const isKeyboard = event?.detail === 0;
    const x = isKeyboard
      ? window.innerWidth / 2
      : (event?.clientX ?? window.innerWidth / 2);
    const y = isKeyboard
      ? window.innerHeight / 2
      : (event?.clientY ?? window.innerHeight / 2);

    const width = window.innerWidth;
    const height = window.innerHeight;

    const radius = Math.ceil(
      Math.max(
        Math.hypot(x, y),
        Math.hypot(width - x, y),
        Math.hypot(x, height - y),
        Math.hypot(width - x, height - y),
      ),
    );

    const nextTheme = !isDark;

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-radius", `${radius}px`);

    const updateTheme = () => {
      flushSync(() => {
        root.classList.toggle("dark", nextTheme);
        setIsDark(nextTheme);
        localStorage.setItem("theme", nextTheme ? "dark" : "light");
      });
    };

    if (
      document.startViewTransition &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      document.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
  };

  return (
    <ThemeContext.Provider value={{ isDark, setIsDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export { ThemeProvider };

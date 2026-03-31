"use client";

import { useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    if (typeof window === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });

  const toggleTheme = () => {
    const html = document.documentElement;

    if (dark) {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      setDark(false);
    } else {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      setDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className={`
        relative w-16 h-8 rounded-lg
        flex items-center
        border border-gray-300 dark:border-gray-700
        overflow-hidden
        transition-all duration-300
        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-blue-500
        focus-visible:ring-offset-2
        dark:focus-visible:ring-offset-black
        ${dark ? "shadow-blue-500/30 shadow-md" : ""}
      `}
    >
      {/* Active Background (half slider) */}
      <span
        className={`
          absolute top-0 left-0 h-full w-1/2
          bg-yellow-400 dark:bg-blue-600
          transition-transform duration-300
          ${dark ? "translate-x-full" : ""}
        `}
      />

      {/* Icons */}
      <span className="relative z-10 w-1/2 flex justify-center text-sm">
        ☀️
      </span>

      <span className="relative z-10 w-1/2 flex justify-center text-sm">
        🌙
      </span>
    </button>
  );
}
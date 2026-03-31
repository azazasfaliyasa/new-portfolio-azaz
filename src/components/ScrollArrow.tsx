"use client";

import { useEffect, useState } from "react";

export default function ScrollArrow() {
  const [direction, setDirection] = useState<"down" | "up">("down");
  const [visible, setVisible] = useState(false);
  const [opacity, setOpacity] = useState(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const max =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      // Direction logic
      if (scrollTop > max * 0.6) {
        setDirection("up");
      } else {
        setDirection("down");
      }

      // Show arrow
      setVisible(true);

      // Opacity increases slightly with scroll
      setOpacity(Math.min(0.9, 0.3 + scrollTop / max));

      // Hide after idle
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setVisible(false);
      }, 1200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    if (direction === "down") {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 
      transition-all duration-300 ease-out
      ${visible ? "opacity-100 scale-100" : "opacity-0 scale-75 pointer-events-none"}`}
      style={{ opacity }}
    >
      <div className="w-10 h-10 rounded-full 
        bg-white/30 dark:bg-white/10 
        backdrop-blur-md 
        border border-white/40 dark:border-white/20
        flex items-center justify-center shadow-md">

        <span className="text-xl font-bold text-black dark:text-white">
          {direction === "down" ? "↓" : "↑"}
        </span>

      </div>
    </button>
  );
}
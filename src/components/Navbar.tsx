"use client";

import { useState, useEffect, useRef } from "react";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const [scrollProgress, setScrollProgress] = useState(0);

  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const links = [
    { label: "Home", href: "hero" },
    { label: "Expertise", href: "expertise" },
    { label: "Tools", href: "tools" },
    { label: "Projects", href: "projects" },
    { label: "Contact", href: "contact" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    element.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setActive(id);
    setIsOpen(false);
  };

  // Active section observer
  useEffect(() => {
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { threshold: 0.6 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Sliding indicator effect
  useEffect(() => {
    const current = linkRefs.current[active];
    const indicator = indicatorRef.current;

    if (current && indicator) {
      const { offsetLeft, offsetWidth } = current;
      indicator.style.width = `${offsetWidth}px`;
      indicator.style.transform = `translateX(${offsetLeft}px)`;
    }
  }, [active]);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-0.75 z-50">
        <div
          className="h-full bg-blue-600 dark:bg-blue-400 transition-transform duration-150 origin-left"
          style={{ transform: `scaleX(${scrollProgress / 100})` }}
        />
      </div>

      <nav className="sticky top-0 z-40 backdrop-blur-lg bg-white/80 dark:bg-black/80 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-5">
          <h1 className="font-bold text-xl">Azaz Asfali Yasa</h1>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-8 relative">
            {links.map((link) => (
              <button
                key={link.href}
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                onClick={() => scrollToSection(link.href)}
                className="relative pb-1 transition-colors duration-200 text-gray-700 dark:text-gray-300 hover:text-blue-500"
              >
                {link.label}
              </button>
            ))}

            <div
              ref={indicatorRef}
              className="absolute bottom-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300"
            />

            <ThemeToggle />
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-3">
            <ThemeToggle />
            <button onClick={() => setIsOpen(!isOpen)} className="text-xl">
              ☰
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 flex flex-col items-center py-6 gap-6">
            {links.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-lg text-gray-700 dark:text-gray-300"
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
}
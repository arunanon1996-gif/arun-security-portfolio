"use client";

import { useEffect, useState } from "react";

const navItems = [
  {
    label: "Journey",
    href: "#journey",
  },

  {
    label: "Projects",
    href: "#projects",
  },

  {
    label: "Achievements",
    href: "#achievements",
  },

  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener(
      "scroll",
      handleScroll
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <header
      className={`
      fixed
      top-0
      left-0
      right-0
      z-50
      transition-all
      duration-300

      ${
        scrolled
          ? "backdrop-blur-xl bg-white/80 border-b border-slate-200"
          : "bg-transparent"
      }
      `}
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-5

        flex
        justify-between
        items-center
        "
      >
        <a
          href="#home"
          className="
          font-bold
          text-slate-900
          text-lg
          "
        >
          <div>
  <div className="font-bold text-slate-900">
    Arun Kumar
  </div>

  <div
    className="
    text-xs
    text-slate-500
    "
  >
    Product Security Engineer
  </div>
</div>
        </a>

        <nav
          className="
          hidden
          md:flex
          items-center
          gap-8
          "
        >
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
              text-slate-600
              hover:text-blue-600
              transition
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="resume/arun-kumar-resume.pdf"
		   target="_blank"
  rel="noopener noreferrer"
          className="
          px-5
          py-2
          rounded-xl

          bg-blue-600
          text-white

          hover:bg-blue-700

          transition
          "
        >
          Download CV
        </a>
      </div>
    </header>
  );
}
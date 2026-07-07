"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { DM_URL } from "@/lib/data";

const LINKS = [
  ["Programs", "#programs"],
  ["Journey", "#journey"],
  ["Free Taster", "#taster"],
  ["About", "#about"],
  ["Train", "#train"],
  ["Contact", "#contact"],
] as const;

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[70] transition-all duration-500 ${
        scrolled
          ? "bg-cream/75 py-3 shadow-[0_1px_0_0_var(--color-line)] backdrop-blur-xl"
          : "bg-transparent py-6"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <a href="#top" className="font-display text-xl font-bold tracking-tight">
          LKP<span className="text-cherry">.</span>FITNESS
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a
                href={href}
                className="group relative text-sm font-medium text-fog transition-colors hover:text-ink"
              >
                {label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-cherry transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
          <li>
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-cherry px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cherry/25 transition-all duration-300 hover:scale-[1.04] hover:shadow-xl hover:shadow-cherry/35"
            >
              Free Taster
            </a>
          </li>
        </ul>

        {/* mobile hamburger */}
        <button
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex size-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "translate-y-1 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-ink transition-transform duration-300 ${open ? "-translate-y-1 -rotate-45" : ""}`}
          />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-line bg-cream/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {LINKS.map(([label, href]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className="block py-2.5 font-display text-2xl font-semibold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router";

import { navItems, personalInfo } from "../../data/portfolio-data";
import { CloseIcon, DownloadIcon, MenuIcon } from "../ui/Icons";

const Navbar = () => {
  const { hash, pathname } = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(hash.replace("#", "") || "home");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMenuLinkRef = useRef<HTMLAnchorElement>(null);
  const visibleActiveSection = pathname === "/" ? activeSection : "";
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32 });

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) return;

    const sections = navItems
      .map((item) => document.getElementById(item.href.split("#")[1]))
      .filter((section): section is HTMLElement => Boolean(section));

    // A section is current when it crosses a thin band near the top third of the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-30% 0px -69% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;

    firstMenuLinkRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.span aria-hidden="true" style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-1 origin-left bg-clay" />
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full border border-ink/10 bg-cream/90 pl-3 pr-3 shadow-soft backdrop-blur">
        <a href="/#home" className="flex items-center gap-3 font-display font-extrabold" onClick={() => setIsOpen(false)}>
          <span className="grid size-10 place-items-center rounded-full bg-ink text-cream">M</span>
          <span className="hidden sm:inline">{personalInfo.shortName}</span>
        </a>

        <div className="hidden items-center lg:flex">
          {navItems.map((item) => {
            const isActive = visibleActiveSection === item.href.split("#")[1];
            return (
              <a key={item.href} href={item.href} aria-current={isActive ? "location" : undefined} className="relative rounded-full px-4 py-2 text-sm font-bold">
                {isActive ? (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-sand" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                ) : null}
                <span className="relative">{item.label}</span>
              </a>
            );
          })}
        </div>

        <a href={personalInfo.resumeUrl} download className="btn-solid hidden py-2.5 lg:inline-flex">
          CV
          <DownloadIcon className="size-4" />
        </a>

        <button
          type="button"
          ref={menuButtonRef}
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          className="grid size-10 place-items-center rounded-full border border-ink/20 lg:hidden"
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            className="mx-auto mt-2 flex max-w-7xl origin-top flex-col gap-1 rounded-3xl border border-ink/10 bg-cream p-4 shadow-lift lg:hidden"
          >
            {navItems.map((item, index) => (
              <a
                key={item.href}
                ref={index === 0 ? firstMenuLinkRef : undefined}
                href={item.href}
                aria-current={visibleActiveSection === item.href.split("#")[1] ? "location" : undefined}
                className="rounded-full px-4 py-2.5 font-bold aria-[current=location]:bg-sand"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href={personalInfo.resumeUrl} download className="btn-solid mt-2" onClick={() => setIsOpen(false)}>
              Download CV
              <DownloadIcon className="size-4" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router";

import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import Reveal from "../components/motion/Reveal";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExternalLinkIcon } from "../components/ui/Icons";
import { orgTone } from "../components/ui/org-tone";
import { type Org, type Project, projects } from "../data/portfolio-data";
import { getAdjacentImageIndex } from "../utils/project-presentation.js";

const NotFound = () => (
  <div className="min-h-screen">
    <Navbar />
    <main id="main" tabIndex={-1} className="shell py-40">
      <p className="eyebrow">Case study unavailable</p>
      <h1 className="display mt-4 max-w-2xl">This project could not be found.</h1>
      <p className="mt-6 max-w-xl leading-8 text-muted">The link may be outdated or the case study may no longer be public.</p>
      <Link to="/#projects" className="btn-solid mt-8">
        Return to projects
        <ArrowRightIcon className="size-4" />
      </Link>
    </main>
    <Footer />
  </div>
);

const DetailList = ({ title, items, className = "" }: { title: string; items: string[]; className?: string }) =>
  items.length ? (
    <Reveal className={className}>
      <section className="h-full rounded-3xl bg-cream p-6 shadow-soft sm:p-8">
        <h2 className="text-2xl font-extrabold">{title}</h2>
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-7">
              <span className="mt-2.5 size-2 shrink-0 rounded-full bg-clay" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </Reveal>
  ) : null;

const Gallery = ({ project }: { project: Project }) => {
  const [selected, setSelected] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const image = selected === null ? null : project.images[selected];
  const isOpen = selected !== null;
  const total = project.images.length;

  const move = (direction: "previous" | "next") =>
    setSelected((index) => (index === null ? null : getAdjacentImageIndex(index, total, direction)));

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") setSelected((index) => (index === null ? null : getAdjacentImageIndex(index, total, "previous")));
      if (event.key === "ArrowRight") setSelected((index) => (index === null ? null : getAdjacentImageIndex(index, total, "next")));
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>("button:not([disabled])");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, total]);

  return (
    <section className="shell py-12">
      <h2 className="text-3xl font-extrabold">Screenshots</h2>
      <p className="mt-2 text-sm font-semibold text-muted">Select an image to open a larger preview.</p>
      <ul className="mt-6 grid gap-5 sm:grid-cols-2">
        {project.images.map((item, index) => (
          <li key={item.src}>
            <Reveal delay={(index % 2) * 0.1}>
              <button
                type="button"
                aria-label={`Open larger preview for ${item.caption}`}
                onClick={(event) => {
                  previousFocusRef.current = event.currentTarget;
                  setSelected(index);
                }}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-3xl bg-cream text-left shadow-soft"
              >
                <span className="block aspect-[16/9] overflow-hidden">
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" className={`h-full w-full transition duration-500 group-hover:scale-105 ${item.fit === "contain" ? "bg-black object-contain p-3" : "object-cover object-top"}`} />
                </span>
                <span className="block px-5 py-4 text-sm font-bold">
                  {String(index + 1).padStart(2, "0")} · {item.caption}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {image ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Screenshot preview: ${image.caption}`}
            onClick={() => setSelected(null)}
          >
            <motion.div
              ref={dialogRef}
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 20 }}
              className="w-full max-w-6xl overflow-hidden rounded-3xl bg-cream"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="max-h-[75vh] overflow-auto">
                <img src={image.src} alt={image.alt} className="h-auto w-full" decoding="async" />
              </div>
              <div className="flex items-center gap-3 p-4">
                <p className="min-w-0 flex-1 text-sm font-bold" aria-live="polite">
                  {(selected ?? 0) + 1} / {total} · {image.caption}
                </p>
                <button type="button" onClick={() => move("previous")} aria-label="Previous image" className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 hover:bg-sand">
                  <ArrowLeftIcon className="size-5" />
                </button>
                <button type="button" onClick={() => move("next")} aria-label="Next image" className="grid size-11 shrink-0 place-items-center rounded-full border border-ink/20 hover:bg-sand">
                  <ArrowRightIcon className="size-5" />
                </button>
                <button type="button" ref={closeButtonRef} onClick={() => setSelected(null)} aria-label="Close image preview" className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-cream">
                  <CloseIcon className="size-5" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
};

const orgNames: Record<Org, string> = {
  wahaha: "WaHaHa Group",
  hissa: "HISSA",
  campus: "Institut Teknologi Sumatera",
};

const pad = (value: number) => String(value).padStart(2, "0");

/** Same layout as the project portfolio PDF: responsibilities and features side by side, results below. */
const CaseStudy = ({ project }: { project: Project }) => {
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];

  useEffect(() => {
    document.title = `${project.name} | Athaullah Mustafa Madjid`;
  }, [project]);

  return (
    <>
      <header className="shell pb-6 pt-28">
        <Link to="/#projects" className="inline-flex items-center gap-2 text-sm font-bold">
          <ArrowLeftIcon className="size-4" />
          Back to projects
        </Link>
        <div className="mt-8 flex items-start justify-between gap-4 text-sm font-bold text-rust">
          <p>
            {orgNames[project.org]} / {project.role}
          </p>
          <p className="shrink-0">
            {pad(index + 1)} / {projects.length}
          </p>
        </div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
        >
          {project.name}
        </motion.h1>
        {project.links?.length ? (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="btn-ghost py-2">
                {link.label}
                <ExternalLinkIcon className="size-4" />
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <div className="shell grid gap-4 pb-4 lg:grid-cols-2">
        <DetailList title="Responsibilities" items={project.responsibilities} />
        <DetailList title="Key features" items={project.features} />
        <DetailList title="Results" items={project.results} className="lg:col-span-2" />
      </div>

      {project.images.length ? <Gallery project={project} /> : null}

      <div className="shell py-12">
        <Link to={`/projects/${next.slug}`} className={`group flex items-center justify-between gap-6 rounded-[2rem] p-8 ${orgTone[next.org]}`}>
          <span>
            <span className="text-xs font-bold uppercase tracking-[0.22em]">Next project</span>
            <span className="mt-2 block font-display text-2xl font-extrabold sm:text-3xl">{next.name}</span>
          </span>
          <ArrowRightIcon className="size-8 shrink-0 transition group-hover:translate-x-2" />
        </Link>
      </div>
    </>
  );
};

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  useEffect(() => {
    if (!project) document.title = "Project Not Found | Athaullah Mustafa Madjid";
  }, [project]);

  if (!project) return <NotFound />;

  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main" tabIndex={-1}>
        {/* Keyed so gallery and reveal state reset between projects. */}
        <CaseStudy key={project.slug} project={project} />
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;

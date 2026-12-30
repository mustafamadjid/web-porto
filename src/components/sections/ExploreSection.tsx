import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { Component, lazy, type ReactNode, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { projects } from "../../data/portfolio-data";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Reveal from "../motion/Reveal";
import type { WorldView } from "../three/WorldCanvas";
import { type Station, stations, zones } from "../three/world-data";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "../ui/Icons";

const WorldCanvas = lazy(() => import("../three/WorldCanvas"));

const PANEL_WIDTH = 420;

const hasWebGL = () => {
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

const Fallback = () => (
  <p className="grid h-full place-items-center px-8 text-center text-sm font-semibold text-muted">
    The 3D world could not load on this device. Every project is still available from the buttons below.
  </p>
);

class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <Fallback /> : this.props.children;
  }
}

const StationPanel = ({
  station,
  onClose,
  onStep,
}: {
  station: Station;
  onClose: () => void;
  onStep: (direction: 1 | -1) => void;
}) => {
  const [index, setIndex] = useState(0);
  const items = station.projects.map((slug) => projects.find((project) => project.slug === slug)!);
  const project = items[index];
  const cover = project.images[0];

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4 p-5 pb-0">
        <p className="eyebrow pt-2">{station.label}</p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project panel"
          className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 hover:bg-sand"
        >
          <CloseIcon className="size-5" />
        </button>
      </div>

      {items.length > 1 ? (
        <div className="flex flex-wrap gap-2 px-5 pt-3">
          {items.map((item, itemIndex) => (
            <button
              key={item.slug}
              type="button"
              aria-pressed={itemIndex === index}
              onClick={() => setIndex(itemIndex)}
              className={`rounded-full px-3 py-1.5 text-left text-xs font-bold transition ${itemIndex === index ? "bg-ink text-cream" : "bg-sand/70 hover:bg-sand"}`}
            >
              {item.name}
            </button>
          ))}
        </div>
      ) : null}

      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        <motion.div
          key={project.slug}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          aria-live="polite"
        >
          {cover ? (
            <img src={cover.src} alt={cover.alt} className="mb-4 aspect-[16/9] w-full rounded-2xl object-cover" decoding="async" />
          ) : null}
          <h3 className="text-2xl font-extrabold leading-tight">{project.name}</h3>
          <p className="mt-1 text-xs font-bold text-muted">
            {project.type}
            {project.period ? ` · ${project.period}` : ""}
          </p>
          <p className="mt-4 text-sm leading-7">{project.description}</p>
          {project.result ? (
            <p className="mt-4 rounded-2xl bg-sage/40 p-4 text-sm font-semibold leading-6">{project.result}</p>
          ) : null}
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-ink/10 p-4">
        <button type="button" onClick={() => onStep(-1)} aria-label="Previous object" className="grid size-11 place-items-center rounded-full border border-ink/20 hover:bg-sand">
          <ArrowLeftIcon className="size-5" />
        </button>
        <Link to={`/projects/${project.slug}`} className="btn-solid flex-1">
          Open case study
        </Link>
        <button type="button" onClick={() => onStep(1)} aria-label="Next object" className="grid size-11 place-items-center rounded-full border border-ink/20 hover:bg-sand">
          <ArrowRightIcon className="size-5" />
        </button>
      </div>
    </div>
  );
};

const ExploreSection = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const wide = useMediaQuery("(min-width: 1024px)");
  const reducedMotion = useReducedMotion();
  const nearby = useInView(stageRef, { once: true, margin: "600px" });
  const visible = useInView(stageRef, { margin: "100px" });
  const [webgl] = useState(hasWebGL);
  // Three islands are too small to read at once on a phone, so it starts on the current one.
  const [chosenView, setView] = useState<WorldView | null>(null);
  const view = chosenView ?? (wide ? "all" : "wahaha");
  const [activeId, setActiveId] = useState<string | null>(null);
  const station = stations.find((item) => item.id === activeId) ?? null;

  const select = useCallback((id: string) => {
    setActiveId(id);
    setView(stations.find((item) => item.id === id)!.zone);
  }, []);

  const selectView = useCallback((next: WorldView) => {
    setActiveId(null);
    setView(next);
  }, []);

  const step = (direction: 1 | -1) => {
    const index = stations.findIndex((item) => item.id === activeId);
    select(stations[(index + direction + stations.length) % stations.length].id);
  };

  useEffect(() => {
    if (!activeId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveId(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeId]);

  const tabs: { id: WorldView; label: string }[] = [
    { id: "all", label: "Overview" },
    ...zones.map((zone) => ({ id: zone.id, label: zone.label })),
  ];

  return (
    <section id="explore" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Explore in 3D</p>
          <h2 className="display mt-3 max-w-3xl">A small world built from my work.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-muted">
            Click an object to open the projects behind it. Drag sideways to look around.
          </p>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-1 sm:gap-2" role="group" aria-label="Choose an island">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={view === tab.id}
              onClick={() => selectView(tab.id)}
              className="relative rounded-full px-2.5 py-2 text-xs font-bold sm:px-4 sm:text-sm"
            >
              {view === tab.id ? (
                <motion.span layoutId="island-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              ) : null}
              <span className={`relative transition-colors ${view === tab.id ? "text-cream" : "text-ink"}`}>{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="relative mt-5">
          <div ref={stageRef} className="grain relative h-[400px] overflow-hidden rounded-[2rem] bg-cream shadow-soft sm:h-[560px] lg:h-[660px]">
            {!webgl ? (
              <Fallback />
            ) : nearby ? (
              <CanvasBoundary>
                <Suspense fallback={<p className="grid h-full place-items-center text-sm font-semibold text-muted">Building the islands…</p>}>
                  <WorldCanvas
                    view={view}
                    activeId={activeId}
                    onSelect={select}
                    onSelectZone={selectView}
                    panelWidth={wide ? PANEL_WIDTH : 0}
                    animate={!reducedMotion}
                    running={visible}
                  />
                </Suspense>
              </CanvasBoundary>
            ) : null}
          </div>

          <AnimatePresence>
            {station ? (
              <motion.aside
                key="panel"
                ref={panelRef}
                onAnimationComplete={() => {
                  // On small screens the panel sits below the canvas, so bring it into view.
                  if (!wide) panelRef.current?.scrollIntoView({ block: "nearest" });
                }}
                aria-label="Selected project"
                initial={wide ? { opacity: 0, x: 60 } : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={wide ? { opacity: 0, x: 60 } : { opacity: 0, y: 40 }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
                className="relative z-30 mt-3 overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream shadow-lift lg:absolute lg:bottom-4 lg:right-4 lg:top-4 lg:mt-0 lg:w-[400px]"
              >
                <StationPanel key={station.id} station={station} onClose={() => setActiveId(null)} onStep={step} />
              </motion.aside>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {zones.map((zone) => (
            <div key={zone.id}>
              <p className="eyebrow">
                {zone.label} · {zone.caption}
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {stations
                  .filter((item) => item.zone === zone.id)
                  .map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        aria-pressed={activeId === item.id}
                        onClick={() => {
                          select(item.id);
                          stageRef.current?.scrollIntoView({ block: "nearest" });
                        }}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${activeId === item.id ? "border-ink bg-ink text-cream" : "border-ink/20 bg-cream/60 hover:border-ink"}`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExploreSection;

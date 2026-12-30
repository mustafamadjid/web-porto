import { AnimatePresence, motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { type Org, orgLabels, type Project, projects } from "../../data/portfolio-data";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { selectFeaturedProjects } from "../../utils/project-presentation.js";
import Parallax from "../motion/Parallax";
import Reveal from "../motion/Reveal";
import { ArrowRightIcon } from "../ui/Icons";
import { orgTone } from "../ui/org-tone";
import ProjectCover from "../ui/ProjectCover";

/**
 * Sticky offset for a stacked card. A card taller than the screen gets a smaller (even negative)
 * offset, so it scrolls until its bottom is visible before it sticks.
 */
const useStickyTop = (index: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const wide = useMediaQuery("(min-width: 1024px)");
  const base = wide ? 92 + index * 14 : 84 + index * 9;
  const [top, setTop] = useState(base);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    // clientHeight stays put while a phone browser shows or hides its address bar.
    const update = () => setTop(Math.min(base, document.documentElement.clientHeight - element.offsetHeight - 12));
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [base]);

  return { ref, top };
};

const StackCard = ({
  project,
  index,
  total,
  progress,
  animate,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  animate: boolean;
}) => {
  const { ref, top } = useStickyTop(index);
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.025]);

  return (
    <div ref={ref} className="sticky" style={{ top }}>
      <motion.article
        style={animate ? { scale } : undefined}
        className="grid origin-top overflow-hidden rounded-[2rem] border border-ink/10 bg-cream shadow-lift lg:min-h-[500px] lg:grid-cols-[0.9fr_1.1fr]"
      >
        <div className="flex flex-col p-5 sm:p-9 lg:p-7 xl:p-9">
          <p className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <span className={`rounded-full px-3 py-1 ${orgTone[project.org]}`}>{orgLabels[project.org]}</span>
            <span className="text-muted">
              {project.type}
              {project.period ? ` · ${project.period}` : ""}
            </span>
          </p>
          <h3 className="mt-3 text-xl font-extrabold sm:mt-5 leading-tight sm:text-3xl lg:text-2xl xl:text-3xl">{project.name}</h3>
          <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted sm:mt-4 sm:line-clamp-none sm:leading-7">{project.description}</p>
          {project.result ? <p className="mt-3 border-l-4 border-clay pl-4 text-sm font-semibold leading-6 sm:mt-4">{project.result}</p> : null}
          <ul className="mt-3 hidden flex-wrap gap-2 sm:mt-5 sm:flex">
            {project.stack.slice(0, 5).map((tech) => (
              <li key={tech} className="chip">
                {tech}
              </li>
            ))}
          </ul>
          <Link to={`/projects/${project.slug}`} className="btn-solid mt-4 self-start sm:mt-6 lg:mt-auto">
            Read case study
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <Link to={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className="group relative order-first aspect-[16/9] overflow-hidden lg:order-none lg:aspect-auto">
          {/* Oversized so the scroll drift never exposes an edge. */}
          <Parallax distance={24} className="absolute -inset-y-6 inset-x-0">
            <ProjectCover project={project} className="transition duration-500 group-hover:scale-105" />
          </Parallax>
        </Link>
      </motion.article>
    </div>
  );
};

type Filter = Org | "all";

const filters: Filter[] = ["all", "wahaha", "hissa", "campus"];

const ProjectIndex = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = projects.filter((project) => filter === "all" || project.org === filter);

  return (
    <div className="mt-24">
      <Reveal>
        <h3 className="text-3xl font-extrabold">All projects</h3>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${filter === item ? "bg-ink text-cream" : "bg-cream/70 hover:bg-cream"}`}
            >
              {item === "all" ? `All (${projects.length})` : orgLabels[item]}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project) => (
            <motion.li
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
            >
              <Link to={`/projects/${project.slug}`} className="group flex h-full flex-col rounded-3xl bg-cream p-6 shadow-soft">
                <span className={`h-2 w-12 rounded-full transition-all duration-300 group-hover:w-24 ${orgTone[project.org]}`} />
                <span className="mt-4 text-xs font-bold text-muted">
                  {orgLabels[project.org]} · {project.type}
                </span>
                <span className="mt-2 font-display text-xl font-extrabold leading-tight">{project.name}</span>
                <span className="mt-3 flex-1 text-sm leading-6 text-muted">{project.description}</span>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                  Details
                  <ArrowRightIcon className="size-4 transition group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
};

const ProjectsSection = () => {
  const stackRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const featured = selectFeaturedProjects(projects).slice(0, 6);

  return (
    <section id="projects" className="scroll-mt-20 py-20 lg:py-28">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Selected work</p>
          <h2 className="display mt-3 max-w-3xl">Real problems, what I built, and what changed.</h2>
        </Reveal>

        <div ref={stackRef} className="mt-12 space-y-10 lg:space-y-16">
          {featured.map((project, index) => (
            <StackCard
              key={project.slug}
              project={project}
              index={index}
              total={featured.length}
              progress={scrollYProgress}
              animate={!reducedMotion}
            />
          ))}
        </div>

        <ProjectIndex />
      </div>
    </section>
  );
};

export default ProjectsSection;

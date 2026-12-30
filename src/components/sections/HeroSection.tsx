import {
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { type ReactNode, useRef } from "react";

import heroPhoto from "../../assets/images/hero-portrait.png";
import { highlights, personalInfo } from "../../data/portfolio-data";
import { DownloadIcon, ExternalLinkIcon } from "../ui/Icons";

type LayerProps = {
  children?: ReactNode;
  className: string;
  scroll: MotionValue<number>;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
  /** Higher depth moves further, so it reads as closer to the viewer. */
  depth: number;
};

const Layer = ({ children, className, scroll, pointerX, pointerY, depth }: LayerProps) => {
  const x = useTransform(pointerX, (value) => value * depth * 28);
  const y = useTransform(() => pointerY.get() * depth * 28 - scroll.get() * depth * 220);

  return (
    <motion.div className={className} style={{ x, y }} aria-hidden={children ? undefined : true}>
      {children}
    </motion.div>
  );
};

const words = ["I", "build", "software", "that", "keeps", "operations", "running."];

const HeroSection = () => {
  const ref = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const still = useMotionValue(0);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 90, damping: 20 });
  const smoothY = useSpring(rawY, { stiffness: 90, damping: 20 });
  const backdropX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const layer = {
    scroll: reducedMotion ? still : scrollYProgress,
    pointerX: reducedMotion ? still : smoothX,
    pointerY: reducedMotion ? still : smoothY,
  };

  return (
    <section
      id="home"
      ref={ref}
      className="grain relative isolate overflow-hidden"
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        rawX.set((event.clientX - rect.left) / rect.width - 0.5);
        rawY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <motion.p
        aria-hidden="true"
        style={reducedMotion ? undefined : { x: backdropX }}
        className="outline-text pointer-events-none absolute left-0 top-6 -z-10 select-none whitespace-nowrap font-display text-[24vw] font-extrabold leading-none"
      >
        SOFTWARE ENGINEER
      </motion.p>

      <div className="shell grid items-center gap-14 pb-16 pt-32 lg:min-h-[100svh] lg:grid-cols-[1.15fr_0.85fr] lg:pb-20">
        <motion.div style={reducedMotion ? undefined : { y: copyY }}>
          <p className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-bold shadow-soft">
            <span className="size-2 rounded-full bg-sage" />
            {personalInfo.role} at {personalInfo.currentCompany}
          </p>
          <p className="mt-8 text-lg font-semibold">{personalInfo.name}</p>
          <h1 className="mt-3 text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl xl:text-7xl">
            {words.map((word, index) => (
              <motion.span
                key={word}
                className="mr-[0.22em] inline-block"
                initial={{ opacity: 0, y: 40, rotate: 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.1 + index * 0.07, type: "spring", stiffness: 180, damping: 18 }}
              >
                {word}
              </motion.span>
            ))}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted">{personalInfo.heroCopy}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#explore" className="btn-solid">
              Explore my work in 3D
            </a>
            <a href={personalInfo.resumeUrl} download className="btn-ghost">
              Download CV
              <DownloadIcon className="size-4" />
            </a>
            <a href={personalInfo.githubUrl} target="_blank" rel="noreferrer" className="btn px-3 underline decoration-2 underline-offset-4">
              GitHub
              <ExternalLinkIcon className="size-4" />
            </a>
          </div>
        </motion.div>

        <div className="relative mx-auto w-full max-w-md">
          <Layer {...layer} depth={0.25} className="absolute -left-8 top-6 size-40 rounded-full bg-wheat" />
          <Layer {...layer} depth={0.45} className="absolute -right-6 bottom-20 size-28 rotate-12 rounded-3xl bg-clay" />
          <Layer {...layer} depth={0.12} className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-b-[2.5rem] rounded-t-[14rem] bg-sage shadow-lift">
              <img
                src={heroPhoto}
                alt={`${personalInfo.name} portrait`}
                width={1200}
                height={1155}
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[45%_bottom]"
              />
            </div>
          </Layer>
          {[
            { text: "Go", place: "-left-3 top-1/3", depth: 0.7 },
            { text: "PostgreSQL", place: "-right-3 top-1/4", depth: 0.55 },
            { text: "TypeScript", place: "-left-4 bottom-10", depth: 0.85 },
            { text: "LLM integration", place: "-right-4 bottom-4", depth: 0.65 },
          ].map((tag) => (
            <Layer key={tag.text} {...layer} depth={tag.depth} className={`absolute ${tag.place}`}>
              <span className="block rounded-full bg-cream px-4 py-2 text-xs font-bold shadow-soft">{tag.text}</span>
            </Layer>
          ))}
        </div>
      </div>

      <dl className="shell grid grid-cols-2 gap-3 pb-6 lg:grid-cols-4">
        {highlights.map((item, index) => (
          <motion.div
            key={item.value}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.08 }}
            className="flex flex-col rounded-3xl bg-cream p-5 shadow-soft"
          >
            <dt className="order-2 mt-1 text-xs font-semibold leading-5 text-muted">{item.label}</dt>
            <dd className="font-display text-3xl font-extrabold">{item.value}</dd>
          </motion.div>
        ))}
      </dl>
    </section>
  );
};

export default HeroSection;

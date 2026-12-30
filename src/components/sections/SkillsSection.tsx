import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { useRef } from "react";
import {
  siDocker,
  siGo,
  siGrafana,
  siK6,
  siLaravel,
  siN8n,
  siNextdotjs,
  siOpenapiinitiative,
  siPostgresql,
  siPrometheus,
  siPython,
  siReact,
  siRedis,
  siTraefikproxy,
  siTypescript,
  siVuedotjs,
} from "simple-icons";

import playwrightLogo from "../../assets/images/logos/playwright.svg";
import { skillCategories, training } from "../../data/portfolio-data";
import Reveal from "../motion/Reveal";

const tones = ["bg-sage", "bg-clay", "bg-sky", "bg-wheat", "bg-mauve"];

type Tool = { name: string; path: string; hex: string } | { name: string; src: string };

const fromIcon = (icon: { title: string; path: string; hex: string }, name = icon.title): Tool => ({ name, path: icon.path, hex: icon.hex });

const topRow = [siGo, siTypescript, siPostgresql, siDocker, siNextdotjs, siLaravel, siPython, siRedis].map((icon) => fromIcon(icon));
const bottomRow: Tool[] = [
  fromIcon(siReact),
  fromIcon(siVuedotjs),
  fromIcon(siGrafana),
  fromIcon(siPrometheus),
  { name: "Playwright", src: playwrightLogo },
  fromIcon(siK6),
  fromIcon(siTraefikproxy, "Traefik"),
  fromIcon(siOpenapiinitiative, "OpenAPI"),
  fromIcon(siN8n),
];

const Logo = ({ tool }: { tool: Tool }) =>
  "src" in tool ? (
    <img src={tool.src} alt="" className="size-10 sm:size-12" />
  ) : (
    <svg viewBox="0 0 24 24" fill={`#${tool.hex}`} className="size-10 sm:size-12">
      <path d={tool.path} />
    </svg>
  );

/** A band of tools that drifts on its own and speeds up with the scroll. */
const Marquee = ({ items, speed }: { items: Tool[]; speed: number }) => {
  const reducedMotion = useReducedMotion();
  const offset = useMotionValue(0);
  const direction = useRef(1);
  const paused = useRef(false);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const boost = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  // Six copies keep each half wider than the screen, so wrapping at -50% is seamless.
  const x = useTransform(offset, (value) => `${((value % 50) - 50) % 50}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion || paused.current) return;
    const push = boost.get();
    if (push !== 0) direction.current = push < 0 ? -1 : 1;
    offset.set(offset.get() + direction.current * speed * (delta / 1000) * (1 + Math.abs(push)));
  });

  return (
    // A mouse pauses the row, so the tool being read does not drift away. Touch keeps it moving.
    <div
      className="overflow-hidden py-2"
      onPointerEnter={(event) => {
        paused.current = event.pointerType === "mouse";
      }}
      onPointerLeave={() => {
        paused.current = false;
      }}
    >
      <motion.ul style={{ x }} className="flex w-max">
        {Array.from({ length: 6 }, () => items).flat().map((item, index) => (
          <li key={`${item.name}-${index}`} className="group relative mr-4 grid size-20 shrink-0 place-items-center rounded-3xl border border-ink/10 bg-cream sm:size-24">
            <Logo tool={item} />
            {/* Sits on the tile itself, because the drifting row clips anything outside it. */}
            <span className="absolute inset-0 grid place-items-center rounded-3xl bg-ink px-1 text-center text-xs font-bold text-cream opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:text-sm">
              {item.name}
            </span>
          </li>
        ))}
      </motion.ul>
    </div>
  );
};

const SkillsSection = () => (
  <section id="skills" className="scroll-mt-20 overflow-hidden py-20 lg:py-28">
    <div className="shell">
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2 className="display mt-3">Tools I work with.</h2>
      </Reveal>
    </div>

    <div aria-hidden="true" className="mt-12 -rotate-2">
      <Marquee items={topRow} speed={0.9} />
      <Marquee items={bottomRow} speed={-0.7} />
    </div>

    <div className="shell mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {skillCategories.map((category, index) => (
        <Reveal key={category.title} delay={(index % 3) * 0.08}>
          <div className="h-full rounded-3xl bg-cream p-6 shadow-soft">
            <h3 className="flex items-center gap-3 text-lg font-extrabold">
              <span className={`size-4 rounded-full ${tones[index]}`} />
              {category.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {category.items.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
      <Reveal delay={0.16}>
        <div className="h-full rounded-3xl bg-ink p-6 text-cream shadow-soft">
          <h3 className="text-lg font-extrabold">Training</h3>
          {training.map((item) => (
            <p key={item.name} className="mt-4 text-sm leading-7">
              <span className="block font-bold">{item.name}</span>
              <span className="text-cream/70">
                {item.issuer} · {item.date}
              </span>
            </p>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);

export default SkillsSection;

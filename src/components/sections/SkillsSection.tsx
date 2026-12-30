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

import { skillCategories, training } from "../../data/portfolio-data";
import Reveal from "../motion/Reveal";

const tones = ["bg-sage", "bg-clay", "bg-sky", "bg-wheat", "bg-mauve"];

/** A band of tools that drifts on its own and speeds up with the scroll. */
const Marquee = ({ items, speed }: { items: string[]; speed: number }) => {
  const reducedMotion = useReducedMotion();
  const offset = useMotionValue(0);
  const direction = useRef(1);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 });
  const boost = useTransform(velocity, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  // The list is rendered twice, so wrapping at -50% is seamless.
  const x = useTransform(offset, (value) => `${((value % 50) - 50) % 50}%`);

  useAnimationFrame((_, delta) => {
    if (reducedMotion) return;
    const push = boost.get();
    if (push !== 0) direction.current = push < 0 ? -1 : 1;
    offset.set(offset.get() + direction.current * speed * (delta / 1000) * (1 + Math.abs(push)));
  });

  return (
    <div className="overflow-hidden py-2">
      <motion.ul style={{ x }} className="flex w-max">
        {[...items, ...items].map((item, index) => (
          <li key={`${item}-${index}`} className={`mr-4 whitespace-nowrap rounded-full px-7 py-4 font-display text-2xl font-bold ${tones[index % items.length % tones.length]}`}>
            {item}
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
      <Marquee items={["Go", "TypeScript", "PostgreSQL", "Docker", "Next.js", "Laravel", "Python", "Redis"]} speed={1.6} />
      <Marquee items={["React", "Vue.js", "Grafana", "Prometheus", "Playwright", "k6", "Traefik", "OpenAPI"]} speed={-1.2} />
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

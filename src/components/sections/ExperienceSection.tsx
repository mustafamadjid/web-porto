import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { experiences, otherRoles } from "../../data/portfolio-data";
import Parallax from "../motion/Parallax";
import Reveal from "../motion/Reveal";

const ExperienceSection = () => {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 0.75", "end 0.6"] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="relative scroll-mt-10 overflow-clip rounded-[2.5rem] bg-night py-20 text-cream lg:py-28">
      <Parallax distance={120} className="pointer-events-none absolute -right-4 top-10 lg:-right-10 lg:top-24">
        <span aria-hidden="true" className="block font-display text-8xl lg:text-[16rem] font-extrabold leading-none text-cream/[0.04]">
          2026
        </span>
      </Parallax>

      <div className="shell relative grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-cream/65">Experience</p>
            <h2 className="display mt-3">Where I have worked.</h2>
          </Reveal>
        </div>

        <div>
          <ol ref={listRef} className="relative space-y-6 pl-9">
            <span aria-hidden="true" className="absolute bottom-2 left-2 top-2 w-0.5 bg-cream/15" />
            <motion.span aria-hidden="true" style={{ scaleY: lineScale }} className="absolute bottom-2 left-2 top-2 w-0.5 origin-top bg-clay" />
            {experiences.map((item) => (
              <li key={`${item.organization}-${item.position}`} className="relative">
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "0px 0px -25% 0px" }}
                  className="absolute -left-9 top-8 size-[18px] rounded-full border-4 border-night bg-clay"
                />
                <Reveal x={40} y={0}>
                  <article className="rounded-3xl bg-cream/[0.07] p-6 sm:p-7">
                    <p className="text-xs font-bold text-wheat">{item.period}</p>
                    <h3 className="mt-2 text-2xl font-extrabold">{item.position}</h3>
                    <p className="mt-1 text-sm font-semibold text-cream/70">{item.organization}</p>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-cream/85">
                      {item.keyContributions.map((contribution) => (
                        <li key={contribution} className="flex gap-3">
                          <span className="mt-3 size-1.5 shrink-0 rounded-full bg-sage" />
                          <span>{contribution}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>

          <Reveal className="mt-10 pl-9">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-cream/65">Also</h3>
            <ul className="mt-3 divide-y divide-cream/10">
              {otherRoles.map((role) => (
                <li key={role.position} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 text-sm">
                  <span>
                    <span className="font-bold">{role.position}</span>
                    <span className="text-cream/65"> · {role.organization}</span>
                  </span>
                  <span className="text-cream/65">{role.period}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import aboutIllustration from "../../assets/images/About me.png";
import { education, languages, personalInfo } from "../../data/portfolio-data";
import Parallax from "../motion/Parallax";
import Reveal from "../motion/Reveal";

const Word = ({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
};

/** Text that fills in word by word as it is scrolled into view. */
const ScrollText = ({ text }: { text: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className="font-display text-2xl font-medium leading-snug sm:text-3xl">
      {reducedMotion
        ? text
        : words.map((word, index) => (
            <Word key={`${word}-${index}`} word={word} progress={scrollYProgress} range={[index / words.length, (index + 1) / words.length]} />
          ))}
    </p>
  );
};

const AboutSection = () => (
  <section id="about" className="scroll-mt-20 py-20 lg:py-28">
    <div className="shell">
      <Reveal>
        <p className="eyebrow">About me</p>
      </Reveal>
      <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr]">
        <div>
          <ScrollText text={personalInfo.about} />
          <Reveal>
            <p className="mt-8 max-w-2xl text-base leading-8 text-muted">{personalInfo.principles}</p>
          </Reveal>
        </div>
        <Parallax distance={50} rotate={3} className="mx-auto w-full max-w-xs">
          <div className="rounded-[2.5rem] bg-cream p-6 shadow-soft">
            <img src={aboutIllustration} alt="Illustration of a developer at work" width={720} height={972} loading="lazy" decoding="async" className="w-full" />
          </div>
        </Parallax>
      </div>

      <div className="mt-20 grid gap-4 md:grid-cols-2">
        {education.map((item, index) => (
          <Reveal key={item.school} delay={index * 0.1}>
            <article className="h-full rounded-3xl bg-cream p-7 shadow-soft">
              <p className="eyebrow">Education · {item.period}</p>
              <h3 className="mt-4 text-2xl font-extrabold leading-tight">{item.school}</h3>
              <p className="mt-2 text-sm font-semibold">{item.degree}</p>
              <p className="mt-4 text-sm text-muted">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Languages">
          {languages.map((language) => (
            <li key={language} className="chip">
              {language}
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </section>
);

export default AboutSection;

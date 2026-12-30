import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { type ReactNode, useRef } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Pixels travelled each way. Negative values move with the scroll instead of against it. */
  distance?: number;
  rotate?: number;
};

const Parallax = ({ children, className = "", distance = 60, rotate = 0 }: ParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  const y = useTransform(smooth, [0, 1], [distance, -distance]);
  const angle = useTransform(smooth, [0, 1], [-rotate, rotate]);

  // The measured element stays untransformed so the scroll range does not drift.
  return (
    <div ref={ref} className={className}>
      <motion.div className="h-full w-full" style={reducedMotion ? undefined : { y, rotate: angle }}>
        {children}
      </motion.div>
    </div>
  );
};

export default Parallax;

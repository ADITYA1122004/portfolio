import type { ReactNode } from "react";
import { motion, type Variants } from "framer-motion";

const defaultReveal: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const defaultTransition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const };

export interface ScrollSectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
  revealVariants?: Variants;
  transition?: typeof defaultTransition;
}

/**
 * Reusable wrapper: section fades and slides up when it enters 20% of the viewport.
 * Uses whileInView with viewport={{ once: true }} per Framer Motion best practices.
 */
export function ScrollSection({
  children,
  className = "",
  id,
  as: Tag = "section",
  revealVariants = defaultReveal,
  transition = defaultTransition,
}: ScrollSectionProps): React.ReactElement {
  const MotionTag = motion[Tag];

  return (
    <MotionTag
      id={id}
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.2, once: true }}
      variants={revealVariants}
      transition={transition}
      layout
    >
      {children}
    </MotionTag>
  );
}

export default ScrollSection;

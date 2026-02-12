import { motion } from "framer-motion";
import { ScrollSection } from "./ScrollSection";
import { skills } from "../data/portfolio";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.08 },
  },
};

const tile = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 },
};

const float = {
  animate: {
    y: [0, -4, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export function Skills(): React.ReactElement {
  return (
    <ScrollSection id="skills" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Skills & Tools
        </h2>
        <motion.div
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.15, once: true }}
          layout
        >
          {skills.items.map((item) => (
            <motion.div
              key={item}
              className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-4 py-3 text-center"
              variants={tile}
              layout
            >
              <motion.span
                className="text-sm font-medium text-zinc-300"
                variants={float}
                animate="animate"
              >
                {item}
              </motion.span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </ScrollSection>
  );
}

export default Skills;

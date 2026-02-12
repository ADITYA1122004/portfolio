import { motion } from "framer-motion";
import { ScrollSection } from "./ScrollSection";
import { experience } from "../data/portfolio";

const lineVariants = {
  hidden: { scaleY: 0, originY: 0 },
  visible: { scaleY: 1, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
};

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Timeline(): React.ReactElement {
  return (
    <ScrollSection id="experience" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Experience & Internships
        </h2>

        <div className="relative flex">
          <div className="absolute left-[11px] top-0 bottom-0 w-px bg-zinc-700 sm:left-4" />
          <motion.div
            className="absolute left-[11px] top-0 bottom-0 w-px origin-top bg-white sm:left-4"
            variants={lineVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2, once: true }}
            layout
          />
          <motion.ul
            className="flex flex-col gap-10 pl-10 sm:pl-12"
            variants={listVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2, once: true }}
            layout
          >
            {experience.map((entry) => (
              <motion.li
                key={entry.id}
                className="relative"
                variants={itemVariants}
              >
                <span className="absolute -left-[2.15rem] top-1.5 h-3 w-3 rounded-full border-2 border-zinc-950 bg-white sm:-left-12 sm:top-2" />
                <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-5 backdrop-blur sm:p-6">
                  <div className="mb-1 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-semibold text-white">{entry.role}</h3>
                    <span className="text-sm text-zinc-500">{entry.period}</span>
                  </div>
                  <p className="mb-2 text-sm text-zinc-400">{entry.company}</p>
                  <p className="text-zinc-300">{entry.description}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </ScrollSection>
  );
}

export default Timeline;

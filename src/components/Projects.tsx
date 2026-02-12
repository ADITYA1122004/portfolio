import { motion } from "framer-motion";
import { ScrollSection } from "./ScrollSection";
import { projects } from "../data/portfolio";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const card = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function Projects(): React.ReactElement {
  return (
    <ScrollSection id="projects" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Projects
        </h2>
        <motion.div
          className="grid gap-5 sm:grid-cols-2"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.2, once: true }}
          layout
        >
          {projects.map((project) => (
            <motion.a
              key={project.id}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 hover:border-zinc-600 sm:p-8"
              variants={card}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              transition={{ duration: 0.2 }}
              layout
            >
              <h3 className="mb-2 font-semibold text-white group-hover:text-zinc-100">
                {project.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded bg-zinc-800 px-2 py-0.5 text-xs text-zinc-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </ScrollSection>
  );
}

export default Projects;

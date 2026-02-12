import { motion } from "framer-motion";
import { hero } from "../data/portfolio";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function Hero(): React.ReactElement {
  return (
    <section className="relative flex min-h-screen flex-col justify-center px-6 pt-24 pb-32 sm:px-10 md:px-16">
      <motion.div
        className="max-w-4xl"
        variants={container}
        initial="hidden"
        animate="visible"
        layout
      >
        <motion.p
          className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 sm:text-base"
          variants={item}
        >
          Creative Developer
        </motion.p>
        <motion.h1
          className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          variants={item}
        >
          {hero.name}
        </motion.h1>
        <motion.p
          className="mt-4 text-lg text-zinc-400 sm:text-xl md:text-2xl"
          variants={item}
        >
          {hero.degree}
        </motion.p>
        <motion.div
          className="mt-10 flex gap-4"
          variants={item}
          layout
        >
          <motion.a
            href="#projects"
            className="rounded-full border border-zinc-600 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-200 hover:border-zinc-500 hover:bg-zinc-800/80"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            View work
          </motion.a>
          <motion.a
            href="#contact"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-950 hover:bg-zinc-200"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2 }}
          >
            Get in touch
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;

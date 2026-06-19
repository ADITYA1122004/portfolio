import { experience } from "../data/portfolio";
import ScrollStack, { ScrollStackItem } from "./ScrollStack";

export function Timeline(): React.ReactElement {
  return (
    <section id="experience" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-3xl relative">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500 text-center">
          Experience & Internships
        </h2>

        {/* 
          Using useWindowScroll={true} allows the stack to work with the main page scroll.
          Adjusted itemDistance to make them stack nicely.
        */}
        <ScrollStack
          useWindowScroll={true}
          itemDistance={50}
          itemStackDistance={20}
          stackPosition="25%"
        >
          {experience.map((entry) => (
            <ScrollStackItem key={entry.id}>
              <div className="flex flex-col h-full justify-center">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-700/50 pb-4">
                  <h3 className="text-2xl font-bold text-white tracking-tight">{entry.role}</h3>
                  <span className="text-sm font-medium text-zinc-400 font-mono bg-zinc-800/50 px-3 py-1 rounded-full">{entry.period}</span>
                </div>
                <h4 className="text-lg text-indigo-400 mb-6 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                  {entry.company}
                </h4>
                <p className="text-zinc-300 leading-relaxed text-lg">
                  {entry.description}
                </p>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}

export default Timeline;

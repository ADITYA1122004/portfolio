import { ScrollSection } from "./ScrollSection";
import { education } from "../data/portfolio";

export function Education(): React.ReactElement {
  return (
    <ScrollSection id="education" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-8 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          Education
        </h2>
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6 sm:p-8">
          <h3 className="font-semibold text-white">{education.institution}</h3>
          <p className="mt-1 text-zinc-400">{education.degree}</p>
          <p className="mt-2 text-sm text-zinc-500">
            CGPA: <span className="font-medium text-zinc-300">{education.cgpa}</span>
          </p>
        </div>
      </div>
    </ScrollSection>
  );
}

export default Education;

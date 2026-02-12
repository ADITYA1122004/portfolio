import { ScrollSection } from "./ScrollSection";
import { summary } from "../data/portfolio";

export function Summary(): React.ReactElement {
  return (
    <ScrollSection id="summary" className="px-6 py-20 sm:px-10 md:px-16">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
          About
        </h2>
        <p className="text-lg leading-relaxed text-zinc-300 sm:text-xl">
          {summary.bio}
        </p>
      </div>
    </ScrollSection>
  );
}

export default Summary;

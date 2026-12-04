import { MathContent } from "@/components/math-content";
import { Reveal } from "@/components/reveal";
import type { WorkProblem } from "@/content/chemistry/types";
import { bnDigits } from "@/lib/format";

export function WorkProblems({ problems }: { problems: WorkProblem[] }) {
  return (
    <ol className="space-y-12">
      {problems.map((problem, index) => (
        <li key={index} className="border-b border-rule pb-12">
          <p className="font-sans text-sm text-muted">{bnDigits(index + 1)}</p>
          <h2 className="mt-1 font-serif text-[1.35rem] font-bold text-ink">
            <MathContent markdown={problem.title} inline />
          </h2>
          <div className="mt-4">
            <MathContent markdown={problem.statement_md} />
          </div>
          <div className="mt-6">
            <Reveal label="Reveal answers">
              <MathContent markdown={problem.solution_md} />
            </Reveal>
          </div>
        </li>
      ))}
    </ol>
  );
}

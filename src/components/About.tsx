import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="py-16 min-[821px]:py-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="About" title={resume.aboutHeading} />
        </Reveal>
        <Reveal className="grid items-start gap-12 min-[821px]:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="text-[19px] text-[#3b3858]">{resume.summary}</p>
            <ul className="mt-6 flex list-none flex-wrap gap-2">
              {resume.competencies.map((c) => (
                <li key={c} className="rounded-full bg-white px-3.5 py-1 text-sm text-mute shadow-[0_8px_30px_rgba(109,40,217,.08)]">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-3.5">
            {resume.facts.map((f) => (
              <div key={f.value} className="rounded-[18px] bg-white px-6 py-[22px] shadow-[0_8px_30px_rgba(109,40,217,.08)]">
                <b className="text-brand block font-display text-[34px] leading-tight font-bold">{f.value}</b>
                <span className="text-sm text-mute">{f.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

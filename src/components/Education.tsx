import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { degree, school, years } = resume.education;
  return (
    <section id="education" className="pb-16 min-[821px]:pb-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="Education" title="Where I studied." />
        </Reveal>
        <Reveal className="flex max-w-[640px] items-center gap-5 rounded-[20px] bg-white p-7 shadow-[0_8px_30px_rgba(109,40,217,.08)]">
          <span aria-hidden className="text-[44px]">🎓</span>
          <div>
            <h3 className="font-display text-[21px] leading-snug font-bold">{degree}</h3>
            <p className="text-mute">
              {school} · {years}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

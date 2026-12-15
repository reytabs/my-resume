import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="pb-16 min-[821px]:pb-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="Skills" title="The toolbox." />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(190px,1fr))] gap-5">
          {resume.skillGroups.map((g) => (
            <Reveal
              key={g.title}
              className="rounded-[20px] border border-transparent bg-white p-[26px] shadow-[0_8px_30px_rgba(109,40,217,.08)] hover:-translate-y-1.5 hover:border-brand-2/40 hover:shadow-[0_18px_40px_rgba(109,40,217,.16)]"
            >
              <h3 className="mb-3 font-display text-[19px] font-bold">{g.title}</h3>
              {g.skills.map((s) => (
                <span key={s} className="mr-1.5 mb-1.5 inline-block rounded-full bg-brand-1/8 px-3 py-1 text-[13px] font-medium text-brand-1">
                  {s}
                </span>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

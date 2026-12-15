import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="bg-ink py-16 text-white min-[821px]:py-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="Experience" title="Where I've worked." light />
        </Reveal>
        <div className="grid gap-5">
          {resume.jobs.map((j) => (
            <Reveal
              key={`${j.company}-${j.start}`}
              className="grid gap-2.5 rounded-[20px] border border-white/10 bg-white/6 p-7 min-[821px]:grid-cols-[150px_1fr] min-[821px]:gap-7"
            >
              <div className="text-brand-light font-display text-[22px] leading-snug font-bold">
                {j.start} – {j.end}
                {j.type && <small className="mt-1 block font-sans text-[13px] font-normal text-[#a9a6c9]">{j.type}</small>}
              </div>
              <div>
                <h3 className="font-display text-[22px] font-bold">{j.role}</h3>
                <div className="mt-0.5 mb-3 font-medium text-[#f9a8d4]">{j.company}</div>
                <ul className="list-disc space-y-1 pl-[18px] text-[15.5px] text-[#cfcde6]">
                  {j.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

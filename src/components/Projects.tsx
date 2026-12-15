import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="py-16 min-[821px]:py-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="Projects" title="Things I've built." />
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {resume.projects.map((p, i) => (
            <Reveal
              key={p.name}
              className="rounded-[20px] border border-transparent bg-white p-[26px] shadow-[0_8px_30px_rgba(109,40,217,.08)] hover:-translate-y-1.5 hover:border-brand-2/40 hover:shadow-[0_18px_40px_rgba(109,40,217,.16)]"
            >
              <span className="font-display text-[13px] font-bold text-brand-2">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mb-3 font-display text-[19px] font-bold">{p.name}</h3>
              <small className="mb-1 block text-mute">{p.company}</small>
              <p className="mt-2 mb-3.5 text-[15px] text-mute">{p.description}</p>
              {p.tech.map((t) => (
                <span key={t} className="mr-1.5 mb-1.5 inline-block rounded-full bg-brand-1/8 px-3 py-1 text-[13px] font-medium text-brand-1">
                  {t}
                </span>
              ))}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

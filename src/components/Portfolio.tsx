import Image from "next/image";
import { resume } from "@/data/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function ExternalLinkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-4 w-4 shrink-0">
      <path d="M14 4h6v6" />
      <path d="M20 4 10 14" />
      <path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="pb-16 min-[821px]:pb-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal>
          <SectionHeading label="Portfolio" title="Websites I've worked on." />
        </Reveal>
        <div className="flex flex-wrap justify-center gap-5">
          {resume.portfolio.map((site) => (
            <Reveal
              key={site.url}
              className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.334px)]"
            >
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full overflow-hidden rounded-[20px] border border-transparent bg-white no-underline shadow-[0_8px_30px_rgba(109,40,217,.08)] transition hover:-translate-y-1.5 hover:border-brand-2/40 hover:shadow-[0_18px_40px_rgba(109,40,217,.16)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-paper">
                  <Image
                    src={site.image}
                    alt={`Screenshot of ${site.name}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-[22px] py-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-[18px] font-bold text-ink">{site.name}</h3>
                    <p className="truncate text-sm text-mute">{site.domain}</p>
                  </div>
                  <span className="text-brand-1 transition group-hover:text-brand-2">
                    <ExternalLinkIcon />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

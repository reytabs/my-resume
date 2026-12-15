import { resume } from "@/data/resume";
import { ContactForm } from "./ContactForm";
import { GithubIcon } from "./GithubIcon";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section id="contact" className="pb-16 min-[821px]:pb-[92px]">
      <div className="mx-auto max-w-[1140px] px-6">
        <Reveal className="bg-brand grid items-center gap-10 rounded-[32px] px-6 py-10 text-white min-[821px]:grid-cols-2 min-[821px]:px-12 min-[821px]:py-16">
          <div>
            <h2 className="mb-3 font-display text-[clamp(32px,4.5vw,50px)] leading-[1.1] font-bold tracking-[-0.02em]">
              Have a project in mind?
            </h2>
            <p>
              Email me at{" "}
              <a href={`mailto:${resume.email}`} className="font-bold text-white underline">
                {resume.email}
              </a>{" "}
              or send a note.
            </p>
            <a
              href={resume.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kevin on GitHub"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 text-sm font-medium text-white no-underline transition hover:bg-white/30"
            >
              <GithubIcon /> github.com/reytabs93
            </a>
          </div>
          <ContactForm email={resume.email} />
        </Reveal>
      </div>
    </section>
  );
}

import { resume } from "@/data/resume";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Work" },
  { href: "#portfolio", label: "Portfolio" },
];

export function Nav() {
  return (
    <nav className="sticky top-0 z-10 border-b border-brand-1/10 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[68px] max-w-[1140px] items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5 font-display text-xl font-bold text-ink no-underline">
          <span className="bg-brand grid h-9 w-9 place-items-center rounded-[10px] text-sm text-white">
            {resume.initials}
          </span>
          Kevin Tabada
        </a>
        <ul className="flex list-none items-center gap-1.5">
          {links.map((l) => (
            <li key={l.href} className="hidden min-[821px]:block">
              <a
                href={l.href}
                className="rounded-full px-3.5 py-2 text-[15px] font-medium text-mute no-underline hover:bg-brand-1/8 hover:text-brand-1"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              className="rounded-full bg-ink px-3.5 py-2 text-[15px] font-medium text-white no-underline hover:bg-brand-1"
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

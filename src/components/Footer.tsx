import { resume } from "@/data/resume";
import { GithubIcon } from "./GithubIcon";

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-3 py-9 text-center text-sm text-mute">
      <a
        href={resume.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="text-mute transition hover:text-brand-1"
      >
        <GithubIcon className="h-6 w-6" />
      </a>
      <p>
        © {resume.copyrightYear} {resume.name} · {resume.location}
      </p>
    </footer>
  );
}

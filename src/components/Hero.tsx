import { resume } from "@/data/resume";

export function Hero() {
  return (
    <header className="bg-brand relative overflow-hidden text-white">
      <span aria-hidden className="absolute -top-40 -right-[120px] h-[480px] w-[480px] rounded-full bg-white/12" />
      <span aria-hidden className="absolute -bottom-[130px] -left-[90px] h-[300px] w-[300px] rounded-full bg-white/12" />
      <div className="relative mx-auto grid max-w-[1140px] items-center gap-10 px-6 pt-14 pb-[70px] min-[821px]:grid-cols-[1.3fr_.7fr] min-[821px]:pt-24 min-[821px]:pb-[110px]">
        <div>
          <span className="mb-[22px] inline-block rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium">
            <span aria-hidden>📍</span> {resume.location}
          </span>
          <h1 className="font-display text-[clamp(44px,7vw,88px)] leading-none font-bold tracking-[-0.03em]">
            {resume.heroHeadline[0]}
            <br />
            {resume.heroHeadline[1]}
          </h1>
          <p className="mt-6 mb-[34px] max-w-[560px] text-xl opacity-95">{resume.heroSubline}</p>
          <a
            href="#contact"
            className="mr-2.5 mb-2.5 inline-block rounded-full border-2 border-white bg-white px-[30px] py-[15px] font-display font-bold text-brand-1 no-underline transition hover:-translate-y-[3px] hover:shadow-[0_12px_24px_rgba(0,0,0,.2)]"
          >
            Let&apos;s talk
          </a>
          <a
            href="#projects"
            className="mr-2.5 mb-2.5 inline-block rounded-full border-2 border-white px-[30px] py-[15px] font-display font-bold text-white no-underline transition hover:-translate-y-[3px] hover:shadow-[0_12px_24px_rgba(0,0,0,.2)]"
          >
            See my work
          </a>
        </div>
        <div
          aria-hidden
          className="avatar-morph hidden aspect-square w-[min(300px,70vw)] place-items-center justify-self-center rounded-[36%_64%_58%_42%/45%_40%_60%_55%] border-[3px] border-white/50 bg-white/18 font-display text-[96px] font-bold min-[821px]:grid"
        >
          {resume.initials}
        </div>
      </div>
    </header>
  );
}

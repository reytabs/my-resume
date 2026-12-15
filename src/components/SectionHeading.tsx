interface SectionHeadingProps {
  label: string;
  title: string;
  light?: boolean;
}

export function SectionHeading({ label, title, light = false }: SectionHeadingProps) {
  return (
    <>
      <span
        className={`font-display text-[13px] font-bold uppercase tracking-[0.16em] ${light ? "text-brand-light" : "text-brand"}`}
      >
        {label}
      </span>
      <h2 className="mt-2 mb-10 font-display text-[clamp(32px,4.5vw,50px)] leading-[1.1] font-bold tracking-[-0.02em]">
        {title}
      </h2>
    </>
  );
}

const SectionTitle = ({
  bgText,
  mainText,
  index,
}: {
  bgText: string;
  mainText: string;
  index?: string;
}) => {
  return (
    <div className="mb-10 md:mb-14">
      <div className="flex items-end justify-between gap-4 border-b border-[var(--line)] pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.28em] text-sec">
            {index ?? "Studio"} / {bgText}
          </p>
          <h1 className="font-display mt-3 text-5xl leading-[0.9] tracking-tight text-dark md:text-7xl">
            {mainText}
          </h1>
        </div>
        <span className="hidden font-display text-6xl italic text-primary/80 md:block">
          {index ?? "00"}
        </span>
      </div>
    </div>
  );
};

export default SectionTitle;

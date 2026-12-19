const SmallSectionTitle = ({
  bgText,
  mainText,
}: {
  bgText: string;
  mainText: string;
}) => {
  return (
    <div className="mb-4 flex items-baseline justify-between gap-3">
      <p className="text-[11px] uppercase tracking-[0.24em] text-sec">{bgText}</p>
      <span className="font-display text-2xl italic text-primary">{mainText}</span>
    </div>
  );
};

export default SmallSectionTitle;

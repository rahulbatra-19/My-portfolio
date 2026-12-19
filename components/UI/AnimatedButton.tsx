"use client";

type AnimatedButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  buttonText: string;
};

const AnimatedButton = ({ buttonText, ...props }: AnimatedButtonProps) => {
  return (
    <button
      className="group mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-[0.18em] text-dark cursor-pointer"
      {...props}
    >
      <span className="border-b border-dark/30 pb-1 transition-colors group-hover:border-primary group-hover:text-primary">
        {buttonText}
      </span>
      <span className="translate-x-0 transition-transform group-hover:translate-x-1">
        →
      </span>
    </button>
  );
};

export default AnimatedButton;

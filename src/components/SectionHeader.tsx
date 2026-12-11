type Props = {
  num: string;
  title: string;
  subtitle?: string;
};

export default function SectionHeader({ num, title, subtitle }: Props) {
  return (
    <div className="reveal mb-12 md:mb-16">
      <div className="flex items-center gap-3 mb-3">
        <span className="font-mono text-sm text-[var(--color-accent)]">{num}.</span>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h2>
        <div className="hidden sm:block flex-1 h-px bg-gradient-to-r from-[var(--color-border)] to-transparent ml-2" />
      </div>
      {subtitle && (
        <p className="text-[var(--color-muted)] text-sm md:text-base max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

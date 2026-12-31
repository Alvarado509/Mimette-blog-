interface BrandWordmarkProps {
  className?: string;
}

export function BrandWordmark({ className = 'text-[1.65rem]' }: BrandWordmarkProps) {
  return (
    <span
      className={`font-serif font-semibold tracking-[-0.03em] text-[#302824] whitespace-nowrap shrink-0 inline-flex items-baseline leading-none select-none ${className}`}
    >
      Mimette
      <span className="text-[#B83A50]" aria-hidden="true">
        .
      </span>
    </span>
  );
}

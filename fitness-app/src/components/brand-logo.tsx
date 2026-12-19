type BrandLogoProps = {
  className?: string;
  href?: string;
};

export function BrandLogo({ className = "", href = "#" }: BrandLogoProps) {
  return (
    <a
      href={href}
      aria-label="Goodform home"
      className={`inline-flex items-center gap-2.5 text-xl font-semibold tracking-tight text-foreground ${className}`}
    >
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"
      >
        <svg viewBox="0 0 32 32" fill="none" className="size-6">
          <path
            d="M16 26s-10-5.8-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 26 13c0 7.2-10 13-10 13Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 16h4l2-4 3 8 2-4h3"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>goodform</span>
    </a>
  );
}

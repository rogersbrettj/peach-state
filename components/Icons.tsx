type IconProps = { className?: string };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function PhoneIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path {...base} d="M7.2 3.5 4.8 4.6c-1 .5-1.5 1.6-1.2 2.7 1.8 6.2 6.7 11.1 12.9 12.9 1.1.3 2.2-.2 2.7-1.2l1.1-2.4-4.5-2-1.4 2c-3.1-1.4-5.6-3.9-7-7l2-1.4-2.2-4.7Z" />
    </svg>
  );
}

export function ArrowIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path {...base} d="M4 10h12m-5-5 5 5-5 5" />
    </svg>
  );
}

export function CheckIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <path {...base} d="m4 10 4 4 8-9" />
    </svg>
  );
}

export function SparkleIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path {...base} d="M12 2c.5 5.4 3.3 8.2 8 8-4.7-.2-7.5 2.6-8 8-.5-5.4-3.3-8.2-8-8 4.7.2 7.5-2.6 8-8Zm7 14c.2 2.7 1.5 4 4 4-2.5 0-3.8 1.3-4 4-.2-2.7-1.5-4-4-4 2.5 0 3.8-1.3 4-4Z" />
    </svg>
  );
}

export function MenuIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path {...base} d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon({ className = "h-6 w-6" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path {...base} d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

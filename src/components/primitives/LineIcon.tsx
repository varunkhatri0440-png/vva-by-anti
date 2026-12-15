type IconName =
  | "arrow-right"
  | "arrow-up-right"
  | "phone"
  | "chat"
  | "menu"
  | "close"
  | "chevron-down"
  | "plus"
  | "minus";

interface LineIconProps {
  name: IconName;
  className?: string;
}

export function LineIcon({ name, className = "h-4 w-4" }: LineIconProps) {
  switch (name) {
    case "arrow-right":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M4 12h15" />
          <path d="m14 7 5 5-5 5" />
        </svg>
      );
    case "arrow-up-right":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M7 17 17 7" />
          <path d="M9 7h8v8" />
        </svg>
      );
    case "phone":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4Z" />
        </svg>
      );
    case "chat":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M20 11.5a7.5 7.5 0 0 1-11.2 6.5L4 19.5l1.6-4.4A7.5 7.5 0 1 1 20 11.5Z" />
        </svg>
      );
    case "menu":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M3 8h18" />
          <path d="M3 16h18" />
        </svg>
      );
    case "close":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M5 5 19 19" />
          <path d="M19 5 5 19" />
        </svg>
      );
    case "chevron-down":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "plus":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        </svg>
      );
    case "minus":
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          className={className}
        >
          <path d="M5 12h14" />
        </svg>
      );
  }
}

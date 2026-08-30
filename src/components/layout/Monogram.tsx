import { cn } from "@/lib/utils";

/** The PM monogram, redrawn as inline SVG so it stays crisp and themeable. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      className={cn("h-5 w-auto", className)}
      fill="none"
      role="img"
      aria-label="Pariansh Mahajan"
    >
      <path
        d="M2 42V2h16.5c6.9 0 11.5 4 11.5 10.2S25.4 22.5 18.5 22.5H9.6V42H2Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M30 2v40M30 2l16 28L62 2v40" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

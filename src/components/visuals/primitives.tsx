import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Shared building blocks so the project visuals read as one family without repeating a motif. */

export function Frame({
  children,
  className,
  grid = 34,
  glow = true,
}: {
  children: ReactNode;
  className?: string;
  grid?: number;
  glow?: boolean;
}) {
  // `--art-scale` is set by the consumer so one composition reads at both
  // thumbnail and hero size without a second layout.
  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-slab", className)}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,240,236,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,236,0.04) 1px, transparent 1px)",
          backgroundSize: `${grid}px ${grid}px`,
        }}
      />
      {glow ? (
        <div aria-hidden className="absolute -top-20 -right-12 h-60 w-60 rounded-full bg-signal/[0.09] blur-[80px]" />
      ) : null}
      <div
        className="absolute inset-0 grid place-items-center p-5 sm:p-7"
        style={{ transform: "scale(var(--art-scale, 1))" }}
      >
        {children}
      </div>
    </div>
  );
}

/** A windowed panel, used where the project really is a screen. */
export function Panel({
  title,
  children,
  className,
  tone = "dark",
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "w-full max-w-[26rem] overflow-hidden rounded-lg border shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)]",
        tone === "dark" ? "border-edge bg-void" : "border-bone/15 bg-[#14161b]",
        className,
      )}
    >
      {title ? (
        <div className="flex items-center gap-2 border-b border-edge bg-raise px-3 py-2">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
            <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
          </span>
          <span className="u-mono ml-1 text-[8px] text-dim">{title}</span>
        </div>
      ) : null}
      <div className="p-3">{children}</div>
    </div>
  );
}

export function Line({ w = 60, tone = "dim" }: { w?: number; tone?: "dim" | "bone" | "signal" }) {
  return (
    <span
      className={cn(
        "block h-1 rounded-full",
        tone === "signal" ? "bg-signal" : tone === "bone" ? "bg-bone/50" : "bg-bone/12",
      )}
      style={{ width: `${w}%` }}
    />
  );
}

export function Tag({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span
      className={cn(
        "u-mono rounded px-1.5 py-0.5 text-[7px] leading-none",
        active ? "bg-signal text-void" : "border border-edge text-dim",
      )}
    >
      {children}
    </span>
  );
}

export function Caption({ children }: { children: ReactNode }) {
  return <span className="u-mono absolute bottom-3.5 left-4 text-[8px] text-dim">{children}</span>;
}

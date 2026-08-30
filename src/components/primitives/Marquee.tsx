import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * CSS-only infinite marquee. Content is rendered twice and the track translates
 * exactly -50%, so the loop is seamless without any JS on the scroll path.
 */
export function Marquee({
  children,
  duration = 40,
  direction = "left",
  pauseOnHover = false,
  className,
  fade = false,
}: {
  children: ReactNode;
  duration?: number;
  direction?: "left" | "right";
  pauseOnHover?: boolean;
  className?: string;
  fade?: boolean;
}) {
  return (
    <div className={cn("u-marquee relative overflow-hidden", fade && "u-edge-fade", className)}>
      <div
        className="u-marquee-track"
        data-direction={direction}
        data-pause={pauseOnHover ? "true" : "false"}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

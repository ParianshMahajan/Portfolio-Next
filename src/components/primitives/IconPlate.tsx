import Image from "next/image";
import { needsInvert } from "@/lib/iconPlate";
import { cn } from "@/lib/utils";

/**
 * The single treatment for every technology and social mark on the site.
 * Defining it in one place is the point: mixing plate colours per logo made the
 * stack read as a jumble.
 */
const SIZES = {
  sm: { plate: "h-7 w-7 rounded-[9px]", icon: "h-[17px] w-[17px]" },
  md: { plate: "h-9 w-9 rounded-[11px]", icon: "h-[22px] w-[22px]" },
  lg: { plate: "h-14 w-14 rounded-2xl md:h-16 md:w-16", icon: "h-8 w-8 md:h-9 md:w-9" },
} as const;

export function IconPlate({
  src,
  alt = "",
  size = "sm",
  muted = false,
  className,
}: {
  src: string;
  alt?: string;
  size?: keyof typeof SIZES;
  muted?: boolean;
  className?: string;
}) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center border transition-colors duration-500",
        s.plate,
        muted ? "border-edge/40 bg-transparent" : "border-edge bg-[#0e1116]",
        className,
      )}
    >
      <span className={cn("relative", s.icon)}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="48px"
          className={cn(
            "object-contain transition-opacity duration-500",
            needsInvert(src) && "invert",
            muted && "opacity-35 grayscale",
          )}
        />
      </span>
    </span>
  );
}

/** Same footprint, for entries with no logo. */
export function DotPlate({ size = "sm", muted = false }: { size?: keyof typeof SIZES; muted?: boolean }) {
  const s = SIZES[size];
  return (
    <span
      className={cn(
        "grid shrink-0 place-items-center border transition-colors duration-500",
        s.plate,
        muted ? "border-edge/40 bg-transparent" : "border-edge bg-[#0e1116]",
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", muted ? "bg-dim/50" : "bg-signal")} />
    </span>
  );
}

import Image from "next/image";
import { cn } from "@/lib/utils";

/** The furnished PM mark. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span className={cn("relative block h-5 w-[19px]", className)}>
      <Image
        src="/img/logo.png"
        alt="Pariansh Mahajan"
        fill
        sizes="32px"
        priority
        className="object-contain"
      />
    </span>
  );
}

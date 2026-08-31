"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Magnetic } from "./Magnetic";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: ReactNode;
  external?: boolean;
  variant?: "solid" | "outline" | "ghost";
  className?: string;
  download?: boolean;
};

/**
 * The site's primary CTA. Magnetic on fine pointers, with a label that swaps
 * upward on hover so the button reads as a mechanism rather than a rectangle.
 */
export function ActionLink({
  href,
  children,
  external,
  variant = "solid",
  className,
  download,
}: Props) {
  // Internal routes go through next/link so the navigation stays client side.
  const internal = !external && href.startsWith("/") && !download;
  const Tag = internal ? Link : "a";

  return (
    <Magnetic strength={0.28} className="w-full sm:w-auto">
      <Tag
        href={href}
        {...(external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
        {...(download ? { download: "" } : {})}
        data-cursor="hover"
        className={cn(
          "group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full px-5 py-3.5 text-sm font-medium transition-colors duration-500 sm:w-auto sm:justify-start sm:gap-3 sm:px-7",
          variant === "solid" && "bg-bone text-void hover:text-bone",
          variant === "outline" && "border border-edge text-bone hover:text-void",
          variant === "ghost" && "text-bone",
          className,
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 -z-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0",
            variant === "solid" ? "bg-signal" : "bg-bone",
          )}
        />
        <span className="relative z-10 grid overflow-hidden">
          <span className="col-start-1 row-start-1 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden
            className="col-start-1 row-start-1 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
          >
            {children}
          </span>
        </span>
        <ArrowUpRight
          className="relative z-10 h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </Tag>
    </Magnetic>
  );
}

import { Fragment } from "react";

/**
 * Renders **double-asterisk** spans as emphasised technical terms.
 * The project bullets mark up stack names this way so the tech reads at a glance
 * without turning every line into a chip.
 */
export function RichText({ text, className }: { text: string; className?: string }) {
  return (
    <span className={className}>
      {text.split("**").map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-bone">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>
            {part.split("`").map((chunk, j) =>
              j % 2 === 1 ? (
                <code key={j} className="u-mono rounded bg-raise px-1.5 py-0.5 text-[0.85em] text-bone">
                  {chunk}
                </code>
              ) : (
                <Fragment key={j}>{chunk}</Fragment>
              ),
            )}
          </Fragment>
        ),
      )}
    </span>
  );
}

/** Strips the markers, for places that need plain text. */
export const plain = (text: string) => text.replace(/[*`]/g, "");

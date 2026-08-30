/** Static film grain + vignette. Purely decorative, zero runtime cost. */
export function Grain() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[60]">
      <div className="u-noise absolute inset-0" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(135% 105% at 50% 18%, transparent 55%, rgba(0,0,0,0.34) 100%)",
        }}
      />
    </div>
  );
}

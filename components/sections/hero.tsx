const COLS = [140, 630, 1120, 1610];
const STEPS = 14;
const W = 430;
const H = 265;
const DX = 46;
const DY = 72;
const BOTTOM = 1000;

export function Hero() {
  return (
    <section className="relative flex h-dvh w-full shrink-0 snap-start flex-col overflow-hidden bg-background">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 2000 1200"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
      >
        {/* ponytail: generated staircase pattern, tweak COLS/STEPS/DX/DY to reshape */}
        {COLS.map((x, col) =>
          Array.from({ length: STEPS }, (_, i) => {
            const s = STEPS - 1 - i; // draw back-to-front so lower rects occlude
            return (
              <rect
                key={`${col}-${s}`}
                x={x + s * DX}
                y={BOTTOM - H - s * DY}
                width={W}
                height={H}
                strokeOpacity={0.35}
                strokeWidth={1.5}
                className="fill-background stroke-foreground transition-colors duration-100 hover:fill-primary/75"
              />
            );
          }),
        )}
      </svg>

      <div className="absolute bottom-12 left-10 z-10 sm:bottom-18 sm:left-16">
        <h1 className="text-5xl font-normal tracking-tight text-foreground sm:text-6xl">
          Full Stack Developer
        </h1>
        <p className="mt-2 text-4xl font-normal tracking-tight text-foreground/40 sm:text-5xl">
          Chayathorn Meesil
        </p>
      </div>
    </section>
  );
}

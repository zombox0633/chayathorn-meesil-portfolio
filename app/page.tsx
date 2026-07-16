const COLS = [140, 630, 1120, 1610];
const STEPS = 14;
const W = 430;
const H = 265;
const DX = 46;
const DY = 72;
const BOTTOM = 1000;

export default function Home() {
  return (
    <section className="relative flex-1 overflow-hidden bg-background">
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
                fill="var(--background)"
                stroke="var(--foreground)"
                strokeOpacity={0.35}
                strokeWidth={1.5}
              />
            );
          }),
        )}
      </svg>

      <div className="absolute bottom-10 left-10 sm:bottom-16 sm:left-16">
        <h1 className="text-5xl font-normal tracking-tight text-foreground sm:text-6xl">
          Full Stack Developer
        </h1>
        <p className="mt-2 text-4xl font-normal tracking-tight text-foreground/35 sm:text-5xl">
          Chayathorn Meesil
        </p>
      </div>
    </section>
  );
}

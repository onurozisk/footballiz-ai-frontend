// app/components/Hero.tsx (Server Component)
export default function Intro() {
  return (
    <section
      className="relative overflow-hidden"
      aria-label="Intro to Footbaliz"
    >
      {/* subtle background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        {/* gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-amber400/50 via-white to-white dark:from-amber-900/20 dark:via-gray-800 dark:to-gray-900" />
        {/* dot pattern */}
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_60%)]"
          style={{
            backgroundImage:
              "radial-gradient(#e5e7eb 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-24">
        {/* badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700 dark:border-amber-900/40 dark:bg-amber-950/40 dark:text-amber-300">
          New • Compare players instantly
        </div>

        <h1 className="mt-4 text-3xl sm:text-5xl font-bold tracking-tight">
          Football analysis, made simple.
        </h1>

        <p className="mt-4 max-w-prose text-gray-600 dark:text-gray-300">
          Footbaliz turns raw stats into clear insights. Discover form trends,
          compare players head‑to‑head, and spot hidden strengths with visuals
          built for fans and analysts.
        </p>

        {/* primary actions */}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/compare"
            className="rounded-full bg-amber-500 px-5 py-2 text-white font-semibold hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Compare players
          </a>
          <a
            href="/players"
            className="rounded-full border border-amber-500 px-5 py-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
          >
            Browse players
          </a>
        </div>

        {/* trust metrics */}
        <dl className="mt-8 grid grid-cols-2 gap-4 text-sm text-gray-600 sm:grid-cols-4 dark:text-gray-300">
          <div className="rounded-xl border p-3 dark:border-gray-800">
            <dt className="font-semibold">Coverage</dt>
            <dd className="mt-1">10k+ players</dd>
          </div>
          <div className="rounded-xl border p-3 dark:border-gray-800">
            <dt className="font-semibold">Insights</dt>
            <dd className="mt-1">xG/xA, radars</dd>
          </div>
          <div className="rounded-xl border p-3 dark:border-gray-800">
            <dt className="font-semibold">Speed</dt>
            <dd className="mt-1">Server‑rendered</dd>
          </div>
          <div className="rounded-xl border p-3 dark:border-gray-800">
            <dt className="font-semibold">Soon</dt>
            <dd className="mt-1">Live updates</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
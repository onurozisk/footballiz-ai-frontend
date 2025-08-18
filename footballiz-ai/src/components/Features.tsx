// app/components/Features.tsx
export default function Features() {
  const features = [
    {
      title: "Instant comparisons",
      desc: "Head‑to‑head radars and key stats in one view.",
    },
    {
      title: "Form tracking",
      desc: "Sparkline trends for the last 5–10 matches.",
    },
    {
      title: "Position‑aware",
      desc: "Contextual metrics for FW/MF/DF/GK.",
    },
    {
      title: "Shareable",
      desc: "Copy links and export images (soon).",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h2 className="text-xl font-semibold">Why Footbaliz?</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div key={f.title} className="rounded-2xl border p-5 shadow-sm hover:shadow-md transition-shadow">
            <div className="text-amber-600 font-semibold">{f.title}</div>
            <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

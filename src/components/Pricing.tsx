export default function Pricing() {
  const services = [
    {
      title: "Modern Landing Page",
      desc: "High-performance landing pages built with Astro, focused on speed, SEO, and conversion. Ideal for personal branding, SaaS, and product launches.",
    },
    {
      title: "Web Application Development",
      desc: "End-to-end development of scalable web applications with clean architecture, maintainable codebase, and long-term growth in mind.",
    },
    {
      title: "System & Technical Consulting",
      desc: "Architecture review, performance optimization, and technical decision support to help teams build reliable and scalable systems.",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {services.map((s) => (
        <div
          key={s.title}
          className="rounded-2xl border bg-[var(--card-bg)] border-[var(--card-border)] p-6 transition-colors"
        >
          <h3 className="text-xl font-semibold">
            {s.title}
          </h3>

          <p className="mt-3 text-[var(--muted)]">
            {s.desc}
          </p>
        </div>
      ))}
    </div>
  );
}
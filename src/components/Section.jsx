const bands = {
  white: "",
  sky: "border-y border-sky-100 bg-sky-50",
  indigo: "border-y border-indigo-100 bg-indigo-50/70",
  brand: "bg-accent text-white",
};

export default function Section({ id, title, tone = "white", children }) {
  return (
    <div className={bands[tone]}>
      <section id={id} className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <h2
          className={`mb-8 text-3xl font-bold tracking-tight ${
            tone === "brand" ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
        {children}
      </section>
    </div>
  );
}

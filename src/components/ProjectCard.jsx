import TechIcon from "./TechIcon.jsx";

function LinkButton({ href, children, primary, label }) {
  return (
    <a
      href={href}
      aria-label={`${label} (opens in a new tab)`}
      target="_blank"
      rel="noreferrer"
      className={
        primary
          ? "rounded-lg bg-accent px-3.5 py-2 text-white shadow-sm hover:bg-sky-800"
          : "rounded-lg bg-white px-3.5 py-2 text-ink shadow-sm ring-1 ring-line hover:ring-slate-300"
      }
    >
      {children}
    </a>
  );
}

export default function ProjectCard({ project }) {
  const { title, kind, summary, points, stack, live, repo, featured, image, imageAlt, frame, frameLabel } = project;

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 transition-shadow hover:shadow-md ${
        featured ? "ring-accent/40 md:col-span-2" : "ring-line"
      }`}
    >
      {image && (
        <div
          className={`relative overflow-hidden border-b border-line bg-gradient-to-br from-sky-50 via-slate-50 to-slate-100 px-[6%] ${
            frame === "browser" ? "pt-[5%]" : "flex flex-col justify-center py-[4%]"
          } ${
            featured ? "aspect-video md:aspect-[2/1]" : "aspect-[16/10]"
          }`}
        >
          {/* One shared "window" for every project image, so code panels and screenshots match. */}
          <div className="overflow-hidden rounded-xl bg-white shadow-xl shadow-slate-900/10 ring-1 ring-slate-900/10">
            {frame === "browser" && (
              <div className="flex items-center gap-1.5 border-b border-line bg-surface px-3.5 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-slate-300" aria-hidden="true" />
                <span className="ml-2 truncate text-xs text-muted" aria-hidden="true">
                  {frameLabel}
                </span>
              </div>
            )}
            <img
              src={image}
              alt={imageAlt}
              loading={featured ? "eager" : "lazy"}
              decoding="async"
              className="block w-full"
            />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-accent">
          {featured && (
            <span className="rounded-full bg-accent-soft px-2 py-0.5 normal-case tracking-normal">
              Featured
            </span>
          )}
          {kind}
        </p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{title}</h3>
        <p className="mt-3 leading-relaxed text-muted">{summary}</p>

        <ul className="mt-4 space-y-2 text-sm text-muted">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60"
                aria-hidden="true"
              />
              <span>{p}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
          {stack.map((s) => (
            <li
              key={s}
              className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-sm font-medium text-muted ring-1 ring-line"
            >
              <TechIcon name={s} />
              {s}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6 text-sm font-semibold">
          {live && (
            <LinkButton href={live} primary label={`Live site for ${title}`}>
              Live site ↗
            </LinkButton>
          )}
          <LinkButton href={repo} label={`Code for ${title}`}>
            Code ↗
          </LinkButton>
        </div>
      </div>
    </article>
  );
}

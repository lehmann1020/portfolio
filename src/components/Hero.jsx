import { profile } from "../data/content.js";

export default function Hero({ onOpenResume }) {
  return (
    <div className="hero-glow">
      <section
        id="top"
        className="mx-auto flex max-w-5xl flex-col-reverse items-start gap-10 px-5 pt-12 pb-12 sm:pt-16 sm:pb-16 md:flex-row md:items-center md:justify-between"
      >
        <div className="md:max-w-2xl">
          <p className="text-sm font-semibold text-accent">{profile.headline}</p>
          <h1 className="mt-3 bg-gradient-to-r from-sky-700 via-sky-700 to-indigo-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted sm:text-xl">{profile.tagline}</p>
          {profile.resume && (
            <a
              href={profile.resume}
              onClick={onOpenResume}
              className="mt-5 inline-block text-base font-semibold text-accent hover:underline sm:hidden"
            >
              View résumé →
            </a>
          )}
        </div>

        <img
          src={profile.photo}
          alt={profile.photoAlt}
          width="640"
          height="640"
          fetchPriority="high"
          className="h-32 w-32 shrink-0 rounded-full object-cover shadow-lg ring-4 ring-white outline outline-1 outline-sky-200 sm:h-40 sm:w-40 md:h-60 md:w-60"
        />
      </section>
    </div>
  );
}

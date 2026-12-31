import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Section from "./components/Section.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ResumeViewer from "./components/ResumeViewer.jsx";
import TechIcon from "./components/TechIcon.jsx";
import { useState } from "react";
import { profile, about, skills, projects } from "./data/content.js";

const skillTone = {
  card: "bg-indigo-50 ring-indigo-200",
  head: "text-indigo-800",
  dot: "bg-indigo-500",
  chip: "ring-indigo-200",
};

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openResume = (e) => {
    e.preventDefault(); // a plain click opens the preview; middle-click or copy-link still reaches the PDF
    setResumeOpen(true);
  };

  return (
    <>
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-20 focus:rounded-lg focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to projects
      </a>
      <Nav onOpenResume={openResume} />
      <main>
        <Hero onOpenResume={openResume} />

        <Section id="projects" title="Projects" tone="sky">
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={p.title} project={p} />
            ))}
          </div>
        </Section>

        <Section id="skills" title="Skills">
          <div className="grid gap-5 sm:grid-cols-2">
            {skills.map((g) => {
              const t = skillTone;
              return (
              <div key={g.group} className={`rounded-2xl p-5 ring-1 sm:last:odd:col-span-2 ${t.card}`}>
                <h3 className={`flex items-center gap-2 text-sm font-semibold ${t.head}`}>
                  <span className={`h-2 w-2 rounded-full ${t.dot}`} aria-hidden="true" />
                  {g.group}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((item) => (
                    <li
                      key={item}
                      className={`inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm font-medium text-ink ring-1 ${t.chip}`}
                    >
                      <TechIcon name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        </Section>

        <Section id="about" title="About" tone="sky">
          <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Contact" tone="brand">
          <p className="max-w-xl text-lg text-sky-50">
            Want to talk about a role or a project? Reach out.
          </p>
          {profile.email && (
            <p className="mt-3">
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-white underline decoration-white/40 underline-offset-4 hover:decoration-white"
              >
                {profile.email}
              </a>
            </p>
          )}
          <ul className="mt-6 flex flex-wrap gap-3 text-sm font-semibold">
            {profile.email && (
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="rounded-lg bg-white px-4 py-2.5 text-accent shadow-sm hover:bg-sky-50"
                >
                  Email me
                </a>
              </li>
            )}
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-white/10 px-4 py-2.5 text-white ring-1 ring-white/40 hover:bg-white/20"
              >
                GitHub ↗
              </a>
            </li>
            {profile.linkedin && (
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg bg-white/10 px-4 py-2.5 text-white ring-1 ring-white/40 hover:bg-white/20"
                >
                  LinkedIn ↗
                </a>
              </li>
            )}
            {profile.resume && (
              <li>
                <a
                  href={profile.resume}
                  onClick={openResume}
                  className="rounded-lg bg-white/10 px-4 py-2.5 text-white ring-1 ring-white/40 hover:bg-white/20"
                >
                  View resume
                </a>
              </li>
            )}
          </ul>
        </Section>
      </main>

      <footer className="bg-slate-900 text-sm text-slate-300">
        <div className="mx-auto max-w-5xl px-5 py-8">
          © {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
        </div>
      </footer>

      <ResumeViewer open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}

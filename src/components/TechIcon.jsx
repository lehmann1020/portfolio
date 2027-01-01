import {
  siAxios,
  siBootstrap,
  siCypress,
  siDjango,
  siDocker,
  siGithubactions,
  siHtml5,
  siJavascript,
  siJest,
  siNginx,
  siPostgresql,
  siPython,
  siPytest,
  siReact,
  siReactrouter,
  siRedis,
  siRender,
  siSupabase,
  siTailwindcss,
  siVercel,
  siVite,
} from "simple-icons";

// Official brand logos (from the simple-icons package), keyed by the exact label used in content.js.
const brand = {
  React: siReact,
  "React 19": siReact,
  "React Router": siReactrouter,
  Vite: siVite,
  Tailwind: siTailwindcss,
  "Tailwind CSS": siTailwindcss,
  Bootstrap: siBootstrap,
  "React Bootstrap": siBootstrap,
  axios: siAxios,
  JavaScript: siJavascript,
  "HTML & CSS": siHtml5,
  Python: siPython,
  Django: siDjango,
  "Django REST": siDjango,
  "Django REST Framework": siDjango,
  "Django tests": siDjango,
  PostgreSQL: siPostgresql,
  Redis: siRedis,
  Supabase: siSupabase,
  "Edge Functions": siSupabase,
  Docker: siDocker,
  "Docker Compose": siDocker,
  Nginx: siNginx,
  "GitHub Actions": siGithubactions,
  Vercel: siVercel,
  Render: siRender,
  pytest: siPytest,
  Jest: siJest,
  Cypress: siCypress,
};

// Simple line icons for items with no logo (AWS's logo is not in the package) or no brand at all (concepts).
const glyphs = {
  cloud: <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />,
  lock: (
    <>
      <rect x="3" y="11" width="18" height="11" rx="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </>
  ),
  code: (
    <>
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="16" y2="17" />
    </>
  ),
};

const generic = {
  "AWS EC2": "cloud",
  "REST APIs": "code",
  OOP: "code",
  "Token auth": "lock",
  "Row Level Security": "lock",
  "SQL migrations": "database",
  CSV: "file",
};

// Decorative: the label next to it already says what the technology is, so screen readers skip the icon.
export default function TechIcon({ name }) {
  const b = brand[name];
  if (b) {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" fill={`#${b.hex}`} aria-hidden="true" focusable="false">
        <path d={b.path} />
      </svg>
    );
  }
  const g = glyphs[generic[name]];
  if (g) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px] shrink-0 text-slate-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        {g}
      </svg>
    );
  }
  return null;
}

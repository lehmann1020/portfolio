import { useEffect, useState } from "react";
import { profile } from "../data/content.js";

const links = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Nav({ onOpenResume }) {
  const [active, setActive] = useState("");

  // Scroll-spy: the active link is the last section whose top has passed just under the sticky header.
  useEffect(() => {
    const ids = links.map((l) => l.href.slice(1));
    let frame = 0;
    const update = () => {
      frame = 0;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(atBottom ? ids[ids.length - 1] : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg/85 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3.5 text-sm"
      >
        <a
          href="#top"
          aria-label={`${profile.name}, back to top`}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0 });
          }}
          className="group mr-auto hidden shrink-0 items-center gap-3 rounded-lg sm:flex"
        >
          <img src="/favicon.svg" alt="" width="36" height="36" className="h-9 w-9" />
          <span className="font-semibold text-ink group-hover:text-accent">{profile.name}</span>
        </a>
        <ul className="flex w-full justify-between gap-4 font-medium text-muted sm:w-auto sm:justify-start sm:gap-7">
          {links.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`border-b-2 pb-1 hover:text-accent ${
                    isActive ? "border-accent text-accent" : "border-transparent"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>
        {profile.resume && (
          <a
            href={profile.resume}
            onClick={onOpenResume}
            className="ml-7 hidden shrink-0 rounded-lg bg-accent px-3 py-1.5 font-semibold text-white shadow-sm hover:bg-sky-800 sm:block"
          >
            Resume
          </a>
        )}
      </nav>
    </header>
  );
}

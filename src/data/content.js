// Edit this file to change what the site says. Everything else reads from here.

import profilePhoto from "../assets/profile.webp";
import mandarinImg from "../assets/projects/mandarin.webp";
import djangoImg from "../assets/projects/django.webp";
import pokedexImg from "../assets/projects/pokedex.webp";
import oopImg from "../assets/projects/oop.webp";
// BookWorm's image is a screenshot of the live app (Dec 2026). Its free Supabase project pauses after
// about a week of inactivity, so load the app once before sharing it. The old Row Level Security panel
// image is not used any more.
import bookwormImg from "../assets/projects/bookworm.webp";

export const profile = {
  name: "Matthew Lehmann",
  handle: "lehmann1020",
  headline: "Full-stack developer",
  photo: profilePhoto,
  photoAlt: "Portrait of Matthew Lehmann, smiling, wearing a navy suit and striped tie.",
  tagline:
    "I build full-stack web applications with Django, React and PostgreSQL, and deploy them across AWS, Render, Vercel and GitHub Pages, using Docker and Nginx where the project calls for it.",
  github: "https://github.com/lehmann1020",
  linkedin: "https://www.linkedin.com/in/matthewjlehmann/",
  email: "matthewjlehmann1@gmail.com",
  // Resume: PLACEHOLDER. The links show in the nav, hero and contact section and open a preview window with a
  // Download button. Until the PDF exists, the preview says "Resume coming soon". The file does not
  // exist yet, so it 404s until you add it. Put your PDF (no phone number or home city) in the "public"
  // folder as Matthew-Lehmann-Resume.pdf. Set this to "" to hide every Resume link again.
  resume: "/Matthew-Lehmann-Resume.pdf",
  location: "", // TODO: optional, e.g. "Chicago, IL"
};

export const about = [
  "I'm a U.S. Army veteran and a full-stack software engineer, a graduate of Code Platoon's AI Full Stack Software Engineering program. I'm now looking for a junior software engineer role.",
  "I came to software from a varied career. In the Army I was a cryptologic linguist with Special Operations ground forces, and I've also worked as a Linux system administrator and a financial advisor. I hold a master's in finance from Harvard University and bachelor's degrees in mathematics and in Chinese and Italian, and I studied Arabic at the Defense Language Institute.",
  "That background shapes how I build. My main project, Mandarin Match, grew out of my own years of learning Chinese. It's a vocabulary app where you create categories from a pool of more than 5,000 HSK words and practice them with a tile-matching game. I took it from design to a tested, deployed app, with a React front end, a Django REST API and a PostgreSQL database, and I run it myself on AWS with Docker and Nginx.",
];

export const skills = [
  { group: "Front end", items: ["React", "JavaScript", "HTML & CSS", "Tailwind CSS", "Vite", "React Router"] },
  { group: "Back end", items: ["Python", "Django", "Django REST Framework", "Supabase", "REST APIs", "Token auth"] },
  { group: "Data", items: ["PostgreSQL", "Redis", "SQL migrations", "Row Level Security"] },
  { group: "DevOps", items: ["Docker", "Docker Compose", "Nginx", "AWS EC2", "GitHub Actions", "Vercel", "Render"] },
  { group: "Testing", items: ["pytest", "Django tests", "Cypress", "Jest"] },
];

// live: null hides the Live button. repo repos are created under github.com/lehmann1020.
export const projects = [
  {
    title: "Mandarin Match",
    kind: "Full stack · Self-hosted on AWS",
    featured: true,
    summary:
      "A Chinese vocabulary app: build categories from an HSK 1-6 word pool, then practice with a tile-matching game.",
    points: [
      "Django REST API with cookie-based token auth and per-user data; third-party API calls cached in Redis",
      "Four Docker Compose services behind Nginx, HTTPS from Let's Encrypt, CI on every push",
    ],
    stack: ["React", "Vite", "Tailwind", "Django REST", "PostgreSQL", "Redis", "Nginx", "Docker", "AWS EC2"],
    image: mandarinImg,
    frame: "browser",
    frameLabel: "Mandarin Match · Categories",
    imageAlt:
      "Mandarin Match category page: a grid of vocabulary categories, each with an Unsplash cover photo and photographer credit, plus Play, Edit and Delete links.",
    live: "https://mandarin-match.duckdns.org",
    repo: "https://github.com/lehmann1020/Mandarin_Match",
  },
  {
    title: "BookWorm",
    kind: "Full stack · Supabase + Vercel",
    featured: false,
    summary:
      "Browse books by genre, keep a private library, and write public reading logs.",
    points: [
      "Supabase Auth, Postgres and Row Level Security: private libraries, public logs",
      "Edge Function keeps the Google Books API key off the browser",
    ],
    stack: ["React", "React Router", "Supabase", "PostgreSQL", "Edge Functions", "Vercel"],
    image: bookwormImg,
    frame: "browser",
    frameLabel: "BookWorm · Home",
    imageAlt:
      "BookWorm home page: a dark navbar with Home, Search, Log in and Sign up, and a grid of Technology book covers loaded from the Google Books API.",
    live: "https://bookworm-deploy.vercel.app",
    repo: "https://github.com/lehmann1020/bookworm",
  },
  {
    title: "Django E-Commerce API",
    kind: "Back end · Deployed on Render",
    featured: false,
    summary:
      "A store API: browse items, manage a cart and check out, behind token auth.",
    points: [
      "47 automated tests covering auth, items, carts, permissions and the landing page",
      "Users can only see and change their own cart items",
    ],
    stack: ["Django", "Django REST Framework", "PostgreSQL", "Docker", "Render"],
    image: djangoImg,
    frame: "browser",
    frameLabel: "Django REST Framework · Items",
    imageAlt:
      "The live API's items endpoint, /api/v1/items/?category=Electronics, in the Django REST Framework browser view: an HTTP 200 OK response with a JSON list of electronics items.",
    live: "https://cp-ecom-proj.onrender.com", // Verified Dec 2026. Free Render services sleep, so the first request can take ~20s.
    repo: "https://github.com/lehmann1020/django-ecommerce-api",
  },
  {
    title: "React Pokédex Team Builder",
    kind: "Front end",
    featured: false,
    summary:
      "Search Pokémon from the PokéAPI and build a team of up to six.",
    points: [
      "React Router with a 404 page and an error boundary for missing Pokémon",
      "Cypress end-to-end tests",
    ],
    stack: ["React 19", "React Router", "Bootstrap", "axios", "Cypress"],
    image: pokedexImg,
    frame: "browser",
    frameLabel: "Pokédex · My Team",
    imageAlt:
      "The Pokédex My Team page: a navbar with Home, My Team and a search box, and cards for Pikachu, Charmander and Squirtle, each in its type color with its first four moves and a Release button.",
    live: "https://lehmann1020.github.io/react-pokedex-team-builder/", // GitHub Pages. Deploys can queue for a long time on GitHub.
    repo: "https://github.com/lehmann1020/react-pokedex-team-builder",
  },
  {
    title: "Python OOP Video Store",
    kind: "Python · Command line",
    featured: false,
    summary:
      "A video rental app that enforces rental rules by customer account type.",
    points: [
      "Class hierarchy: a Customer base class with four account-type subclasses",
      "25 pytest test files, runnable in Docker",
    ],
    stack: ["Python", "OOP", "pytest", "Docker", "CSV"],
    image: oopImg,
    imageAlt:
      "The video store's terminal menu with six options, followed by the inventory listing each video's title, year, rating and copies available.",
    live: null,
    repo: "https://github.com/lehmann1020/python-oop-video-store",
  },
];

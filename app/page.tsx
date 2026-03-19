"use client";
import React from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  Sparkles,
  Database,
  Cpu,
  Container,
  Users,
  Trophy,
  ChevronRight,
  ExternalLink,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const experiences = [
  {
    company: "Google",
    role: "Data Driven Product Management Intern",
    location: "Chicago, Illinois",
    period: "Jul 2025 – Aug 2025",
    accent: "from-blue-500/20 to-cyan-500/20",
    points: [
      "Built and deployed a containerized Python inference service processing 5K+ records per batch with REST endpoints, reducing manual analysis time by 40%.",
      "Designed a structured API schema and backend workflow to integrate ML inference into a tab-based UI, decreasing response errors by 30%.",
      "Implemented a data validation and preprocessing pipeline using Pandas and SQL, improving model input consistency and reducing pipeline failures by 25%.",
    ],
    tags: ["Python", "REST APIs", "Docker", "Pandas", "SQL", "ML Systems"],
  },
  {
    company: "Virginia Tech Department of Computer Science",
    role: "Large Language Model (LLM) Application Developer",
    location: "Blacksburg, Virginia",
    period: "Jan 2026 – Present",
    accent: "from-violet-500/20 to-fuchsia-500/20",
    points: [
      "Built a Python backend managing LLM generation workflows with validation and retry logic, reducing malformed outputs by 35%.",
      "Designed a modular text-processing pipeline using SQL-backed storage and caching, improving retrieval latency by 25%.",
      "Implemented structured error handling and constraint validation to ensure consistent output formatting across 10K+ generations.",
    ],
    tags: ["Python", "LLMs", "Validation", "Caching", "SQL", "Reliability"],
  },
  {
    company: "Virginia Tech College of Engineering",
    role: "Natural Language Processing (NLP) Developer",
    location: "Blacksburg, Virginia",
    period: "Aug 2025 – Present",
    accent: "from-emerald-500/20 to-teal-500/20",
    points: [
      "Developed a Python + SQL ingestion pipeline processing 50K+ text records using indexed queries and batch processing to improve query performance by 3×.",
      "Containerized research workflows with Docker, reducing environment setup time from hours to minutes.",
    ],
    tags: ["NLP", "Python", "SQL", "Indexing", "Batch Processing", "Docker"],
  },
  {
    company: "Manufacturing Renaissance",
    role: "iOS Engineering Intern",
    location: "Chicago, Illinois",
    period: "Jun 2025 – Jul 2025",
    accent: "from-orange-500/20 to-amber-500/20",
    points: [
      "Integrated backend APIs into a Swift-based iOS app, reducing feature deployment time by 20%.",
    ],
    tags: ["Swift", "iOS", "APIs", "Mobile Engineering"],
  },
];

const projects = [
  {
    name: "AEC — Gmail-Style Email Classification System",
    role: "Team Lead",
    period: "Jul 2025 – Aug 2025",
    description:
      "A full-stack email classification system designed around production-style architecture, reproducible deployment, and a practical machine learning workflow.",
    bullets: [
      "Designed a client-server architecture separating the Python inference service from the frontend layer.",
      "Built a REST pipeline handling ingestion, classification, and structured output for 10K+ emails.",
      "Containerized the full-stack application with Docker and integrated GitHub Actions CI/CD, enabling reproducible deployment in under 5 minutes.",
      "Optimized the classification workflow using TF-IDF vectorization and Naive Bayes, achieving 82% accuracy on the validation set.",
    ],
    stack: ["Python", "REST APIs", "Docker", "GitHub Actions", "TF-IDF", "Naive Bayes"],
    linkLabel: "Project Repo",
    link: "#",
  },
  {
    name: "Production ML Inference Workflow",
    role: "Systems / Backend Focus",
    period: "2025",
    description:
      "A portfolio case-study section emphasizing scalable backend design, validation, deployment, and API-driven machine learning integration.",
    bullets: [
      "Containerized inference workloads for consistent deployments across environments.",
      "Structured backend workflows around validation, retry logic, and predictable outputs.",
      "Focused on measurable impact through throughput, latency, and error-rate improvements.",
    ],
    stack: ["Python", "Docker", "Pandas", "SQL", "APIs", "Systems Design"],
    linkLabel: "View Details",
    link: "#",
  },
];

const leadership = [
  {
    title: "President",
    org: "Association for Computing Machinery, ACM Wilbur Wright College Chapter",
    detail:
      "Directed 8 officers and 100+ members, organized hackathons and workshops, and grew membership by 200%.",
    icon: Users,
  },
  {
    title: "Ambassador",
    org: "Code Your Dreams — Hack for Accessibility, Google Chicago",
    detail:
      "Coordinated outreach and promoted inclusive participation in technology-focused community programs.",
    icon: Trophy,
  },
  {
    title: "Mentor",
    org: "Discovery Partners Institute",
    detail:
      "Taught 30+ students iOS development and guided teams from idea to app prototype.",
    icon: Sparkles,
  },
];

const skills = [
  {
    title: "Languages",
    icon: Code2,
    items: ["Python", "Java", "C++", "Go", "SQL", "JavaScript"],
  },
  {
    title: "Backend & Systems",
    icon: Container,
    items: ["REST APIs", "Docker", "CI/CD", "Linux", "Database Design", "Unit Testing"],
  },
  {
    title: "ML & Data",
    icon: Cpu,
    items: ["NLP", "LLM Workflows", "Pandas", "Inference Pipelines", "Validation", "Caching"],
  },
  {
    title: "Productivity & Collaboration",
    icon: Database,
    items: ["Git/GitHub", "Agile/Scrum", "React", "Node.js", "SharePoint", "Planner"],
  },
];

const stats = [
  { value: "5K+", label: "records per batch processed" },
  { value: "50K+", label: "text records handled" },
  { value: "10K+", label: "LLM generations validated" },
  { value: "3×", label: "query performance improvement" },
];

function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      variants={fadeUp}
      className="mx-auto mb-12 max-w-3xl text-center"
    >
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-cyan-300">
        <Sparkles className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

function Glow() {
  return (
    <>
      <div className="pointer-events-none absolute left-[-8rem] top-[-5rem] h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10rem] top-[8rem] h-80 w-80 rounded-full bg-violet-500/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-8rem] left-1/3 h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
    </>
  );
}

export default function BarbarosPortfolio() {
  return (
    <div className="min-h-screen bg-[#050816] text-slate-200 selection:bg-cyan-400/20 selection:text-cyan-100">
      <div className="relative overflow-hidden">
        <Glow />

        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-semibold text-white shadow-2xl shadow-cyan-500/10">
                BZ
              </div>
              <div>
                <div className="text-sm font-semibold tracking-wide text-white">Barbaros Zorlu</div>
                <div className="text-xs text-slate-400">Software Engineer • ML & Systems</div>
              </div>
            </div>

            <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
              <a href="#experience" className="transition hover:text-white">Experience</a>
              <a href="#projects" className="transition hover:text-white">Projects</a>
              <a href="#leadership" className="transition hover:text-white">Leadership</a>
              <a href="#contact" className="transition hover:text-white">Contact</a>
            </nav>

            <a
              href="mailto:barbaroszorluchi@gmail.com"
              className="inline-flex items-center gap-2 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-white"
            >
              Let’s Talk
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </header>

        <main>
          <section className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-20">
            <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={stagger}
                className="relative"
              >
                <motion.div
                  variants={fadeUp}
                  className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-cyan-300"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Ex-Google Intern • AI Systems Builder
                </motion.div>

                <motion.h1
                  variants={fadeUp}
                  className="max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl"
                >
                  Building high-performance software systems with a product mindset.
                </motion.h1>

                <motion.p
                  variants={fadeUp}
                  className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg"
                >
                  I’m Barbaros Zorlu, a Computer Science student at Virginia Tech focused on
                  backend engineering, machine learning infrastructure, and intelligent
                  applications. I’ve built production-style inference services, NLP pipelines,
                  and LLM workflows designed for scale, reliability, and measurable impact.
                </motion.p>

                <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:translate-y-[-1px] hover:shadow-2xl hover:shadow-white/10"
                  >
                    View Selected Work
                    <ChevronRight className="h-4 w-4" />
                  </a>
                  <a
                    href="mailto:barbaroszorluchi@gmail.com"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/20 hover:bg-white/10"
                  >
                    Contact Me
                    <Mail className="h-4 w-4" />
                  </a>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-5 text-sm text-slate-400">
                  <div className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Blacksburg, Virginia
                  </div>
                  <div className="inline-flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    Virginia Tech • B.S. Computer Science • May 2027
                  </div>
                </motion.div>

                <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="mailto:barbaroszorluchi@gmail.com"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Mail className="h-4 w-4" />
                    Email
                  </a>
                  <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Linkedin className="h-4 w-4" />
                    LinkedIn
                  </a>
                  <a
                    href="tel:3127769118"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call
                  </a>
                </motion.div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-violet-400/10 to-fuchsia-400/20 blur-2xl" />
                <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 shadow-2xl shadow-cyan-500/10 backdrop-blur-xl">
                  <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Profile Snapshot</p>
                      <h3 className="mt-2 text-xl font-semibold text-white">Engineering at the intersection of systems and AI</h3>
                    </div>
                    <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      Available for Summer 2027
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {stats.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-2xl border border-white/10 bg-black/20 p-5"
                      >
                        <div className="text-3xl font-semibold tracking-tight text-white">{stat.value}</div>
                        <div className="mt-2 text-sm leading-6 text-slate-400">{stat.label}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-cyan-300">
                      <Briefcase className="h-4 w-4" />
                      Current Focus
                    </div>
                    <ul className="space-y-3 text-sm leading-6 text-slate-300">
                      <li>• Scalable backend systems and API design</li>
                      <li>• Reliable LLM application workflows with validation and retries</li>
                      <li>• NLP pipelines, batch processing, and database-backed architectures</li>
                      <li>• Internships and roles where engineering rigor meets product impact</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-6 pb-8 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid gap-4 rounded-[2rem] border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-2 lg:grid-cols-4"
            >
              {[
                "Production-minded systems",
                "ML infrastructure",
                "Backend engineering",
                "Leadership & mentorship",
              ].map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp}
                  className="rounded-2xl border border-white/10 bg-black/20 px-4 py-4 text-center text-sm font-medium text-slate-300"
                >
                  {item}
                </motion.div>
              ))}
            </motion.div>
          </section>

          <section id="experience" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              variants={stagger}
            >
              <SectionHeader
                eyebrow="Experience"
                title="Real engineering experience with measurable impact"
                subtitle="From production-style ML inference at Google to LLM and NLP systems at Virginia Tech, my work is centered around reliability, performance, and thoughtful system design."
              />

              <div className="space-y-6">
                {experiences.map((exp) => (
                  <motion.div
                    key={`${exp.company}-${exp.role}`}
                    variants={fadeUp}
                    className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/15 hover:bg-white/[0.05]"
                  >
                    <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${exp.accent}`} />
                    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                      <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs uppercase tracking-[0.22em] text-slate-400">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.period}
                        </div>
                        <h3 className="mt-4 text-2xl font-semibold text-white">{exp.role}</h3>
                        <p className="mt-2 text-base font-medium text-cyan-300">{exp.company}</p>
                        <p className="mt-2 text-sm text-slate-400">{exp.location}</p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <ul className="space-y-4">
                          {exp.points.map((point) => (
                            <li key={point} className="flex gap-3 text-sm leading-7 text-slate-300 sm:text-[15px]">
                              <span className="mt-2 h-2.5 w-2.5 rounded-full bg-cyan-300" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <section id="projects" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.12 }}
              variants={stagger}
            >
              <SectionHeader
                eyebrow="Selected Work"
                title="Projects that emphasize architecture, deployment, and practical ML"
                subtitle="I like building software that is not just functional, but structured, reproducible, and ready to evolve into something larger."
              />

              <div className="grid gap-6 lg:grid-cols-2">
                {projects.map((project) => (
                  <motion.div
                    key={project.name}
                    variants={fadeUp}
                    className="group flex h-full flex-col rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 transition hover:border-white/15 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.22em] text-slate-500">{project.period}</p>
                        <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
                        <p className="mt-2 text-sm font-medium text-cyan-300">{project.role}</p>
                      </div>
                      <a
                        href={project.link}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-black/20 text-slate-300 transition hover:border-cyan-300/30 hover:bg-cyan-300/10 hover:text-white"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>

                    <p className="mt-5 text-sm leading-7 text-slate-400 sm:text-[15px]">
                      {project.description}
                    </p>

                    <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300 sm:text-[15px]">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-violet-300" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 pt-2">
                      <a
                        href={project.link}
                        className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
                      >
                        {project.linkLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              <SectionHeader
                eyebrow="Skills"
                title="A technical foundation built around software, data, and systems"
                subtitle="My core strengths are in Python-heavy backend development, machine learning workflows, API architecture, and deployment-oriented engineering."
              />

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                {skills.map((group) => {
                  const Icon = group.icon;
                  return (
                    <motion.div
                      key={group.title}
                      variants={fadeUp}
                      className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
                    >
                      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-cyan-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-xs text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          <section id="leadership" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={stagger}
            >
              <SectionHeader
                eyebrow="Leadership"
                title="Building communities, mentoring others, and creating momentum"
                subtitle="Beyond technical work, I care about helping people grow — whether that means leading organizations, teaching students, or expanding access to technology."
              />

              <div className="grid gap-6 lg:grid-cols-3">
                {leadership.map((item) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.org}
                      variants={fadeUp}
                      className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6"
                    >
                      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-violet-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-medium uppercase tracking-[0.22em] text-slate-500">{item.title}</p>
                      <h3 className="mt-3 text-xl font-semibold text-white">{item.org}</h3>
                      <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-[15px]">{item.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </section>

          <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/10 via-white/[0.03] to-violet-400/10 p-8 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.24em] text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    Education
                  </div>
                  <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Virginia Tech • B.S. in Computer Science
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-8 text-slate-300 sm:text-base">
                    Expected graduation: May 2027. Coursework includes Data Structures & Algorithms,
                    Software Design & Analysis, Operating Systems, Database Systems, and Human–Computer Interaction.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Current Goal</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      Pursuing software engineering and machine learning internships where I can contribute to real systems with strong technical rigor.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-500">Best Fit Roles</p>
                    <p className="mt-2 text-sm leading-7 text-slate-300">
                      Software Engineering, ML Infrastructure, Backend Engineering, Applied AI, and Product-focused technical roles.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          <section id="contact" className="mx-auto max-w-7xl px-6 pb-24 pt-8 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 sm:p-10"
            >
              <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">Let’s Build Something Meaningful</p>
                  <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Looking for an engineer who can bridge systems thinking, ML workflows, and execution?
                  </h2>
                  <p className="mt-5 max-w-2xl text-sm leading-8 text-slate-400 sm:text-base">
                    I’m currently interested in Summer 2027 opportunities in software engineering,
                    backend systems, ML infrastructure, and product-driven engineering roles.
                  </p>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      icon: Mail,
                      label: "Email",
                      value: "barbaroszorluchi@gmail.com",
                      href: "mailto:barbaroszorluchi@gmail.com",
                    },
                    {
                      icon: Phone,
                      label: "Phone",
                      value: "(312) 776-9118",
                      href: "tel:3127769118",
                    },
                    {
                      icon: Linkedin,
                      label: "LinkedIn",
                      value: "Barbaros Zorlu",
                      href: "https://www.linkedin.com/in/barbaros-zorlu/",
                    },
                    {
                      icon: Github,
                      label: "GitHub",
                      value: "github.com/barbarosz",
                      href: "https://github.com/barbarosz",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                        className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/20 p-4 transition hover:border-white/15 hover:bg-black/30"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{item.label}</p>
                            <p className="mt-1 text-sm text-slate-200">{item.value}</p>
                          </div>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-slate-500" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </section>
        </main>
      </div>
    </div>
  );
}

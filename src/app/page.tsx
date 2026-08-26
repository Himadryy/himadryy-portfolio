'use client';

import Image from "next/image";
import { FadeUp, CountUp, StaggerContainer, StaggerItem, HeroReveal, HeroLine } from "./components/animations";

const projects = [
  {
    number: "01",
    title: "Hidden Depths",
    type: "Digital sanctuary and mentorship platform",
    description:
      "A production booking experience combining privacy-first mentoring, real-time availability, secure payments, and adaptive WebGL visuals.",
    stack: "Next.js · TypeScript · Go · Supabase · WebSockets · Razorpay · WebGL",
    repo: "https://github.com/Himadryy/hidden_depths_web",
    demo: "https://hidden-depths-web.pages.dev",
    image: "/hidden-depths-screenshot.png",
  },
  {
    number: "02",
    title: "DRY AI Platform",
    type: "Air-gapped enterprise AI",
    description:
      "A local-first RAG platform designed to keep sensitive data inside the organization through PII redaction, private retrieval, and local inference.",
    stack: "Python · FastAPI · Haystack · Qdrant · Presidio · Ollama · Docker",
    repo: "https://github.com/Himadryy/dry-ai-platform",
    image: "/dry-ai-platform-screenshot.png",
  },
  {
    number: "03",
    title: "NeuroNotes AI",
    type: "Local-first AI study platform",
    description: "An AI study companion with note summarization, quiz generation, and interactive knowledge graphs. Built with a local-first architecture using Ollama with Gemini cloud fallback.",
    stack: "Python · FastAPI · Next.js · Ollama · LangChain · Gemini · ReactFlow",
    repo: "https://github.com/Himadryy/neuronotes-ai",
  },
  {
    number: "04",
    title: "Cognitive Canvas",
    type: "AI-powered mind mapping",
    description: "An interactive mind mapping tool that transforms documents into structured knowledge maps using OCR and LLM inference.",
    stack: "Next.js · TypeScript · ReactFlow · FastAPI · Ollama · Gemini",
    repo: "https://github.com/Himadryy/cognitive-canvas",
  }
];

const skillGroups = [
  {
    label: "Systems",
    skills: ["Go", "FastAPI", "PostgreSQL", "Docker", "Kubernetes"],
  },
  {
    label: "AI & data",
    skills: ["Python", "RAG", "Qdrant", "Ollama"],
  },
  {
    label: "Product",
    skills: ["TypeScript", "Next.js", "WebSockets"],
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={`project-card${project.image ? " project-card-with-image" : ""}`}>
      <div className="project-number">{project.number}</div>
      <div className="project-content">
        <p className="project-type">{project.type}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <p className="project-stack">{project.stack}</p>
        <div className="project-links">
          <a href={project.repo} target="_blank" rel="noreferrer">
            View repository ↗
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">
              Visit live demo ↗
            </a>
          )}
        </div>
      </div>
      {project.image && (
        <div className="project-mark">
          <Image
            src={project.image}
            alt={`${project.title} website screenshot`}
            fill
            sizes="(max-width: 720px) 100vw, 360px"
            className="project-image"
          />
        </div>
      )}
    </article>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="brand" href="#top" aria-label="Himadry Dey home">
          HD<span>.</span>
        </a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#opensource">Open source</a>
          <a href="#about">About</a>
          <a href="mailto:himadrydey8@gmail.com">Contact</a>
        </div>
      </nav>

      <section className="hero section-shell" id="top">
        <FadeUp delay={0.1}>
          <p className="eyebrow">Backend · AI infrastructure · Full-stack systems</p>
        </FadeUp>
        <HeroReveal>
          <h1>
            <HeroLine>I build systems</HeroLine>
            <HeroLine>
              <em>that hold up.</em>
            </HeroLine>
          </h1>
        </HeroReveal>
        <FadeUp delay={0.3}>
          <div className="hero-bottom">
            <p className="hero-copy">
              I&apos;m Himadry Dey, an engineer focused on reliable backends,
              privacy-aware AI, and products that move from idea to production.
            </p>
            <a className="text-link" href="#work">
              Explore selected work <span>↓</span>
            </a>
          </div>
        </FadeUp>
      </section>

      <section className="signal-band" aria-label="Professional focus">
        <StaggerContainer className="section-shell signal-grid">
          <StaggerItem><span>Based in Kolkata, India</span></StaggerItem>
          <StaggerItem><span>Open-source contributor</span></StaggerItem>
          <StaggerItem><span>Shipping with Go, Python &amp; TypeScript</span></StaggerItem>
        </StaggerContainer>
      </section>

      <section className="section-shell work-section" id="work">
        <FadeUp>
          <div className="section-heading">
            <p className="eyebrow">Selected work</p>
            <h2>Built for real constraints.</h2>
          </div>
        </FadeUp>
        <div className="project-list">
          {projects.slice(0, 2).map((project, idx) => (
            <FadeUp key={project.title} delay={idx * 0.15}>
              <ProjectCard project={project} />
            </FadeUp>
          ))}
          <div className="project-pair">
            {projects.slice(2).map((project, idx) => (
              <FadeUp key={project.title} delay={idx * 0.15}>
                <ProjectCard project={project} />
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      <section className="dark-section" id="opensource">
        <div className="section-shell open-source-grid">
          <FadeUp>
            <div>
              <p className="eyebrow eyebrow-light">Open source</p>
              <h2>Learning in public.<br />Contributing upstream.</h2>
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="contribution">
              <p className="contribution-label">Kubernetes · kubernetes/kubernetes</p>
              <p className="contribution-count"><CountUp target={11} /></p>
              <p className="contribution-title">pull requests to the core repository</p>
              <p className="contribution-copy">
                Contributions include declarative validation migrations across
                API resources, generated code updates, parsing fixes, and
                maintainer review iterations.
              </p>
              <a className="light-link" href="https://github.com/kubernetes/kubernetes" target="_blank" rel="noreferrer">
                Explore the repository ↗
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section-shell about-section" id="about">
        <FadeUp>
          <div className="section-heading">
            <p className="eyebrow">Toolkit</p>
            <h2>Practical by default.</h2>
          </div>
        </FadeUp>
        <div className="about-grid">
          <FadeUp delay={0.1}>
            <p className="about-copy">
              My work sits at the intersection of distributed systems and
              intelligent software. I care about clear boundaries, observable
              services, data sovereignty, and interfaces that make complex
              technology feel calm.
            </p>
          </FadeUp>
          <StaggerContainer className="toolkit-panel">
            {skillGroups.map((group) => (
              <StaggerItem className="toolkit-row" key={group.label}>
                <span className="toolkit-label">{group.label}</span>
                <span className="toolkit-skills">
                  {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <footer className="footer section-shell">
        <FadeUp>
          <div>
            <p className="eyebrow">Have a system to build?</p>
            <h2>Let&apos;s make it dependable.</h2>
          </div>
        </FadeUp>
        <FadeUp delay={0.1}>
          <div className="footer-links">
            <a href="mailto:himadrydey8@gmail.com">himadrydey8@gmail.com ↗</a>
            <a href="https://github.com/Himadryy" target="_blank" rel="noreferrer">github.com/himadryy ↗</a>
            <a href="https://www.linkedin.com/in/himadry-dey-91003329a" target="_blank" rel="noreferrer">linkedin.com/in/himadry-dey-91003329a ↗</a>
            <a href="https://leetcode.com/u/himadryy/" target="_blank" rel="noreferrer">leetcode.com/himadryy ↗</a>
          </div>
        </FadeUp>
        <FadeUp delay={0.2} className="footer-meta">
          <p>© 2026 Himadry Dey</p>
        </FadeUp>
      </footer>
    </main>
  );
}

import type { ReactNode } from "react";

const skills = [
  "PHP",
  "Laravel",
  "C#",
  "ASP.NET",
  "REST APIs",
  "SQL",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "Linux",
  "Git",
];

const projects = [
  {
    number: "01",
    year: "2024 — 2025",
    name: "Personal web application",
    description:
      "A personal web app built and deployed on AWS, with hands-on server setup, environment configuration, and ongoing maintenance.",
    stack: ["AWS", "PHP", "Web application"],
    icon: "↗",
  },
  {
    number: "02",
    year: "2026",
    name: "Practice Web API",
    description:
      "A REST API built with C# and ASP.NET, featuring SQL-backed CRUD operations and authentication.",
    stack: ["C#", "ASP.NET", "SQL", "REST API"],
    icon: "{ }",
  },
];

const experience = [
  {
    dates: "2023 — now",
    role: "PHP Developer",
    company: "KG Software Solution",
    description:
      "Develop and maintain web applications and backend features using PHP. Troubleshoot core user flows, including account and transaction processing, and support live customer chat.",
    current: true,
  },
  {
    dates: "2022 — 2023",
    role: "Laravel Developer",
    company: "CiC Project",
    description:
      "Built backend APIs and an admin panel over a one-year project cycle, applying analysis and problem-solving to deliver reliable features.",
    current: false,
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className="h-4 w-4"
    >
      <path
        d="M4.25 10h11.5m-4.5-4.5 4.5 4.5-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="section-label">
      <span className="label-dot" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Chanthea, home">
          SC<span>.</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#stack">Stack</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="header-cta" href="mailto:sukchanthea@gmail.com">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability-pill enter enter-1">
            <span className="availability-dot" />
            Building thoughtful digital experiences
          </div>
          <p className="hero-kicker enter enter-2">FULL-STACK DEVELOPER · PHNOM PENH</p>
          <h1 className="hero-title enter enter-3">
            Hello, I&apos;m
            <br />
            <span>Chanthea</span>
            <span className="title-period">.</span>
          </h1>
          <p className="hero-description enter enter-4">
            I build useful things for the web — from reliable backend systems
            to polished, easy-to-use experiences.
          </p>
          <div className="hero-actions enter enter-5">
            <a className="button button-primary" href="#work">
              Explore my work <ArrowIcon />
            </a>
            <a className="button button-quiet" href="/resume.pdf" download>
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-socials enter enter-5">
            <a href="mailto:sukchanthea@gmail.com">sukchanthea@gmail.com</a>
            <span className="social-divider" />
            <a href="tel:+85570538417">+855 70 538 417</a>
          </div>
        </div>

        <div className="hero-art enter enter-3" role="img" aria-label="Decorative SC initials illustration">
          <div className="art-glow" />
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="portrait-card">
            <div className="portrait-topline">
              <span>PORTFOLIO / 2026</span>
              <span className="tiny-cross">✳</span>
            </div>
            <div className="portrait-monogram">S<span>C</span></div>
            <div className="portrait-bottomline">
              <span>CHANTHEA<br />SUK</span>
              <span className="portrait-index">01 — 04</span>
            </div>
          </div>
          <div className="floating-tag tag-code">
            <span className="tag-icon">&lt;/&gt;</span>
            <span>Code with care</span>
          </div>
          <div className="floating-tag tag-location">
            <span className="location-dot" />
            <span>Based in Cambodia</span>
          </div>
          <span className="art-star star-one">✳</span>
          <span className="art-star star-two">✳</span>
          <span className="art-caption">CURIOSITY<br />IN MOTION</span>
        </div>

        <a className="scroll-cue" href="#about">
          <span className="scroll-line" />
          Scroll to explore
        </a>
      </section>

      <div className="ticker" aria-label="Technologies and values">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, index) => (
            <div className="ticker-set" key={index} aria-hidden={index === 1}>
              <span>BUILD WITH PURPOSE</span><i>✳</i><span>PHP & LARAVEL</span><i>✳</i>
              <span>ALWAYS LEARNING</span><i>✳</i><span>FULL-STACK THINKING</span><i>✳</i>
            </div>
          ))}
        </div>
      </div>

      <section className="about section-shell section-space" id="about">
        <div className="about-heading">
          <SectionLabel>A LITTLE ABOUT ME</SectionLabel>
          <h2>
            Curious by nature.
            <br />
            <span>Developer by choice.</span>
          </h2>
        </div>
        <div className="about-content">
          <p className="about-lead">
            I&apos;m a developer who enjoys turning complex problems into
            dependable, straightforward software.
          </p>
          <p className="body-copy">
            My experience spans backend development, APIs, and web applications.
            I care about how things work under the hood — and about making the
            finished product feel simple for the people using it.
          </p>
          <div className="about-facts">
            <div><span className="fact-number">04<span>+</span></span><span className="fact-label">Years learning & building</span></div>
            <div><span className="fact-number">02</span><span className="fact-label">Years professional experience</span></div>
            <div><span className="fact-number">∞</span><span className="fact-label">Things still to learn</span></div>
          </div>
        </div>
      </section>

      <section className="work-section section-space" id="work">
        <div className="section-shell">
          <div className="section-heading">
            <div>
              <SectionLabel>SELECTED PROJECTS</SectionLabel>
              <h2>Things I&apos;ve <span>made.</span></h2>
            </div>
            <p className="heading-note">A few projects that reflect what I enjoy building.</p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number} / PROJECT</span>
                  <span className="project-year">{project.year}</span>
                </div>
                <div className={`project-visual project-visual-${project.number}`}>
                  <span className="visual-orbit visual-orbit-a" />
                  <span className="visual-orbit visual-orbit-b" />
                  <span className="visual-core">{project.icon}</span>
                  <span className="visual-corner visual-corner-a">✳</span>
                  <span className="visual-corner visual-corner-b">↗</span>
                </div>
                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="experience section-shell section-space" id="experience">
        <div className="section-heading">
          <div>
            <SectionLabel>THE JOURNEY SO FAR</SectionLabel>
            <h2>Where I&apos;ve <span>grown.</span></h2>
          </div>
          <p className="heading-note">Learning by building, one challenge at a time.</p>
        </div>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline-item" key={item.role}>
              <div className="timeline-date">
                <span className={item.current ? "timeline-dot active" : "timeline-dot"} />
                {item.dates}
              </div>
              <div className="timeline-content">
                <div className="timeline-title">
                  <div><h3>{item.role}</h3><p>{item.company}</p></div>
                  {item.current && <span className="current-badge">CURRENT</span>}
                </div>
                <p className="body-copy">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="stack-section section-space" id="stack">
        <div className="section-shell stack-layout">
          <div className="stack-intro">
            <SectionLabel>MY TOOLKIT</SectionLabel>
            <h2>Tools for<br /><span>good work.</span></h2>
            <p className="body-copy">
              A growing set of tools I use to solve real problems and keep
              getting better at my craft.
            </p>
          </div>
          <div className="skill-cloud">
            {skills.map((skill, index) => (
              <span className={`skill-chip ${index < 4 ? "skill-chip-highlight" : ""}`} key={skill}>
                <span className="skill-chip-dot" />{skill}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="education section-shell section-space">
        <div className="section-heading">
          <div>
            <SectionLabel>ALWAYS IN PROGRESS</SectionLabel>
            <h2>Learning <span>never stops.</span></h2>
          </div>
        </div>
        <div className="education-grid">
          <article className="education-card education-primary">
            <span className="education-year">2018 — 2022</span>
            <span className="education-icon">✳</span>
            <h3>Bachelor of Computer Science</h3>
            <p>Royal University of Phnom Penh</p>
          </article>
          <article className="education-card">
            <span className="education-year">2024</span>
            <span className="education-icon">↗</span>
            <h3>DevOps Foundations</h3>
            <p>Udemy · Online course</p>
          </article>
          <article className="education-card">
            <span className="education-year">2025</span>
            <span className="education-icon">↗</span>
            <h3>AWS Cloud Basics</h3>
            <p>Packt · Cloud concepts & deployment</p>
          </article>
        </div>
        <div className="personal-note">
          <span className="note-icon">✳</span>
          <p><strong>Outside of code</strong> I volunteered at Sunday school from 2018 to 2022, sharing lessons and supporting children&apos;s learning.</p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-shell contact-inner">
          <SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel>
          <h2>Let&apos;s make<br /><span>it happen.</span></h2>
          <p>Have a project, an opportunity, or just want to say hello? My inbox is open.</p>
          <a className="button button-light" href="mailto:sukchanthea@gmail.com">
            Get in touch <ArrowIcon />
          </a>
          <div className="contact-decoration" aria-hidden="true">SC<span>.</span></div>
        </div>
      </section>

      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home">SC<span>.</span></a>
        <p>Designed & built with care by Suk Chanthea</p>
        <div className="footer-links">
          <a href="mailto:sukchanthea@gmail.com">Email <ArrowIcon /></a>
          <a href="tel:+85570538417">Call <ArrowIcon /></a>
        </div>
        <span className="copyright">© 2026</span>
      </footer>
    </main>
  );
}

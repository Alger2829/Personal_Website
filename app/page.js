"use client";

import NavBar from "../components/NavBar";

function Section({ id, title, subtitle, children }) {
  return (
    <section id={id} className="section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        {subtitle && <p className="section-subtitle">{subtitle}</p>}
      </div>
      {children}
    </section>
  );
}

function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

function ProjectCard({ overline, title, description, tech, links, codeHref }) {
  const handleClick = () => {
    if (!codeHref) return;
    window.open(codeHref, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className="project-card"
      onClick={handleClick}
      style={{ cursor: codeHref ? "pointer" : "default" }}
    >
      <div className="project-overline">{overline}</div>
      <h3 className="project-title">
        {codeHref ? (
          <a href={codeHref} target="_blank" rel="noreferrer">
            {title}
          </a>
        ) : (
          title
        )}
      </h3>
      <p className="project-description">{description}</p>
      {tech && tech.length > 0 && (
        <div className="project-meta">
          {tech.map((item) => (
            <span key={item} className="tag">
              {item}
            </span>
          ))}
        </div>
      )}
      {links && links.length > 0 && (
        <div className="project-links">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              <span>{link.label}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path
                  fill="currentColor"
                  d="M4 12.5 11.5 5H6V3.5h6.5V10H11V4.5L3.5 12z"
                />
              </svg>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function ExperienceItem({ title, meta, bullets }) {
  return (
    <div className="timeline-item">
      <div className="timeline-dot" />
      <h3 className="timeline-title">{title}</h3>
      <div className="timeline-meta">{meta}</div>
      <div className="timeline-body">
        <ul>
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <NavBar />
      <main className="main">
        <section id="hero" className="hero">
          <div>
            <h1 className="hero-title">
              Software engineer building
              <br />
              <span className="hero-highlight">secure, scalable systems</span>
            </h1>
            <p className="hero-subtitle">
              I&apos;m Alger, a Computer Science graduate focused on cloud
              support, Android, and emerging tech. I enjoy turning ideas around
              cryptography, infrastructure, and machine learning into reliable,
              working software.
            </p>
            <div className="button-row">
              <a className="button-primary" href="#projects">
                View projects
              </a>
              <a
                className="button-ghost"
                href="https://github.com/Alger2829"
                target="_blank"
                rel="noreferrer"
              >
                GitHub profile
              </a>
            </div>
          </div>
          <aside className="hero-meta-card">
            <div>
              <div className="hero-meta-heading">At a glance</div>
              <div className="hero-meta-grid">
                <div>
                  <div className="meta-item-label">Based in</div>
                  <div className="meta-item-value">Lisbon, Portugal</div>
                </div>
                <div>
                  <div className="meta-item-label">Focus</div>
                  <div className="meta-item-value">Cloud, Android, Crypto</div>
                </div>
                <div>
                  <div className="meta-item-label">Background</div>
                  <div className="meta-item-value">MSc Computer Science</div>
                </div>
                <div>
                  <div className="meta-item-label">Looking for</div>
                  <div className="meta-item-value">Backend &amp; cloud roles</div>
                </div>
              </div>
            </div>
            <div>
              <div className="meta-item-label">Tech</div>
              <div className="tags">
                <Tag>Python</Tag>
                <Tag>Java</Tag>
                <Tag>C++</Tag>
                <Tag>Android</Tag>
                <Tag>Firebase</Tag>
                <Tag>Microsoft 365</Tag>
              </div>
            </div>
          </aside>
        </section>

        <Section
          id="about"
          title="About"
          subtitle="Context, interests, and what I like to build."
        >
          <div className="about-grid">
            <div className="card">
              <h3 className="card-title">Who I am</h3>
              <p className="card-body">
                I&apos;m a tech-focused Computer Science graduate with hands-on
                experience across software development, cloud support, and
                Android engineering. I enjoy working close to systems and
                infrastructure, and I gravitate toward problems in reliability,
                security, and applied machine learning.
              </p>
            </div>
            <div className="card">
              <h3 className="card-title">Skills &amp; tools</h3>
              <div className="card-body">
                <div className="tag-label">Languages</div>
                <div className="tags">
                  <Tag>Python</Tag>
                  <Tag>Java</Tag>
                  <Tag>C++</Tag>
                </div>
                <div className="tag-label" style={{ marginTop: "18px" }}>
                  Platforms
                </div>
                <div className="tags">
                  <Tag>Android (Java / Kotlin)</Tag>
                  <Tag>Firebase</Tag>
                  <Tag>Microsoft 365</Tag>
                  <Tag>Citrix</Tag>
                  <Tag>Intune</Tag>
                </div>
                <div className="tag-label" style={{ marginTop: "18px" }}>
                  Areas
                </div>
                <div className="tags">
                  <Tag>Cloud &amp; SaaS support</Tag>
                  <Tag>Machine learning</Tag>
                  <Tag>Cryptography</Tag>
                  <Tag>Gesture recognition</Tag>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="projects"
          title="Selected work"
          subtitle="A few projects that represent how I think about systems, security, and ML."
        >
          <div className="projects-grid">
            <ProjectCard
              overline="CRYPTOGRAPHY • PYTHON"
              title="Homomorphic encryption playground"
              description="Implementing RSA and ElGamal schemes to explore secure voting and encrypted logistic regression. Focused on making encrypted operations practical enough to benchmark on real hardware."
              tech={["Python", "RSA", "ElGamal", "Logistic regression"]}
              codeHref="https://github.com/Alger2829/homomorphic-encryption"
              links={[
                { label: "Case study", href: "#" },
                {
                  label: "GitHub",
                  href: "https://github.com/Alger2829/homomorphic-encryption",
                },
              ]}
            />
            <ProjectCard
              overline="ML • PYTHON"
              title="Inside Immune simulation"
              description="Educational game that couples a symptom prediction model with an interactive immune-system simulation. Built a preprocessing pipeline and tuned models to improve classification accuracy."
              tech={["Python", "scikit-learn", "Flask or FastAPI"]}
              codeHref="https://github.com/Alger2829/inside-immune"
              links={[
                { label: "Case study", href: "#" },
                {
                  label: "GitHub",
                  href: "https://github.com/Alger2829/inside-immune",
                },
              ]}
            />
            <ProjectCard
              overline="HCI • LEAP MOTION"
              title="Contactless gesture interface"
              description="Gesture-recognition system using probabilistic algorithms and Leap Motion to enable contactless interaction, with a focus on healthcare and public display use-cases."
              tech={["Java or C++", "Leap Motion", "Probabilistic models"]}
              codeHref="https://github.com/Alger2829/contactless-display"
              links={[
                { label: "Case study", href: "#" },
                {
                  label: "GitHub",
                  href: "https://github.com/Alger2829/contactless-display",
                },
              ]}
            />
          </div>
        </Section>

        <Section
          id="experience"
          title="Experience"
          subtitle="Internships where I worked on real infrastructure, support, and Android apps."
        >
          <div className="timeline">
            <ExperienceItem
              title="Project Intern – Systems &amp; Cloud Support, Tangentia"
              meta="Jun 2024 – Sep 2024"
              bullets={[
                "Provided technical support for enterprise SaaS and cloud systems, improving system uptime and configuration accuracy.",
                "Investigated access, connectivity, and performance issues across Microsoft 365, Citrix, and Intune.",
                "Collaborated with engineering and product teams in an Agile environment to troubleshoot and optimize infrastructure.",
              ]}
            />
            <ExperienceItem
              title="Software Engineering Intern – Android, Nexocide"
              meta="Jul 2023 – Sep 2023"
              bullets={[
                "Developed and optimized Android applications using Java, Kotlin, and Firebase.",
                "Implemented real-time data sync, authentication, and in-app storage for a smoother user experience.",
                "Contributed to UI/UX improvements and QA testing to ensure consistent performance across devices.",
              ]}
            />
          </div>
        </Section>

        <Section
          id="contact"
          title="Contact"
          subtitle="Let&apos;s talk about backend, cloud, or security-adjacent roles."
        >
          <div className="card">
            <p className="card-body">
              I&apos;m currently based in Lisbon and open to opportunities across
              Europe and remote roles. If you&apos;d like to chat about a role,
              a project, or just exchange ideas, feel free to reach out.
            </p>
            <div className="button-row" style={{ marginTop: "18px" }}>
              <a
                className="button-primary"
                href="mailto:algerdacosta02@gmail.com"
              >
                Email me
              </a>
              <a
                className="button-ghost"
                href="https://github.com/Alger2829"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </div>
          </div>
        </Section>
      </main>
      <footer className="footer">
        <div>
          <div>Built by Alger Da Costa.</div>
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/Alger2829"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </footer>
    </>
  );
}

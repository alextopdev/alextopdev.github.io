import PatternGame from "./pattern-game";

const skills = [
  {
    number: "01",
    title: "AI & data",
    text: "I use data analysis to check how AI workflows perform and refine the prompts that guide them.",
    tags: ["Python", "Machine learning", "NLP", "Computer vision", "Data engineering"],
  },
  {
    number: "02",
    title: "Full stack development",
    text: "I build web interfaces and the APIs that connect them to databases and other services.",
    tags: ["React", "Next.js", "Vue.js", "TypeScript", "Node.js", "FastAPI", "Express"],
  },
  {
    number: "03",
    title: "Cloud & automation",
    text: "I work with cloud storage, message queues and browser automation to connect steps in a workflow.",
    tags: ["AWS S3", "SQS", "SNS", "Docker", "PostgreSQL", "Redis", "Playwright"],
  },
];

const work = [
  {
    kind: "MOSAIC LIFE TECH",
    title: "AI workflow automation",
    text: "I connected AI workflows to application services through APIs. I analyzed the results and adjusted prompts to make the output more reliable.",
    tags: ["Prompt engineering", "Data analysis", "APIs"],
    className: "intelligence",
    art: ["INPUT", "PROMPT", "RESULT"],
  },
  {
    kind: "OUTRANKING.IO",
    title: "Backend services for a web product",
    text: "I built and maintained APIs that supplied data to product features, working across backend services and application integrations.",
    tags: ["Backend services", "API design", "Performance"],
    className: "product",
    art: ["FEATURE", "API", "DATA"],
  },
  {
    kind: "FREELANCER.COM",
    title: "Custom software for clients",
    text: "I build full stack applications and automate recurring tasks for clients across industries. I choose tools based on how the software needs to perform and who will maintain it.",
    tags: ["Web applications", "Integration", "Automation"],
    className: "systems",
    art: ["REQUEST", "SERVICE", "ACTION"],
  },
];

const experience = [
  ["Jan 2019 – Present", "", "Freelance Software & AI Engineer", "Freelancer.com"],
  ["Apr 2023 – Feb 2026", "Florida, USA", "Artificial Intelligence Engineer", "Mosaic Life Tech, LLC"],
  ["Nov 2020 – Feb 2023", "USA", "Senior Software Engineer", "Outranking.io"],
  ["Apr 2020 – Nov 2020", "Spain", "Software Engineer", "ModelManagement.com"],
  ["Mar 2007 – Sep 2010", "Lugoj, Romania", "BSc in Computer Programming", "Dragan European University of Lugoj"],
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header">
        <a className="wordmark" href="#" aria-label="Alexandru Sirbescu home">
          Alexandru Sirbescu<span>.</span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#playground">Playground</a>
        </nav>
        <a className="nav-contact" href="#contact">
          Let’s talk <Arrow />
        </a>
      </header>
      <main id="main">
        <section className="hero wrap" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="status-dot" /> AI ENGINEER & SENIOR SOFTWARE ENGINEER
            </div>
            <p className="hero-name">Alexandru Sirbescu</p>
            <h1 id="hero-title">
              AI automation.
              <br />
              Backend services.
              <br />
              <span>Web applications.</span>
            </h1>
            <p className="hero-description">
              I build software for teams in Europe and the United States, from APIs that connect their tools to AI workflows that automate repetitive tasks.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Discuss your project <Arrow />
              </a>
              <a className="text-link" href="#work">
                Explore my work <Arrow />
              </a>
            </div>
            <div className="hero-proof">
              <span>Freelancing since 2019</span>
              <span>AI · Web · Cloud</span>
            </div>
            <div className="resume-link">
              <a
                className="text-link"
                href="/Alexandru_Sirbescu_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                View resume <span aria-hidden="true">↓</span>
              </a>
            </div>
            <div className="location">
              <span aria-hidden="true">◎</span> Lugoj, Timiș, Romania
            </div>
          </div>
          <div
            className="hero-visual"
            aria-label="Abstract illustration of connected intelligence"
          >
            <div className="visual-top">
              <span>CONNECTED INTELLIGENCE</span>
              <span>01 / 03</span>
            </div>
            <div className="orb">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="orbit orbit-three" />
              <div className="orb-core">
                a<span>.</span>
              </div>
              <i className="node node-one" />
              <i className="node node-two" />
              <i className="node node-three" />
            </div>
            <span className="floating-label label-ai">AI / ML</span>
            <span className="floating-label label-code">
              &lt;/&gt; ENGINEERING
            </span>
            <div className="visual-bottom">
              <span className="status-dot" />
              <span>IDEA → INTELLIGENCE → IMPACT</span>
              <span className="cross">+</span>
            </div>
          </div>
        </section>
        <div className="stack-strip">
          <div className="wrap stack-inner">
            <span className="stack-label">MY EVERYDAY TOOLKIT</span>
            <span>Python</span>
            <span>TypeScript</span>
            <span>React</span>
            <span>Next.js</span>
            <span>FastAPI</span>
            <span>AWS</span>
          </div>
        </div>
        <section id="work" className="section wrap">
          <div className="section-heading">
            <div>
              <div className="eyebrow">01 / SELECTED WORK</div>
              <h2>What I build</h2>
            </div>
            <p>
              Selected work from my engineering roles and freelance projects.
            </p>
          </div>
          <div className="work-grid">
            {work.map((item, i) => (
              <article className="work-card" key={item.kind}>
                <div
                  className={`project-art ${item.className}`}
                  aria-hidden="true"
                >
                  <span className="art-index">0{i + 1}</span>
                  <div className="diagram">
                    {item.art.map((label, j) => (
                      <div className="diagram-step" key={label}>
                        <span className="diagram-icon">
                          {i === 0
                            ? ["≡", "✳", "{ }"][j]
                            : i === 1
                              ? ["▦", "⌘", "▤"][j]
                              : ["⋮", "◈", "↗"][j]}
                        </span>
                        <span>{label}</span>
                        {j < 2 && <i>→</i>}
                      </div>
                    ))}
                  </div>
                  <div className="art-line" />
                </div>
                <div className="work-content">
                  <div className="eyebrow">{item.kind}</div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className="tags">
                    {item.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="section about-section">
          <div className="wrap">
            <div className="about-intro">
              <div>
                <div className="eyebrow">02 / ABOUT ME</div>
                <h2>
                  Full stack engineering
                  <br />
                  <span className="muted">from Lugoj, Romania.</span>
                </h2>
              </div>
              <div className="about-copy">
                <p>
                  I’ve worked as a freelance engineer since 2019, alongside roles on software teams in Spain and the United States. My work has ranged from maintaining a modeling platform to building AI automation.
                </p>
                <p>
                  Romanian is my native language. I use English professionally with international teams and clients.
                </p>
                <a
                  className="text-link"
                  href="https://www.linkedin.com/in/sirbescu-alexandru-6450851bb/"
                  target="_blank"
                  rel="noreferrer"
                >
                  More about me on LinkedIn <Arrow />
                </a>
              </div>
            </div>
            <div className="capabilities">
              {skills.map((skill) => (
                <article key={skill.number}>
                  <span className="skill-number">{skill.number} /</span>
                  <h3>{skill.title}</h3>
                  <p>{skill.text}</p>
                  <div className="tags">
                    {skill.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="experience" className="section wrap experience">
          <div>
            <div className="eyebrow">03 / BACKGROUND</div>
            <h2>Experience &amp; education</h2>
          </div>
          <div className="timeline">
            {experience.map(([dates, location, role, organization]) => (
              <article key={organization}>
                <div className="timeline-meta">
                  <span>{dates}</span>
                  {location && <span>{location}</span>}
                </div>
                <h3>{role}</h3>
                <h4>{organization}</h4>
              </article>
            ))}
          </div>
        </section>
        <PatternGame />
        <section id="contact" className="contact-section wrap">
          <div className="contact-box">
            <div className="eyebrow">
              <span className="status-dot" /> LET’S CONNECT
            </div>
            <h2>
              Have something
              <br />
              in mind? <span>Let’s build it.</span>
            </h2>
            <p>
              Tell me what you’re building, the challenge you’re facing, and
              where you want to go. Let’s find a practical path forward.
            </p>
            <a className="contact-email" href="mailto:alexsirbescu424@outlook.com">
              alexsirbescu424@outlook.com <Arrow />
            </a>
            <div className="contact-links">
              <a
                href="https://www.linkedin.com/in/sirbescu-alexandru-6450851bb/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <Arrow />
              </a>
              <a
                href="/Alexandru_Sirbescu_Resume.pdf"
                target="_blank"
                rel="noreferrer"
              >
                Resume <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <a className="wordmark" href="#">
          Alexandru Sirbescu<span>.</span>
        </a>
        <span>© {new Date().getFullYear()} Alexandru Sirbescu</span>
        <a href="#">Back to top ↑</a>
      </footer>
    </>
  );
}

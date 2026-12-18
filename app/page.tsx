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
  },
  {
    kind: "OUTRANKING.IO",
    title: "Backend services",
    text: "I built and maintained APIs that supplied data to product features, working across backend services and application integrations.",
    tags: ["Backend services", "API design", "Performance"],
  },
  {
    kind: "FREELANCER.COM",
    title: "Client projects",
    text: "I build full stack applications and automate recurring tasks for clients across industries. I choose tools based on how the software needs to perform and who will maintain it.",
    tags: ["Web applications", "Integration", "Automation"],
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
            <div className="eyebrow">AI engineer &amp; senior software engineer</div>
            <h1 id="hero-title">Hi, I’m <em>Alex.</em></h1>
            <p className="hero-description">
              I build web apps, connect APIs and automate repetitive work for teams across Europe and the US.
            </p>
            <div className="hero-actions">
              <a className="button" href="#work">See my work ↓</a>
              <a className="text-link" href="/Alexandru_Sirbescu_Resume.pdf" target="_blank" rel="noreferrer">
                View résumé <Arrow />
              </a>
            </div>
          </div>
          <figure>
            <img src="/valley.svg" width="480" height="420" alt="An illustrated riverside town among green hills at sunset" />
            <figcaption>Based in Lugoj, Romania</figcaption>
          </figure>
        </section>
        <section id="work" className="section wrap">
          <div className="eyebrow">01 / Work</div>
          <h2>Selected work</h2>
          <div className="work-grid">
            {work.map((item) => (
              <article key={item.kind}>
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
                <div className="eyebrow">02 / Profile</div>
                <h2>
                  A little more
                  <br />
                  <span className="muted">about me.</span>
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
              What are you <em>working on?</em>
            </h2>
            <p>Send me a note about your project or a problem you’re trying to solve.</p>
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

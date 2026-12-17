import React from "react";
import {
  ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin,
  Code2, Database, Layers3, Terminal, ExternalLink, Menu, X,
  Download, Sparkles, GraduationCap, BriefcaseBusiness, Monitor,
  Cloud, Gamepad2, Music, ShoppingCart
} from "lucide-react";

const GITHUB = "https://github.com/stutigupta1503";
const LINKEDIN = "https://linkedin.com/in/stuti-gupta1503/";
const EMAIL = "YOUR_EMAIL@example.com"; // Replace with your professional email.
const RESUME_URL = "/Stuti-Gupta-Resume.pdf"; // Add your PDF to the public folder.

const projects = [
  {
    number: "01", name: "WanderLust", type: "Full Stack · Travel & Stays",
    description: "A travel and accommodation web application where users can browse stays, view property details, and manage listings.",
    stack: ["JavaScript", "Node.js", "Express", "MongoDB", "EJS"],
    github: `${GITHUB}/WanderLust`, live: "",
    accent: "orange", icon: <Monitor />
  },
  {
    number: "02", name: "CampusERP", type: "Full Stack · College Management",
    description: "A centralized college management system with admin authentication and CRUD workflows for students, faculty, courses, branches, subjects and timetables.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary"],
    github: `${GITHUB}/CampusERP`, live: "",
    accent: "violet", icon: <Layers3 />
  },
  {
    number: "03", name: "Student Management System", type: "Backend · CRUD Application",
    description: "A student record management application supporting create, read, update and delete operations through Express routes and MongoDB.",
    stack: ["Node.js", "Express", "EJS", "MongoDB"],
    github: `${GITHUB}/DecodeLabs-Internship`, live: "",
    accent: "pink", icon: <Database />
  },
  {
    number: "04", name: "Weather-Application", type: "Frontend · API Integration",
    description: "A weather app that fetches real-time conditions for any searched city using a weather API and displays them in a clean, responsive interface.",
    stack: ["HTML", "CSS", "JavaScript", "REST API"],
    github: `${GITHUB}/Weather-Application`, live: "",
    accent: "blue", icon: <Cloud />
  },
  {
    number: "05", name: "Simon-Game", type: "Frontend · Browser Game",
    description: "A classic memory game where players repeat an ever-growing sequence of colours, built with DOM manipulation and event handling.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: `${GITHUB}/Simon-Game`, live: "",
    accent: "green", icon: <Gamepad2 />
  },
  {
    number: "06", name: "Spotify-Clone", type: "Frontend · UI Clone",
    description: "A responsive Spotify-inspired music player interface with playlists, a song library and playback controls.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: `${GITHUB}/Spotify-Clone`, live: "",
    accent: "teal", icon: <Music />
  },
  {
    number: "07", name: "ecommerce-website", type: "Web Development · Shopping",
    description: "An e-commerce website with a product catalogue, product details and a shopping cart experience.",
    stack: ["HTML", "CSS", "JavaScript"],
    github: `${GITHUB}/ecommerce-website`, live: "",
    accent: "yellow", icon: <ShoppingCart />
  }
];

const skills = [
  { title: "Frontend", icon: <Code2 />, items: ["React.js", "React Native", "JavaScript", "TypeScript", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Backend", icon: <Terminal />, items: ["Node.js", "Express.js", "REST APIs", "EJS"] },
  { title: "Database", icon: <Database />, items: ["MongoDB", "Mongoose", "SQL Basics"] },
  { title: "Tools", icon: <Layers3 />, items: ["Git", "GitHub", "VS Code", "Postman"] }
];

function SectionHeading({ eyebrow, title, note }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}<span className="accent-dot">.</span></h2>
    {note && <p>{note}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const closeMenu = () => setMenuOpen(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Experience", "#experience"], ["Contact", "#contact"]];

  return <div className="app-shell">
    <div className="ambient ambient-one" /><div className="ambient ambient-two" />
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeMenu}>SG<span>.</span></a>
      <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
        <a className="nav-cta" href={RESUME_URL} target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" /> OPEN TO OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I'M STUTI GUPTA</p>
          <h1>Building digital<br/>things with <span className="gradient-text">purpose.</span></h1>
          <p className="hero-description">I'm a Computer Science student and aspiring <strong>Full Stack Developer</strong> who enjoys turning ideas into clean, useful and engaging web experiences.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
            <a className="button button-ghost" href="#contact">Let's connect <ArrowDownRight size={17}/></a>
          </div>
          <div className="social-row">
            <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail/></a>
            <span className="social-location"><MapPin size={14}/> India</span>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative developer code illustration">
          <div className="orbit orbit-a"></div><div className="orbit orbit-b"></div>
          <div className="code-window">
            <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>stuti.dev</span><span className="window-lock">✳</span></div>
            <div className="code-content">
              <div className="code-line"><span className="line-no">01</span><span><b>const</b> developer = {'{'}</span></div>
              <div className="code-line indent"><span className="line-no">02</span><span>name: <em>'Stuti Gupta'</em>,</span></div>
              <div className="code-line indent"><span className="line-no">03</span><span>focus: <em>'Full Stack'</em>,</span></div>
              <div className="code-line indent"><span className="line-no">04</span><span>curious: <strong>true</strong>,</span></div>
              <div className="code-line indent"><span className="line-no">05</span><span>build: <em>'Something great'</em></span></div>
              <div className="code-line"><span className="line-no">06</span><span>{'}'};</span></div>
              <div className="code-line code-last"><span className="line-no">07</span><span><b>developer</b>.build<span className="cursor">_</span></span></div>
            </div>
            <div className="window-footer"><span><i/> JavaScript</span><span>UTF-8</span></div>
          </div>
          <div className="float-chip chip-react"><span>⚛</span> React</div>
          <div className="float-chip chip-node"><span>⬡</span> Node.js</div>
          <div className="float-chip chip-mongo"><span>◈</span> MongoDB</div>
          <div className="hero-orb">SG<span>.</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionHeading eyebrow="01 / A LITTLE ABOUT ME" title="Curious mind. Builder's mindset." />
        <div className="about-grid">
          <div className="about-main">
            <p className="about-lead">I like understanding how things work — and then building something of my own.</p>
            <p>I'm pursuing a B.Tech in Computer Science and Engineering at Dr. A.P.J. Abdul Kalam Technical University. My interests lie in full-stack web development, building practical applications and continuously learning new technologies.</p>
            <p>From designing responsive interfaces to connecting APIs and databases, I enjoy working across the stack and solving problems one step at a time.</p>
            <a className="text-link" href={LINKEDIN} target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={16}/></a>
          </div>
          <div className="about-stats">
            <div className="stat-card"><strong>82<span>%</span></strong><small>B.Tech score</small></div>
            <div className="stat-card"><strong>7<span>+</span></strong><small>Projects built</small></div>
            <div className="stat-card"><strong>2023</strong><small>Started my B.Tech</small></div>
            <div className="stat-card stat-note"><Sparkles/><span>Always learning.<br/>Always building.</span></div>
          </div>
        </div>
      </section>

      <section className="section-wrap skills-section" id="skills">
        <SectionHeading eyebrow="02 / MY TOOLKIT" title="Tools I work with." note="Technologies I've used while learning, building and experimenting."/>
        <div className="skills-grid">
          {skills.map((group, i) => <article className="skill-card" key={group.title}>
            <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-index">0{i+1}</span></div>
            <h3>{group.title}</h3>
            <div className="tag-list">{group.items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="03 / SELECTED WORK" title="Things I've built." note="A few projects that reflect what I've been learning and creating."/>
        <div className="projects-grid">
          {projects.map(p => <article className={`project-card ${p.accent}`} key={p.number}>
            <div className="project-top"><span className="project-number">{p.number} / PROJECT</span><span className="project-icon">{p.icon}</span></div>
            <span className="project-type">{p.type}</span>
            <h3>{p.name}</h3>
            <p>{p.description}</p>
            <div className="tag-list project-tags">{p.stack.map(s => <span className="tag" key={s}>{s}</span>)}</div>
            <div className="project-links">
              {p.github && <a href={p.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub <ArrowUpRight size={14}/></a>}
              {p.live && <a href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live demo <ArrowUpRight size={14}/></a>}
              {!p.github && !p.live && <span className="private-note">Details available on request</span>}
            </div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap experience-section" id="experience">
        <SectionHeading eyebrow="04 / THE JOURNEY" title="Experience & education." />
        <div className="timeline">
          <article className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
            <div className="timeline-content"><div className="timeline-meta"><span>Aug – Sep 2026</span><span className="timeline-label">INTERNSHIP</span></div><h3>Full Stack Intern <span>· DecodeLabs</span></h3><p>Worked on REST APIs and a Student Management System using Node.js, Express, EJS and MongoDB, alongside frontend development tasks.</p></div>
          </article>
          <article className="timeline-item">
            <div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
            <div className="timeline-content"><div className="timeline-meta"><span>Ongoing</span><span className="timeline-label">STUDENT COMMUNITY</span></div><h3>Media Head <span>· Nexora Society</span></h3><p>Help conduct web development sessions, share opportunities and manage the society's LinkedIn and Instagram presence.</p></div>
          </article>
          <article className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={17}/></div>
            <div className="timeline-content"><div className="timeline-meta"><span>Aug 2023 – Present</span><span className="timeline-label">EDUCATION</span></div><h3>B.Tech, Computer Science & Engineering</h3><p>Dr. A.P.J. Abdul Kalam Technical University · 82%</p></div>
          </article>
          <article className="timeline-item">
            <div className="timeline-marker"><GraduationCap size={17}/></div>
            <div className="timeline-content"><div className="timeline-meta"><span>2023</span><span className="timeline-label">CLASS XII</span></div><h3>CBSE · Krishna VidyaNiketan</h3><p>95.8% · Class XII</p></div>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <span className="eyebrow">05 / WHAT'S NEXT?</span>
          <h2>Have an idea?<br/><span className="gradient-text">Let's build it.</span></h2>
          <p>I'm looking forward to opportunities where I can learn, contribute and create meaningful things with a team.</p>
          <a className="button button-primary contact-button" href={`mailto:${EMAIL}`}>Say hello <ArrowUpRight size={17}/></a>
          <div className="contact-socials">
            <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={13}/></a>
            <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={13}/></a>
            <a href={`mailto:${EMAIL}`}><Mail size={17}/> Email <ArrowUpRight size={13}/></a>
          </div>
        </div>
      </section>
    </main>
    <footer className="footer"><a className="brand" href="#home">SG<span>.</span></a><span>Designed & built with curiosity by Stuti Gupta.</span><a href="#home">Back to top ↑</a></footer>
  </div>;
}

export default App;

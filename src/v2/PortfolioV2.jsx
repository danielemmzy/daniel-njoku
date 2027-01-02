import { createElement, useCallback, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight,
  BrainCircuit, CheckCircle2, Code2, Database, Github, Linkedin, Mail, MapPin, Menu, Moon,
  Phone, Send, Sun, X,
} from "lucide-react";
import { experience, process, projects, skillGroups, skills, testimonials } from "./data";
import "./portfolio-v2.css";

gsap.registerPlugin(ScrollTrigger);

const sections = [
  { id: "work", label: "Work", number: "01" },
  { id: "about", label: "About", number: "02" },
  { id: "experience", label: "Experience", number: "04" },
  { id: "playground", label: "Playground", number: "05" },
  { id: "contact", label: "Contact", number: "08" },
];
const heroRoles = ["Software Engineer", "AI Engineer", "Full Stack Engineer", "Backend Engineer"];

function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("work");
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [compactViewport, setCompactViewport] = useState(() => window.matchMedia("(max-width: 720px)").matches);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 720px)");
    const updateViewport = () => setCompactViewport(query.matches);
    query.addEventListener("change", updateViewport);
    return () => query.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observedSections = sections
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.2, 0.5] });
    observedSections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#top" aria-label="Daniel Njoku, back to top">
          <span className="wordmark-mark">DN</span><span className="wordmark-name">Daniel®</span>
        </a>
        <span className="nav-date">PORTFOLIO <span>·</span> 2026</span>
        <div className={`nav-links ${menuOpen ? "nav-links--open" : ""}`}>
          <div className="nav-links__items">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={active === section.id ? "is-active" : ""}
                onClick={closeMenu}
              >
                <span className="nav-index">{section.number}</span>{section.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            className="theme-toggle"
            onClick={() => setDark((value) => !value)}
            aria-label={`Switch to ${dark ? "light" : "dark"} theme`}
            title={`Switch to ${dark ? "light" : "dark"} theme`}
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
        <button
          className="menu-toggle"
          type="button"
          style={compactViewport ? { display: "flex", position: "fixed", top: 13, right: 19 } : undefined}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <><Menu size={20} /><span>Menu</span></>}
        </button>
      </nav>
      <div id="mobile-navigation" className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} inert={!menuOpen}>
        {sections.map((section) => (
          <a key={section.id} href={`#${section.id}`} onClick={closeMenu}>
            <span>{section.number}</span>{section.label}<ArrowUpRight size={16} />
          </a>
        ))}
        <button type="button" className="mobile-theme" onClick={() => setDark((value) => !value)}>
          {dark ? <Sun size={17} /> : <Moon size={17} />}{dark ? "Light theme" : "Dark theme"}
        </button>
      </div>
    </header>
  );
}

function Ticker() {
  const badges = { Python: "Py", JavaScript: "JS", TypeScript: "TS", PostgreSQL: "Pg", MongoDB: "M", React: "⚛", "Node.js": "N", Docker: "D", AWS: "AWS", Git: "Git" };
  return (
    <div className="skill-rail" aria-label={`Technologies: ${skills.join(", ")}`} tabIndex={0}>
      <div className="skill-rail-track" aria-hidden="true">
        {[0, 1].map((copy) => <div className="skill-rail-group" key={copy}>
          {skills.map((skill) => <span className="skill-capsule" key={skill}>
            <span className="skill-badge">{badges[skill] || <Code2 size={15} />}</span>{skill}
          </span>)}
        </div>)}
      </div>
    </div>
  );
}

function Preloader({ onComplete }) {
  const loaderRef = useRef(null);
  const countRef = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onComplete();
      return undefined;
    }
    const counter = { value: 1 };
    if (countRef.current) countRef.current.textContent = "1";
    const context = gsap.context(() => {
      gsap.set(".preloader-progress", { scaleX: 0, transformOrigin: "left center" });
      gsap.timeline({ onComplete })
        .to(".preloader-progress", { scaleX: 1, duration: 3.2, ease: "none" }, 0)
        .to(counter, {
          value: 100,
          duration: 3.2,
          ease: "none",
          onUpdate: () => { if (countRef.current) countRef.current.textContent = String(Math.round(counter.value)); },
        }, 0)
        .to(loaderRef.current, { yPercent: -100, duration: 0.55, ease: "power3.inOut" }, "+=0.1");
    }, loaderRef);
    return () => context.revert();
  }, [onComplete]);

  return (
    <div className="preloader" ref={loaderRef} role="status" aria-label="Loading Daniel Njoku’s portfolio">
      <div className="preloader-meter"><span className="preloader-progress" /></div>
      <span className="preloader-count" ref={countRef} aria-hidden="true">1</span>
    </div>
  );
}

function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setRoleIndex((index) => (index + 1) % heroRoles.length), 3400);
    return () => window.clearInterval(id);
  }, []);
  const mobileStickers = [
    { project: projects[0], label: "FINANCE / AP", icon: <Database size={13} /> },
    { project: projects[1], label: "AI / VIDEO", icon: <BrainCircuit size={13} /> },
    { project: projects[2], label: "AI / AUDIO", icon: <Code2 size={13} /> },
  ];
  return (
    <section className="hero section-wrap" id="top">
      <div className="hero-meta">
        <p className="eyebrow"><span className="status-dot" /> Available for select opportunities</p>
        <p className="hero-location"><MapPin size={13} /> Lagos, Nigeria <span>·</span> 06° 27′ N</p>
      </div>
      <div className="hero-grid">
        <div className="hero-mobile-stickers" aria-label="A few of Daniel’s software projects">
          {mobileStickers.map(({ project, label, icon }, index) => (
            <a className={`hero-sticker hero-sticker--${index + 1}`} href="#work" key={project.number} aria-label={`${project.title}, ${project.category}`}>
              <img src={project.image} alt="" />
              <span className="hero-sticker-label">{icon}{label}</span>
            </a>
          ))}
          <span className="hero-code-sticker"><Code2 size={18} /><span>{"{ }"}</span></span>
        </div>
        <div className="hero-copy">
          <p className="hero-intro" data-reveal>Hi, I’m Daniel<span className="accent-dot">.</span></p>
          <h1 data-reveal>
            <span className="hero-title-desktop">Hi, I’m Daniel.<br /><span className="role-phrase" key={roleIndex}>{roleIndex === 1 ? "An" : "A"} <em>{heroRoles[roleIndex]}</em></span></span>
            <span className="hero-title-mobile"><span>Hi, I’m Daniel.</span><span className="role-phrase" key={roleIndex}>{roleIndex === 1 ? "An" : "A"}</span><em key={`mobile-${roleIndex}`}>{heroRoles[roleIndex]}</em></span>
          </h1>
          <div className="hero-summary" data-reveal>
            <p>Backend &amp; AI engineer shaping thoughtful products, dependable APIs, and machine-learning tools that solve real problems.</p>
            <div className="hero-actions">
              <a className="hero-action hero-action--primary" href="#work">See selected work <ArrowDownRight size={17} /></a>
              <a className="hero-action hero-action--secondary" href="/projects/DannysResumeAi.pdf" download>Download résumé <ArrowDown size={16} /></a>
            </div>
          </div>
          <div className="hero-socials" data-reveal>
            <span>Find me</span>
            <a href="https://github.com/danielemmzy" target="_blank" rel="noreferrer" aria-label="Daniel Njoku on GitHub"><Github size={16} /></a>
            <a href="https://www.linkedin.com/in/daniel-njoku-065687253" target="_blank" rel="noreferrer" aria-label="Daniel Njoku on LinkedIn"><Linkedin size={16} /></a>
            <a href="mailto:Daniel@Njokud.online" aria-label="Email Daniel Njoku"><Mail size={16} /></a>
          </div>
        </div>
        <div className="hero-visual" data-reveal aria-label="Selected software projects">
          {projects.map((project, index) => (
            <a className={`hero-project hero-project--${index + 1}`} href="#work" key={project.number} aria-label={`Explore ${project.title}`}>
              <img src={project.image} alt="" fetchPriority={index === 0 ? "high" : undefined} />
              <span>{project.category.split(" · ")[0]}</span>
            </a>
          ))}
          <span className="hero-code-sticker"><Code2 size={17} /><span>{"{ }"} BUILD</span></span>
        </div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><a href="#work" aria-label="Scroll to selected work"><ArrowDown size={15} /></a><span>PORTFOLIO ’26</span></div>
    </section>
  );
}

function SectionHeading({ index, eyebrow, title, emphasis, children, id }) {
  return (
    <div className="section-heading" data-reveal>
      <p className="section-index"><span>({index})</span> {eyebrow}</p>
      <div className="section-heading__content">
        <h2 id={id}>{title} {emphasis && <em>{emphasis}</em>}</h2>
        {children && <p className="section-deck">{children}</p>}
      </div>
    </div>
  );
}

function Work() {
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return undefined;
    const media = gsap.matchMedia();
    media.add({ desktop: "(min-width: 761px)", reduceMotion: "(prefers-reduced-motion: reduce)" }, ({ conditions }) => {
      if (!conditions.desktop || conditions.reduceMotion) return undefined;
      const travel = () => Math.max(0, track.scrollWidth - stage.clientWidth);
      gsap.to(track, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          id: "selected-work",
          trigger: stage,
          pin: stage,
          // The parent section receives a scroll-linked filter. Reparenting
          // the pin while active keeps that filter from breaking fixed pinning.
          pinReparent: true,
          start: () => `top ${Math.max(76, (window.innerHeight + 76 - stage.offsetHeight) / 2)}px`,
          end: () => `+=${travel()}`,
          scrub: true,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return undefined;
    });
    return () => media.revert();
  }, []);
  const navigateToProject = (index) => {
    const track = trackRef.current;
    const card = track?.children[index];
    if (!card) return;
    const trigger = ScrollTrigger.getById("selected-work");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (trigger && stageRef.current) {
      const travel = Math.max(1, track.scrollWidth - stageRef.current.clientWidth);
      const progress = Math.min(1, Math.max(0, card.offsetLeft / travel));
      window.scrollTo({ top: trigger.start + progress * (trigger.end - trigger.start), behavior: reducedMotion ? "instant" : "smooth" });
    } else {
      card.scrollIntoView({ behavior: reducedMotion ? "instant" : "smooth", block: "start" });
    }
  };
  return (
    <section className="work section-wrap section-space" id="work" aria-labelledby="work-title">
      <SectionHeading index="01" eyebrow="Selected work" title="Selected" emphasis="work" id="work-title">
        Products and systems across health, AI, data, and logistics.
      </SectionHeading>
      <nav className="project-navigation" aria-label="Jump to a selected project">
        {projects.map((project, index) => <button type="button" key={project.number} onClick={() => navigateToProject(index)}><span>{project.number}</span> {project.title}</button>)}
      </nav>
      <div className="work-stage" ref={stageRef}>
        <div className="project-grid" ref={trackRef}>
        {projects.map((project, index) => (
          <article className={`project-card ${index === 0 ? "project-card--featured" : ""}`} key={project.number}>
            <div className="project-art">
              <img src={project.image} alt={project.imageAlt} loading="lazy" />
              <div className="project-art__shade" />
              <span className="project-mobile-count" aria-hidden="true">{project.number}</span>
              <span className="project-mobile-badge">{index === 0 ? "FEATURED" : project.category.split(" · ")[0]}</span>
              <span className="project-number">{project.number} <i>—</i> {project.period}</span>
              {project.link ? (
                <a className="project-open" href={project.link} target="_blank" rel="noreferrer" aria-label={`${project.linkLabel}: ${project.title}`}><ArrowUpRight size={19} /></a>
              ) : <span className="project-open project-open--quiet" aria-hidden="true"><ArrowUpRight size={19} /></span>}
            </div>
            <div className="project-mobile-meta"><span>{project.category}</span><span>{project.period.split("—")[0].trim()}</span></div>
            <div className="project-info">
              <div className="project-title-row"><div><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-role">{project.role}</p></div>{project.link && <a className="project-inline-link" href={project.link} target="_blank" rel="noreferrer">View project <ArrowUpRight size={15} /></a>}</div>
              <p className="project-description">{project.description}</p>
              <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
        </div>
      </div>
      <div className="work-footer" data-reveal><span>Have a project in mind?</span><a className="text-link" href="#contact">Let’s build it together <ArrowUpRight size={17} /></a></div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap section-space" id="about" aria-labelledby="about-title">
      <SectionHeading index="02" eyebrow="A little about me" title="Good engineering" emphasis="starts with care." id="about-title" />
      <div className="about-grid">
        <div className="about-photo" data-reveal>
          <img src="/projects/daniel-portrait-2026.jpg" alt="Daniel Njoku, software engineer" loading="lazy" />
          <span className="photo-caption">A HUMAN BEHIND THE SYSTEMS</span>
        </div>
        <div className="about-copy" data-reveal>
          <p className="about-lead">I’m a backend-focused software engineer and machine-learning enthusiast. I like designing systems, not just writing code.</p>
          <p>I build Python applications and data-driven products with clear architecture and dependable APIs. I care about how data moves, how components communicate, and how intelligent features become useful in the real world.</p>
          <p>I’m currently looking for a Python backend, machine-learning, or software engineering role where I can help a thoughtful team build products that matter.</p>
          <a className="text-link" href="/projects/DannysResumeAi.pdf" download>Download my résumé <ArrowDown size={15} /></a>
          <div className="about-stats">
            <div><strong>03<span>+</span></strong><small>Years building software</small></div>
            <div><strong>05<span>+</span></strong><small>Products &amp; projects</small></div>
            <div><strong>NG</strong><small>Based in Lagos</small></div>
          </div>
        </div>
      </div>
      <div className="principles" data-reveal>
        <p className="micro-label">WHAT I VALUE</p>
        <div><span>01</span><strong>Clarity over cleverness</strong></div>
        <div><span>02</span><strong>Reliability by design</strong></div>
        <div><span>03</span><strong>Learning in the open</strong></div>
      </div>
    </section>
  );
}

function Process() {
  const sectionRef = useRef(null);
  const curveRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    const curve = curveRef.current;
    if (!section || !curve) return undefined;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const steps = section.querySelector(".process-grid");
      gsap.fromTo(curve, { strokeDashoffset: 0.95 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: steps, start: "top 80%", end: "top 25%", scrub: true, invalidateOnRefresh: true },
      });
    });
    return () => media.revert();
  }, []);
  return (
    <section className="process section-wrap section-space" ref={sectionRef} aria-labelledby="process-title">
      <SectionHeading index="03" eyebrow="How I work" title="From ideas" emphasis="to impact." id="process-title" />
      <svg className="process-curve" viewBox="0 0 1200 200" preserveAspectRatio="none" aria-hidden="true"><path ref={curveRef} pathLength="1" d="M 0 100 C 120 60, 200 140, 300 100 S 480 60, 600 100 S 780 140, 900 100 S 1080 80, 1200 100" /></svg>
      <div className="process-grid">
        {process.map((item) => (
          <article className="process-item" key={item.number} data-reveal>
            <span className="process-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className="process-rule" />
          </article>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <section className="experience section-wrap section-space" id="experience" aria-labelledby="experience-title">
      <SectionHeading index="04" eyebrow="Experience" title="Learning by" emphasis="building." id="experience-title">
        A few steps along the way, and what I learned from each one.
      </SectionHeading>
      <div className="experience-list">
        {experience.map((item, index) => (
          <article className={`experience-row ${openIndex === index ? "is-open" : ""}`} key={`${item.company}-${item.period}`}>
            <span className="experience-count">0{index + 1}</span>
            <button className="experience-trigger" type="button" aria-expanded={openIndex === index} aria-controls={`experience-detail-${index}`} onClick={() => setOpenIndex((current) => current === index ? -1 : index)}>
              <div className="experience-main">{(item.period || item.location) && <p className="experience-period">{[item.period, item.location].filter(Boolean).join(" · ")}</p>}<h3>{item.role}</h3><p className="experience-company">{item.company}</p></div>
              <span className="experience-toggle" aria-hidden="true">{openIndex === index ? "−" : "+"}</span>
            </button>
            <div className="experience-detail" id={`experience-detail-${index}`} hidden={openIndex !== index}><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="tag-list">{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Playground() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = [
    { id: "all", label: "All", matches: () => true },
    { id: "ai", label: "AI & data", matches: (project) => /ai|machine learning/i.test(project.category) },
    { id: "systems", label: "Apps & systems", matches: (project) => /fintech/i.test(project.category) },
  ];
  const visibleProjects = projects.filter(filters.find(({ id }) => id === activeFilter).matches);

  return (
    <section className="playground section-wrap section-space" id="playground" aria-labelledby="playground-title">
      <SectionHeading index="05" eyebrow="Playground" title="A glimpse into my" emphasis="coding journey." id="playground-title" />
      <div className="playground-filters" role="group" aria-label="Filter project gallery">
        {filters.map((filter) => (
          <button key={filter.id} type="button" aria-pressed={activeFilter === filter.id} onClick={() => setActiveFilter(filter.id)}>
            {filter.label}<span>{projects.filter(filter.matches).length}</span>
          </button>
        ))}
      </div>
      <div className="playground-grid" aria-live="polite">
        {visibleProjects.map((project) => (
          <article className="playground-card" key={project.number}>
            <a href={project.link || "#work"} target={project.link ? "_blank" : undefined} rel={project.link ? "noreferrer" : undefined} aria-label={`${project.title}, ${project.category}`}>
              <div className="playground-art">
                <img src={project.image} alt={project.imageAlt} loading="lazy" />
                <span>{project.number}</span>
              </div>
              <div className="playground-card-meta"><strong>{project.title}</strong><small>{project.category}</small></div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];
  const move = (direction) => setActive((value) => (value + direction + testimonials.length) % testimonials.length);

  return (
    <section className="testimonial section-wrap section-space" aria-labelledby="testimonial-title">
      <SectionHeading index="06" eyebrow="Kind words" title="Good work is" emphasis="a team effort." id="testimonial-title" />
      <div className="testimonial-card" data-reveal aria-live="polite">
        <span className="quote-mark" aria-hidden="true">“</span>
        <blockquote>{current.quote}</blockquote>
        <div className="testimonial-bottom"><div><strong>{current.author}</strong><span>{current.role}</span></div><div className="slider-controls"><span>{String(active + 1).padStart(2, "0")} <i>/</i> {String(testimonials.length).padStart(2, "0")}</span><button type="button" onClick={() => move(-1)} aria-label="Previous testimonial"><ArrowLeft size={17} /></button><button type="button" onClick={() => move(1)} aria-label="Next testimonial"><ArrowRight size={17} /></button></div></div>
      </div>
    </section>
  );
}

function Toolkit() {
  return (
    <section className="toolkit section-wrap section-space" aria-labelledby="toolkit-title">
      <SectionHeading index="07" eyebrow="Toolkit" title="My" emphasis="toolkit." id="toolkit-title">
        A practical mix of backend, product, and machine-learning tools I use to take ideas into production.
      </SectionHeading>
      <div className="toolkit-grid">
        {skillGroups.map((group, index) => (
          <article className="toolkit-group" key={group.title} data-reveal>
            <p className="toolkit-count">0{index + 1} <span>—</span> {group.title}</p>
            <div className="tag-list">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </article>
        ))}
      </div>
      <div className="toolkit-education" data-reveal>
        <span>Learning never ships alone.</span>
        <p>Currently growing across backend engineering, applied machine learning, and the craft of building software for real people.</p>
      </div>
    </section>
  );
}

const contactLinks = [
  { icon: Mail, label: "Email", value: "Daniel@Njokud.online", href: "mailto:Daniel@Njokud.online" },
  { icon: Phone, label: "Phone", value: "+234 902 966 5563", href: "tel:+2349029665563" },
  { icon: MapPin, label: "Location", value: "Lagos, Nigeria", href: "https://maps.google.com/?q=Lagos,Nigeria" },
];

function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState({ type: null, message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    setIsLoading(true);
    setStatus({ type: null, message: "" });
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
      if (!serviceId || !templateId || !publicKey) throw new Error("Email service is not configured. Please email me directly instead.");
      await emailjs.send(serviceId, templateId, formData, publicKey);
      setStatus({ type: "success", message: "Message sent. Thank you — I’ll get back to you soon." });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({ type: "error", message: error?.text || error?.message || "Your message could not be sent. Please try again or email me directly." });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="contact section-wrap section-space" id="contact" aria-labelledby="contact-title">
      <div className="contact-inner">
      <SectionHeading index="08" eyebrow="Get in touch" title="Let’s build" emphasis="something useful." id="contact-title">
        I’m open to meaningful roles and collaborations. Tell me a little about what you’re working on.
      </SectionHeading>
      <div className="contact-grid">
        <div className="contact-intro" data-reveal>
          <p className="contact-lead">Let’s make something useful.</p>
          <a className="contact-email" href="mailto:Daniel@Njokud.online">Daniel@Njokud.online <ArrowUpRight size={18} /></a>
          <div className="contact-list">{contactLinks.map(({ icon, label, value, href }) => <a href={href} key={label}><span className="contact-icon">{createElement(icon, { size: 16 })}</span><span><small>{label}</small><strong>{value}</strong></span><ArrowUpRight className="contact-arrow" size={15} /></a>)}</div>
          <div className="contact-availability"><span className="status-dot" /> Open to new opportunities</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <label htmlFor="contact-name">Your name</label>
          <input id="contact-name" name="name" autoComplete="name" value={formData.name} onChange={(event) => setFormData({ ...formData, name: event.target.value })} placeholder="How should I address you?" required />
          <label htmlFor="contact-email">Email address</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" value={formData.email} onChange={(event) => setFormData({ ...formData, email: event.target.value })} placeholder="you@example.com" required />
          <label htmlFor="contact-message">A little about your idea</label>
          <textarea id="contact-message" name="message" rows="4" value={formData.message} onChange={(event) => setFormData({ ...formData, message: event.target.value })} placeholder="What are you hoping to build?" required />
          <button className="submit-button" type="submit" disabled={isLoading}>{isLoading ? "Sending…" : <>Send a message <Send size={16} /></>}</button>
          {status.type && <p className={`form-status form-status--${status.type}`} role="status">{status.type === "success" ? <CheckCircle2 size={17} /> : <X size={17} />}{status.message}</p>}
        </form>
      </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark" href="#top" aria-label="Daniel Njoku, back to top"><span className="wordmark-mark">DN</span><span className="wordmark-name">Daniel®</span></a>
      <p>© {new Date().getFullYear()} Daniel Njoku. Made with care in Lagos.</p>
      <div><a href="https://github.com/danielemmzy" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={13} /></a><a href="https://www.linkedin.com/in/daniel-njoku-065687253" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={13} /></a><a href="#top">Back to top <ArrowUpRight size={13} /></a></div>
    </footer>
  );
}

export function PortfolioV2() {
  const [isPreloading, setIsPreloading] = useState(true);
  const finishPreload = useCallback(() => setIsPreloading(false), []);
  useReveal();
  useEffect(() => {
    if (isPreloading || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh, { once: true });
    return () => {
      window.removeEventListener("load", refresh);
    };
  }, [isPreloading]);
  useEffect(() => {
    const id = window.location.hash.slice(1);
    const target = id && document.getElementById(id);
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    }
  }, []);

  return (
    <div className="portfolio-v2">
      <a className="skip-link" href="#main-content">Skip to content</a>
      {isPreloading && <Preloader onComplete={finishPreload} />}
      <Header />
      <main id="main-content">
        <Hero />
        <Ticker />
        <Work />
        <About />
        <Process />
        <Experience />
        <Playground />
        <Testimonials />
        <Toolkit />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

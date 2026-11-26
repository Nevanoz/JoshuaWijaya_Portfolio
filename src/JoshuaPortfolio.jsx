import { useEffect, useRef, useState } from "react";
import "@fontsource-variable/geist";
import "./portfolio.css";
import {
  archiveProjects,
  capabilities,
  featuredProjects,
  heroWorkstation,
  profilePhoto,
  site,
} from "./data/portfolio";

const Arrow = ({ direction = "up" }) => (
  <span className={`arrow arrow--${direction}`} aria-hidden="true">↗</span>
);

function useRevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("has-reveal");
    const items = [...document.querySelectorAll("[data-reveal]")];
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8%" });

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const marker = document.querySelector("#nav-sentinel");
    if (!marker) return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsScrolled(!entry.isIntersecting));
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.dataset.menuOpen = menuOpen ? "true" : "false";
    return () => delete document.body.dataset.menuOpen;
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`}>
      <a className="wordmark" href="#top" aria-label="Joshua Wijaya, back to top">JW<span>.</span></a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>
        <span>{menuOpen ? "Close" : "Menu"}</span>
        <span className="menu-toggle__mark" aria-hidden="true" />
      </button>
      <nav id="site-nav" className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#capabilities" onClick={closeMenu}>Capabilities</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let&apos;s talk <Arrow /></a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <span id="nav-sentinel" className="nav-sentinel" aria-hidden="true" />
      <div className="hero__copy">
        <p className="availability"><span /> Open to software engineering opportunities</p>
        <h1 id="hero-title">I build digital products with <em>clarity</em> and character.</h1>
        <p className="hero__intro">I am a software engineer building useful digital experiences across web, mobile, and games.</p>
        <div className="hero__actions">
          <a className="button button--primary" href="#work">Explore selected work <Arrow direction="down" /></a>
          <a className="text-link" href={site.cv} target="_blank" rel="noreferrer">View résumé <Arrow /></a>
        </div>
      </div>
      <figure className="hero__visual">
        <img src={heroWorkstation} alt="A sunlit desk with a monitor showing code and interface wireframes" />
        <figcaption><span>Workspace study / 2026</span><span>Build. Shape. Connect.</span></figcaption>
      </figure>
      <div className="hero__index" aria-hidden="true"><span>Portfolio / 26</span><span>Software + product</span></div>
    </section>
  );
}

function SectionIntro({ number, title, copy, inverse = false }) {
  return (
    <div className={`section-intro ${inverse ? "section-intro--inverse" : ""}`} data-reveal>
      <p className="section-number">/{number}</p>
      <h2>{title}</h2>
      {copy && <p className="section-intro__copy">{copy}</p>}
    </div>
  );
}

function ProjectTile({ project, index, onOpen }) {
  return (
    <article className={`project project--${project.id} ${project.flagship ? "project--flagship" : ""}`} data-reveal>
      <button className="project__image" type="button" onClick={() => onOpen(project)} aria-label={`View ${project.title} case study`}>
        <img src={project.image} alt={`${project.title} project preview`} />
        <span className="project__image-action" aria-hidden="true">View case <Arrow /></span>
      </button>
      <div className="project__body">
        <div className="project__meta"><span>{project.number}</span><span>{project.type}</span><span>{project.year}</span></div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <div className="project__footer">
          <button className="text-link" type="button" onClick={() => onOpen(project)}>Read project notes <Arrow /></button>
          {project.link && <a className="text-link text-link--muted" href={project.link} target="_blank" rel="noreferrer">Live site <Arrow /></a>}
        </div>
      </div>
      <span className="project__order" aria-hidden="true">0{index + 1}</span>
    </article>
  );
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !project) return undefined;
    dialog.showModal();
    document.body.dataset.dialogOpen = "true";
    const handleClose = () => onClose();
    dialog.addEventListener("close", handleClose);
    return () => {
      dialog.removeEventListener("close", handleClose);
      delete document.body.dataset.dialogOpen;
      if (dialog.open) dialog.close();
    };
  }, [project, onClose]);

  if (!project) return null;
  return (
    <dialog ref={dialogRef} className="project-dialog" onCancel={onClose}>
      <div className="project-dialog__topbar">
        <p>{project.number} / {project.type}</p>
        <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close project details">Close</button>
      </div>
      <div className="project-dialog__media">
        {project.video ? <video controls playsInline poster={project.image}><source src={project.video} type="video/mp4" /></video> : <img src={project.image} alt={`${project.title} detailed project preview`} />}
      </div>
      <div className="project-dialog__content">
        <div><p className="project-dialog__year">Project / {project.year}</p><h2>{project.title}</h2></div>
        <div>
          <p className="project-dialog__detail">{project.detail}</p>
          <ul aria-label="Contributions">{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul>
          {project.link && <a className="button button--dark" href={project.link} target="_blank" rel="noreferrer">Visit live project <Arrow /></a>}
        </div>
      </div>
    </dialog>
  );
}

function Work() {
  const [activeProject, setActiveProject] = useState(null);
  return (
    <section className="work section" id="work" aria-labelledby="work-title">
      <SectionIntro number="01" title="Selected work" copy="A few projects where product thinking, visual judgment, and implementation meet." />
      <div className="project-grid">
        {featuredProjects.map((project, index) => <ProjectTile key={project.id} project={project} index={index} onOpen={setActiveProject} />)}
      </div>
      <ProjectDialog project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}

function Capabilities() {
  return (
    <section className="capabilities section" id="capabilities" aria-labelledby="capabilities-title">
      <SectionIntro number="02" title="Capabilities" inverse copy="I work across the useful space between an idea and the experience that ships." />
      <div className="capability-list">
        {capabilities.map((capability) => (
          <article className="capability" key={capability.title} data-reveal>
            <span className="capability__index">{capability.index}</span><h3>{capability.title}</h3><p>{capability.copy}</p>
            <ul>{capability.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

function Archive() {
  return (
    <section className="archive section" aria-labelledby="archive-title">
      <div className="archive__title" data-reveal><p className="section-number">/03</p><h2 id="archive-title">More experiments</h2></div>
      <div className="archive__list">
        {archiveProjects.map((project, index) => (
          <article className="archive-row" key={project.title} data-reveal>
            <span>0{index + 5}</span><div><h3>{project.title}</h3><p>{project.type}</p></div><img src={project.image} alt="" /><span>{project.year}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="about__portrait" data-reveal><img src={profilePhoto} alt="Portrait of Joshua Wijaya" /><p>Based in Indonesia<br />Building for the web</p></div>
      <div className="about__copy" data-reveal>
        <p className="section-number">/04 About</p><h2 id="about-title">Curious across disciplines, precise where it matters.</h2>
        <div className="about__body"><p>I am a software engineer who cares about the whole product, not only the code behind it.</p><p>My background across frontend development, interface design, mobile concepts, and game experiments helps me see technical decisions from the user&apos;s side. I enjoy learning fast, working through ambiguity, and making complex things feel direct.</p></div>
        <a className="text-link" href={site.cv} target="_blank" rel="noreferrer">Download résumé <Arrow direction="down" /></a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section" id="contact" aria-labelledby="contact-title">
      <p className="section-number" data-reveal>/05 Start a conversation</p>
      <div className="contact__main" data-reveal><h2 id="contact-title">Have a role, project, or idea worth building?</h2><a className="contact__email" href={`mailto:${site.email}`}>Let&apos;s talk <Arrow /></a></div>
      <div className="contact__footer"><p>Available for internship and full-time opportunities.</p><div><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><a href={site.github} target="_blank" rel="noreferrer">GitHub <Arrow /></a></div></div>
    </section>
  );
}

function Footer() {
  return <footer className="footer"><a className="wordmark" href="#top">JW<span>.</span></a><p>Designed and built by Joshua Wijaya © 2026</p><a href="#top">Back to top ↑</a></footer>;
}

export default function JoshuaPortfolio() {
  useRevealOnScroll();
  return (
    <div className="portfolio-shell">
      <a className="skip-link" href="#main">Skip to content</a><Header />
      <main id="main"><Hero /><Work /><Capabilities /><Archive /><About /><Contact /></main>
      <Footer />
    </div>
  );
}

import { useEffect, useState, type FormEvent, type PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Download,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Navigation,
  Send,
  Sparkles,
  Sun,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";

const emailAddress = "manognamanu615@gmail.com";
const linkedInUrl = "https://linkedin.com/in/Manogna-Narapureddy";
const resumeUrl = `${import.meta.env.BASE_URL}Manogna-Narapureddy-Resume.pdf`;
const roles = [
  "Python Developer",
  "Data Science Enthusiast",
  "Frontend Developer",
  "Technology Explorer",
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" },
];

function Reveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
  id?: string;
}) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      <span className="eyebrow"><Sparkles size={14} aria-hidden="true" />{eyebrow}</span>
      <h2 id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header({ theme, onThemeToggle }: { theme: "light" | "dark"; onThemeToggle: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        const active = visibleSections.sort(
          (first, second) => second.intersectionRatio - first.intersectionRatio,
        )[0];
        if (active) setActiveSection(active.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    document.querySelectorAll<HTMLElement>("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label="Manogna Narapureddy, home">
        <span className="wordmark-mark">M<span>.</span></span>
        <span>manogna<span className="wordmark-period">.</span></span>
      </a>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav
        className={`primary-navigation${menuOpen ? " primary-navigation-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            className={activeSection === item.href.slice(1) ? "nav-link-active" : ""}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <button
          className="theme-toggle"
          type="button"
          onClick={onThemeToggle}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
        >
          {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Let&apos;s connect <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function TypingRole() {
  const reduceMotion = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion) {
      setDisplayed(roles[0]);
      return;
    }

    const word = roles[wordIndex];
    const delay = !deleting && displayed === word ? 1200 : deleting ? 38 : 82;
    const timeout = window.setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, displayed.length + 1);
        setDisplayed(next);
        if (next === word) setDeleting(true);
      } else {
        const next = word.slice(0, Math.max(0, displayed.length - 1));
        setDisplayed(next);
        if (!next) {
          setDeleting(false);
          setWordIndex((index) => (index + 1) % roles.length);
        }
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [deleting, displayed, reduceMotion, wordIndex]);

  return (
    <span className="typing-line">
      <span className="sr-only">{roles.join(", ")}</span>
      <span className="typing-prefix">I&apos;m a </span>
      <span className="typing-word" aria-hidden="true">{displayed}</span>
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}

function Avatar() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="hero-visual" aria-label="Animated monogram avatar for Manogna Narapureddy">
      <motion.div
        className="avatar-orbit avatar-orbit-outer"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="avatar-orbit avatar-orbit-inner"
        aria-hidden="true"
        animate={reduceMotion ? undefined : { rotate: -360 }}
        transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="avatar-disc"
        initial={reduceMotion ? false : { scale: 0.88, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: reduceMotion ? 0 : [0, -9, 0] }}
        transition={reduceMotion ? { duration: 0.55 } : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="avatar-glint" aria-hidden="true" />
        <span className="avatar-initials">MN</span>
        <span className="avatar-caption"><Sparkles size={14} /> curious by nature</span>
      </motion.div>
      <motion.div
        className="floating-card floating-card-top"
        animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="floating-icon"><Code2 size={17} /></span>
        <span><strong>Curious mind</strong><small>Always exploring</small></span>
      </motion.div>
      <motion.div
        className="floating-card floating-card-bottom"
        animate={reduceMotion ? undefined : { y: [0, 7, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="floating-icon floating-icon-pink"><MapPin size={16} /></span>
        <span><strong>Tirupati, India</strong><small>Andhra Pradesh</small></span>
      </motion.div>
      <span className="hero-sparkle hero-sparkle-one" aria-hidden="true">✳</span>
      <span className="hero-sparkle hero-sparkle-two" aria-hidden="true">✦</span>
    </div>
  );
}

function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="hero-inner">
        <motion.div
          className="hero-copy"
          initial={reduceMotion ? false : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="availability-pill"><span className="availability-dot" /> CSE · DATA SCIENCE · CLASS OF 2028</span>
          <p className="hero-kicker">HELLO, I&apos;M MANOGNA</p>
          <h1 id="hero-title">Ideas into<br /><span>thoughtful</span> solutions<span className="hero-period">.</span></h1>
          <p className="hero-role">Computer Science &amp; Data Science Undergraduate</p>
          <div className="hero-typing"><TypingRole /></div>
          <p className="hero-intro">
            A technology-loving student at AITS Tirupati, curious about data, development
            and building practical solutions that make a difference in everyday moments.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href={resumeUrl} download="Manogna-Narapureddy-Resume.pdf">
              <Download size={16} aria-hidden="true" /> Download resume
            </a>
            <a className="button button-secondary" href="#contact">
              Let&apos;s connect <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <a className="hero-linkedin" href={linkedInUrl} target="_blank" rel="noreferrer">
            <Linkedin size={16} aria-hidden="true" /> Find me on LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </motion.div>
        <Reveal className="hero-art">
          <Avatar />
        </Reveal>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
    </section>
  );
}

const focusPoints = [
  { icon: BrainCircuit, label: "Problem-solving mindset" },
  { icon: Navigation, label: "Practical technology" },
  { icon: Award, label: "Hackathon participation" },
  { icon: Sparkles, label: "Always learning" },
];

function About() {
  return (
    <section className="section section-about" id="about" aria-labelledby="about-title">
      <div className="page-width about-layout">
        <Reveal className="about-copy">
          <SectionHeading id="about-title" eyebrow="A little about me" title="Curious about technology. Focused on what it can do." />
          <p className="about-lead">
            I&apos;m a B.Tech Computer Science and Data Science student at AITS Tirupati with
            a genuine curiosity for technology and its potential to solve everyday problems.
          </p>
          <p>
            I enjoy thinking through challenges, learning by doing, and exploring how
            practical technology can become a useful, approachable experience. Hackathons
            have given me a chance to learn alongside others; I&apos;m always looking for the
            next idea, tool, or skill to explore.
          </p>
          <a className="text-link" href="#journey">Explore my journey <ArrowRight size={15} /></a>
        </Reveal>
        <Reveal className="about-card-wrap" delay={0.1}>
          <div className="about-card">
            <span className="about-card-label">HOW I LIKE TO WORK</span>
            <h3>Stay curious.<br /><span>Make it useful.</span></h3>
            <div className="focus-list">
              {focusPoints.map(({ icon: Icon, label }) => (
                <div className="focus-item" key={label}><span><Icon size={16} /></span>{label}<Check size={14} className="focus-check" /></div>
              ))}
            </div>
            <div className="about-card-decoration" aria-hidden="true">M<span>.</span></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  skills: string[];
  note: string;
};

const skillGroups: SkillGroup[] = [
  { title: "Programming", icon: Code2, skills: ["Python", "MySQL"], note: "Languages & databases" },
  { title: "Data & productivity", icon: BarChart3, skills: ["Excel", "Power BI", "Jupyter Notebook"], note: "Working with data" },
  { title: "Development tools", icon: BriefcaseBusiness, skills: ["GitHub", "Visual Studio Code"], note: "Building & collaborating" },
  { title: "Technologies", icon: Layers3, skills: ["Flutter", "Firebase"], note: "App development" },
];

function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="section section-skills" id="skills" aria-labelledby="skills-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            eyebrow="Tools in my toolkit"
            title="A growing set of skills."
            description="Technologies and tools I’ve explored across programming, data, development and application building."
            id="skills-title"
          />
        </Reveal>
        <div className="skills-grid">
          {skillGroups.map(({ title, icon: Icon, skills, note }, index) => (
            <Reveal key={title} delay={index * 0.07}>
              <motion.article className="skill-card" whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                <div className="skill-card-top">
                  <span className="skill-icon"><Icon size={19} aria-hidden="true" /></span>
                  <span className="skill-index">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p className="skill-note">{note}</p>
                <div className="skill-tags">
                  {skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
                </div>
                <div className="skill-progress" aria-hidden="true">
                  <motion.span
                    initial={{ scaleX: reduceMotion ? 1 : 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.08 + 0.16, ease: "easeOut" }}
                  />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
        <p className="skills-footnote">A snapshot of the tools and technologies included in my portfolio.</p>
      </div>
    </section>
  );
}

function Project() {
  return (
    <section className="section section-projects" id="projects" aria-labelledby="projects-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            eyebrow="Featured project · 01"
            title="Help, a little closer."
            description="A practical location-based concept for finding nearby emergency help when it matters."
            id="projects-title"
          />
        </Reveal>
        <Reveal className="project-showcase" delay={0.08}>
          <div className="project-visual">
            <div className="map-visual" role="img" aria-label="Illustrated map with nearby hospital, police station, and location markers">
              <span className="map-road map-road-one" /><span className="map-road map-road-two" />
              <span className="map-road map-road-three" /><span className="map-road map-road-four" />
              <span className="map-block map-block-one" /><span className="map-block map-block-two" />
              <span className="map-block map-block-three" /><span className="map-block map-block-four" />
              <span className="map-pin map-pin-main"><Navigation size={19} fill="currentColor" /></span>
              <span className="map-pin map-pin-hospital"><span>+</span></span>
              <span className="map-pin map-pin-police"><BriefcaseBusiness size={15} /></span>
              <div className="map-search-card"><span className="map-search-icon"><MapPin size={15} /></span><span><strong>Nearby help</strong><small>Location-based discovery</small></span><ArrowUpRight size={15} /></div>
              <span className="map-label map-label-one">HOSPITAL</span>
              <span className="map-label map-label-two">POLICE</span>
            </div>
            <div className="project-visual-caption"><span><span className="availability-dot" /> LOCATION-BASED DISCOVERY</span><span>01 / 01</span></div>
          </div>
          <div className="project-content">
            <div className="project-overline"><span>01</span><span>FEATURED PROJECT</span></div>
            <h3>Emergency<br /><span>Resource Finder</span></h3>
            <p className="project-summary">
              A location-based application designed to help people quickly locate nearby
              emergency services, including hospitals and police stations.
            </p>
            <div className="project-details">
              <div className="project-detail">
                <span className="project-detail-icon"><Navigation size={16} /></span>
                <span><strong>Objective</strong><small>Make nearby emergency help easier to discover through location-aware search.</small></span>
              </div>
              <div className="project-detail">
                <span className="project-detail-icon"><Layers3 size={16} /></span>
                <span><strong>Key features</strong><small>GPS-based discovery, nearby services, search and filtering, and real-time location results.</small></span>
              </div>
              <div className="project-detail">
                <span className="project-detail-icon"><Users size={16} /></span>
                <span><strong>Contribution</strong><small>Focused the experience on an approachable way to discover nearby essential services using location, search and filters.</small></span>
              </div>
              <div className="project-detail">
                <span className="project-detail-icon"><Sparkles size={16} /></span>
                <span><strong>Learning outcomes</strong><small>Exploring location-aware discovery, information presentation, and user-friendly interfaces for time-sensitive needs.</small></span>
              </div>
            </div>
            <a className="project-cta" href="#contact">Ask me about this project <ArrowRight size={15} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const education = [
  {
    level: "UNDERGRADUATE",
    course: "B.Tech · CSE–DS",
    school: "AITS Tirupati",
    years: "2024 — 2028",
    gpa: "8.9",
    icon: Code2,
  },
  {
    level: "INTERMEDIATE",
    course: "Intermediate",
    school: "Nucleus, Nandyal",
    years: "2022 — 2024",
    gpa: "9.2",
    icon: BarChart3,
  },
  {
    level: "SECONDARY SCHOOL",
    course: "SSC",
    school: "Nehru School",
    years: "2022",
    gpa: "9.7",
    icon: GraduationCap,
  },
];

const activities = [
  { title: "National Level Hackathon", kind: "HACKATHON" },
  { title: "Internal Hackathon", kind: "SIDDHARTHA COLLEGE · POTTOR" },
  { title: "Replicode Hackathon", kind: "FRONTEND DEVELOPMENT" },
  { title: "College Events", kind: "CAMPUS ACTIVITIES" },
];

const coreSkills = [
  "Problem solving",
  "Logical thinking",
  "Teamwork",
  "Communication",
  "Adaptability",
  "Collaboration",
];

function Journey() {
  return (
    <section className="section section-journey" id="journey" aria-labelledby="journey-title">
      <div className="page-width">
        <Reveal>
          <SectionHeading
            eyebrow="The path so far"
            title="Learning, building, showing up."
            description="An academic foundation alongside the people, projects and events that keep me growing."
            id="journey-title"
          />
        </Reveal>
        <div className="journey-layout">
          <Reveal className="education-column" delay={0.05}>
            <div className="subsection-title"><span className="subsection-icon"><GraduationCap size={17} /></span><h3>Education</h3></div>
            <div className="education-timeline">
              {education.map(({ level, course, school, years, gpa, icon: Icon }) => (
                <article className="education-card" key={school}>
                  <span className="timeline-marker"><Icon size={16} /></span>
                  <div className="education-topline"><span className="education-label">{level}</span><span className="education-dates">{years}</span></div>
                  <h4>{course}</h4>
                  <p>{school}</p>
                  <span className="gpa-chip"><GraduationCap size={13} /> GPA <strong>{gpa}</strong></span>
                </article>
              ))}
            </div>
          </Reveal>
          <div className="experience-column">
            <Reveal delay={0.12}>
              <div className="subsection-title"><span className="subsection-icon"><Users size={17} /></span><h3>Experience &amp; leadership</h3></div>
              <article className="leadership-card">
                <div className="leadership-top"><span className="leadership-icon">GfG</span><span className="leadership-badge">CAMPUS LEADERSHIP</span></div>
                <h4>GFG Campus Mantri</h4>
                <p>Campus leadership rooted in technical awareness, student engagement, communication and coordination.</p>
                <div className="leadership-tags"><span>Awareness</span><span>Engagement</span><span>Coordination</span></div>
              </article>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="subsection-title activities-title"><span className="subsection-icon"><Award size={17} /></span><h3>Hackathons &amp; activities</h3></div>
              <div className="activity-grid">
                {activities.map((activity, index) => (
                  <motion.article className="activity-card" key={activity.title} whileHover={{ y: -3 }}>
                    <span className="activity-number">0{index + 1}</span>
                    <span className="activity-icon"><Award size={15} /></span>
                    <h4>{activity.title}</h4>
                    <span className="activity-kind">{activity.kind}</span>
                  </motion.article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
        <Reveal className="core-skills-panel" delay={0.12}>
          <div className="core-skills-heading"><span className="subsection-icon"><BrainCircuit size={17} /></span><div><h3>How I show up</h3><p>Core skills I bring to learning and collaboration.</p></div></div>
          <div className="core-skills-list">
            {coreSkills.map((skill) => <span className="core-skill" key={skill}><Check size={13} />{skill}</span>)}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const senderEmail = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    if (!name || !senderEmail || !message) {
      setStatus("Please complete each field before sending.");
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${senderEmail}\n\n${message}`);
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with your message ready to send.");
  }

  return (
    <section className="section section-contact" id="contact" aria-labelledby="contact-title">
      <div className="page-width contact-layout">
        <Reveal className="contact-copy">
          <SectionHeading
            eyebrow="Start a conversation"
            title="Good ideas start with hello."
            description="Have a project, opportunity, or an interesting idea? I’d love to hear from you."
            id="contact-title"
          />
          <a className="contact-email" href={`mailto:${emailAddress}`}>
            <span className="contact-email-icon"><Mail size={18} /></span>
            <span><small>EMAIL ME</small><strong>{emailAddress}</strong></span>
            <ArrowUpRight size={17} className="contact-email-arrow" aria-hidden="true" />
          </a>
          <a className="contact-social" href={linkedInUrl} target="_blank" rel="noreferrer">
            <span className="contact-social-icon"><Linkedin size={17} /></span>
            <span><small>LET&apos;S CONNECT</small><strong>LinkedIn</strong></span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <p className="contact-location"><MapPin size={15} /> Tirupati, Andhra Pradesh</p>
        </Reveal>
        <Reveal className="contact-form-wrap" delay={0.12}>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-heading"><span>WRITE ME A NOTE</span><Send size={17} /></div>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows={4} placeholder="What would you like to talk about?" required maxLength={3000} />
            <button className="button button-primary form-submit" type="submit">Send message <ArrowRight size={16} /></button>
            <p className="form-note" role="status" aria-live="polite">
              {status || "Your email app will open with your message ready to send."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setShowBackToTop(window.scrollY > 560);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  return (
    <>
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <a className="footer-brand" href="#home">
            <span className="wordmark-mark">M<span>.</span></span>
            <span><strong>Manogna Narapureddy</strong><small>CSE &amp; DATA SCIENCE UNDERGRADUATE</small></span>
          </a>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
          </nav>
          <a className="footer-linkedin" href={linkedInUrl} target="_blank" rel="noreferrer" aria-label="Connect on LinkedIn">
            <Linkedin size={17} />
          </a>
        </div>
        <div className="page-width footer-bottom">
          <span>© {new Date().getFullYear()} Manogna Narapureddy</span>
          <a href={`mailto:${emailAddress}`}><Mail size={13} /> Say hello</a>
        </div>
      </footer>
      <a className={`back-to-top${showBackToTop ? " back-to-top-visible" : ""}`} href="#home" aria-label="Back to top" tabIndex={showBackToTop ? 0 : -1}>
        <ArrowUpRight size={18} />
      </a>
    </>
  );
}

function App() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header theme={theme} onThemeToggle={() => setTheme((current) => current === "light" ? "dark" : "light")} />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Project />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;

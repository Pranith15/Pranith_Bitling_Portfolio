import { useEffect, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Database,
  Download,
  FileText,
  GraduationCap,
  Layers3,
  Link2,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  Trophy,
  X,
} from 'lucide-react'
import { certifications, education, experience, profile, projects, skills } from './data'
import './index.css'

const navigation = [
  { label: 'Home', id: 'top' },
  { label: 'About Me', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
  { label: 'Resume', href: profile.resumeUrl, external: true },
]

const copyrightYear = new Date().getFullYear()

const iconMap = {
  Code2,
  Layers3,
  Database,
  BriefcaseBusiness,
}

const skillLogoMap = {
  Python: 'python/python-original.svg',
  'JavaScript (ES6+)': 'javascript/javascript-original.svg',
  SQL: 'sqlite/sqlite-original.svg',
  HTML5: 'html5/html5-original.svg',
  HTML: 'html5/html5-original.svg',
  CSS3: 'css3/css3-original.svg',
  CSS: 'css3/css3-original.svg',
  'React.js': 'react/react-original.svg',
  Django: 'django/django-plain.svg',
  'Django REST Framework': 'django/django-plain.svg',
  SQLite: 'sqlite/sqlite-original.svg',
  MySQL: 'mysql/mysql-original.svg',
  'Git & GitHub': 'git/git-original.svg',
  'VS Code': 'vscode/vscode-original.svg',
  Postman: 'postman/postman-original.svg',
}

function SkillLogo({ name }) {
  const icon = skillLogoMap[name]

  return (
    <span className="skill-logo" aria-hidden="true">
      {icon ? (
        <img
          src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}`}
          alt=""
          loading="lazy"
        />
      ) : (
        <Code2 size={13} />
      )}
    </span>
  )
}

function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="section-heading" data-reveal>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function ThemeButton({ theme, onToggle }) {
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button
      className="icon-button theme-button"
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  )
}

function SocialLinks({ compact = false }) {
  return (
    <div className={`social-links${compact ? ' social-links-compact' : ''}`}>
      <a
        href={profile.githubUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Pranith on GitHub"
      >
        <Code2 size={17} aria-hidden="true" />
        <span>GitHub</span>
        {!compact && <ArrowUpRight size={13} aria-hidden="true" />}
      </a>
      {profile.linkedinUrl ? (
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Pranith on LinkedIn"
        >
          <Link2 size={17} aria-hidden="true" />
          <span>LinkedIn</span>
          {!compact && <ArrowUpRight size={13} aria-hidden="true" />}
        </a>
      ) : (
        <span className="social-placeholder" title="Add a verified profile URL in src/data.js">
          <Link2 size={17} aria-hidden="true" />
          <span>LinkedIn · add URL</span>
        </span>
      )}
      {profile.leetcodeUrl && (
        <a
          href={profile.leetcodeUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Pranith on LeetCode"
        >
          <Trophy size={17} aria-hidden="true" />
          <span>LeetCode</span>
          {!compact && <ArrowUpRight size={13} aria-hidden="true" />}
        </a>
      )}
    </div>
  )
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id], header[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id || 'top')
        })
      },
      { rootMargin: '-38% 0px -52% 0px' },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <a className="brand" href="#top" onClick={closeMenu} aria-label="Pranith Bitling, home">
        <span className="brand-mark">PB</span>
        <span className="brand-name">Pranith<span>.</span></span>
      </a>
      <div id="mobile-navigation" className={`nav-links${menuOpen ? ' nav-links-open' : ''}`}>
        {navigation.map(({ label, id, href, external }) => (
          <a
            key={id || label}
            href={href || `#${id}`}
            onClick={closeMenu}
            target={external ? '_blank' : undefined}
            rel={external ? 'noreferrer' : undefined}
            aria-current={!external && activeSection === id ? 'location' : undefined}
          >
            {label}
          </a>
        ))}
        <a className="nav-mobile-contact" href="#contact" onClick={closeMenu}>
          Let&apos;s connect <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <div className="nav-actions">
        <ThemeButton theme={theme} onToggle={onToggleTheme} />
        <a className="nav-cta" href="#contact">
          Let&apos;s connect <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <button
        className="icon-button menu-button"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
      </button>
    </nav>
  )
}

function ProfilePhoto() {
  return (
    <aside className="hero-visual" aria-label="Professional portrait of Pranith Bitling">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="portrait-frame">
        <img
          src="/assets/pranith-bitling.jpg"
          alt="Pranith Bitling"
          fetchPriority="high"
        />
      </div>
      <div className="portrait-badge">
        <span className="availability-dot" />
        Open to opportunities
      </div>
    </aside>
  )
}

function Hero() {
  return (
    <header className="hero-section page-shell" id="top">
      <div className="hero-copy">
        <div className="availability-pill" data-reveal>
          <span className="availability-dot" />
          2026 CSE graduate <span className="pill-divider">·</span> Open to opportunities
        </div>
        <p className="hero-overline" data-reveal>PYTHON FULL STACK DEVELOPER <span> / </span> SOFTWARE DEVELOPER</p>
        <h1 data-reveal>
          Hi, I&apos;m
          <span className="hero-name">Pranith<span className="name-period">.</span></span>
          <span className="hero-surname">Bitling</span>
        </h1>
        <p className="hero-lede" data-reveal>
          I build responsive full-stack applications with <span>React, Django, and REST APIs.</span>
        </p>
        <p className="hero-description" data-reveal>
          A 2026 Computer Science and Engineering (Data Science) graduate with hands-on experience building full-stack web applications.
        </p>
        <div className="hero-buttons" data-reveal>
          <a className="button button-primary" href="#projects">
            Explore my projects <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <FileText size={16} aria-hidden="true" /> View resume
          </a>
          <a
            className="button button-secondary"
            href="/assets/pranith-bitling-resume.pdf"
            download="Pranith-Bitling-Resume.pdf"
          >
            <Download size={16} aria-hidden="true" /> Download resume
          </a>
        </div>
        <div className="hero-social" data-reveal>
          <span className="social-caption">FIND ME ON</span>
          <SocialLinks compact />
          <a className="hero-email-link" href={`mailto:${profile.email}`}>
            <Mail size={15} aria-hidden="true" /> Email
          </a>
        </div>
      </div>
      <ProfilePhoto />
      <a className="scroll-cue" href="#about">
        <span>Scroll to explore</span><ArrowDownRight size={15} aria-hidden="true" />
      </a>
      <div className="hero-index">01 <span>—</span> INTRODUCTION</div>
    </header>
  )
}

function About() {
  return (
    <section className="section section-about" id="about">
      <div className="page-shell about-layout">
        <SectionHeading eyebrow="PROFILE" title="Python full-stack developer with a product mindset." />
        <div className="about-content" data-reveal>
          <p className="about-lede">
            I&apos;m a <strong>2026 Computer Science and Engineering graduate</strong> focused on Python full-stack development, building responsive interfaces and connecting them to practical backend APIs.
          </p>
          <p>
            My projects use React, Django REST Framework, SQL databases, and secure authentication. I&apos;m comfortable building responsive interfaces and connecting them to REST APIs.
          </p>
          <p>
            I bring adaptability, collaboration, and a steady appetite for learning. I&apos;m looking for an entry-level opportunity where I can contribute, keep improving, and help build useful software.
          </p>
          <div className="about-facts">
            <div><span>01</span><strong>B.Tech CSE</strong><small>Graduate · 2026</small></div>
            <div><span>02</span><strong>8.6 / 10</strong><small>CGPA</small></div>
            <div><span>03</span><strong>My focus</strong><small>Python full-stack development</small></div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section className="section section-skills" id="skills">
      <div className="page-shell">
        <SectionHeading eyebrow="TOOLS I WORK WITH" title="A practical foundation." >
          The tools I&apos;ve used in coursework and projects — with room to grow.
        </SectionHeading>
        <div className="skills-grid">
          {skills.map(({ title, icon, items }) => {
            const Icon = iconMap[icon]
            return (
              <article className="skill-card" key={title} data-reveal>
                <div className="skill-card-heading">
                  <span className="skill-icon"><Icon size={18} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                </div>
                <ul className="skill-tags">
                  {items.map((item) => (
                    <li key={item}>
                      <SkillLogo name={item} />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
        <p className="skills-note" data-reveal>
          <span className="skills-note-mark">+</span>
          I&apos;m always open to learning the right tool for the problem.
        </p>
      </div>
    </section>
  )
}

function ProjectPreview({ project }) {
  const { name, screenshot } = project

  if (!screenshot) {
    return (
      <div className="project-preview project-art-preview" aria-hidden="true">
        <span className="project-art-kicker">MACHINE LEARNING / TELECOM</span>
        <div className="project-art-content">
          <div>
            <span className="project-art-label">CHURNIQ</span>
            <strong>Customer<br />retention intelligence</strong>
          </div>
          <div className="project-art-score">
            <span>RISK SCORING</span>
            <div className="project-art-bars">
              <i /><i /><i /><i /><i /><i /><i /><i />
            </div>
          </div>
        </div>
        <span className="project-art-footer">PREDICT <b>·</b> PRIORITIZE <b>·</b> EXPLORE</span>
      </div>
    )
  }

  return (
    <div className="project-preview project-screenshot-preview">
      <img
        className="project-screenshot"
        src={screenshot}
        alt={`${name} live website screenshot`}
        loading="lazy"
      />
      <span className="preview-caption">LIVE SITE SNAPSHOT</span>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <article className={`project-card project-card-${project.type}`} data-reveal>
      <ProjectPreview project={project} />
      <div className="project-card-body">
        <div className="project-meta">
          <span>{String(index + 1).padStart(2, '0')}</span>
          <span>{project.category}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="project-highlights">
          {project.highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <ul className="project-tags">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="project-links">
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub <Code2 size={14} aria-hidden="true" />
          </a>
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Live demo <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section className="section section-projects" id="projects">
      <div className="page-shell">
        <div className="projects-heading-row">
          <SectionHeading eyebrow="SELECTED PROJECTS" title="Applications built for practical use." >
            Full-stack and frontend projects focused on useful workflows and clear user experiences.
          </SectionHeading>
          <span className="project-count">{String(projects.length).padStart(2, '0')} <span>PROJECTS</span></span>
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project, index) => <ProjectCard project={project} index={index} key={project.name} />)}
        </div>
        {projects.length > 3 && (
          <button className="view-more-projects" type="button" onClick={() => setShowAll((visible) => !visible)}>
            {showAll ? 'Show fewer projects' : 'View more projects'}
            <ChevronDown className={showAll ? 'chevron-up' : ''} size={16} aria-hidden="true" />
          </button>
        )}
        <div className="all-projects-link">
          <span>Explore more repositories and experiments on GitHub.</span>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">
            Explore GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}

function GitHubActivity() {
  const [stats, setStats] = useState(null)
  const [statsError, setStatsError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://api.github.com/users/Pranith15', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
        return response.json()
      })
      .then((data) => {
        setStats({
          repositories: data.public_repos,
          followers: data.followers,
          following: data.following,
          gists: data.public_gists,
        })
      })
      .catch((error) => {
        if (error.name === 'AbortError') return
        console.error('Unable to load GitHub profile stats:', error)
        setStatsError('GitHub statistics are temporarily unavailable.')
      })

    return () => controller.abort()
  }, [])

  const statItems = stats
    ? [
        ['Public repositories', stats.repositories],
        ['Followers', stats.followers],
        ['Following', stats.following],
        ['Public gists', stats.gists],
      ]
    : []

  return (
    <section className="section section-github" id="github-activity">
      <div className="page-shell">
        <div className="github-heading">
          <SectionHeading eyebrow="OPEN SOURCE" title="GitHub activity.">
            A live look at my public GitHub profile and contribution history.
          </SectionHeading>
          <a className="github-profile-link" href={profile.githubUrl} target="_blank" rel="noreferrer">
            Visit GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
        <div className="github-stats-grid">
          <div className="github-stat-panel" aria-live="polite">
            <div className="github-stat-heading"><Code2 size={18} aria-hidden="true" /><h3>Profile stats</h3></div>
            {stats ? (
              <dl className="github-stat-list">
                {statItems.map(([label, value]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="github-stats-message">{statsError || 'Loading public GitHub statistics…'}</p>
            )}
          </div>
          <div className="github-calendar-panel">
            <div className="github-stat-heading"><Code2 size={18} aria-hidden="true" /><h3>Contribution calendar</h3></div>
            <a href={`${profile.githubUrl}?tab=overview`} target="_blank" rel="noreferrer">
              <img
                className="github-calendar"
                src="https://ghchart.rshah.org/Pranith15"
                alt="GitHub contribution calendar for Pranith15"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section section-education" id="experience">
      <div className="page-shell education-layout">
        <SectionHeading eyebrow="INTERNSHIP EXPERIENCE" title="Learning through real work." />
        <div className="education-list">
          {experience.map((item, index) => (
            <article className={`education-item${index === 0 ? ' education-current' : ''}`} key={item.organization} data-reveal>
              <span className="education-marker"><BriefcaseBusiness size={16} aria-hidden="true" /></span>
              <div className="education-main">
                <div className="education-title-row">
                  <h3>{item.role}</h3>
                  <span>{item.period}</span>
                </div>
                <p>{item.organization}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Education() {
  return (
    <section className="section section-education" id="education">
      <div className="page-shell education-layout">
        <SectionHeading eyebrow="EDUCATION & CREDENTIALS" title="The foundation behind the work." />
        <div className="education-content">
          <div className="education-list">
            {education.map((item, index) => (
              <article className={`education-item${index === 0 ? ' education-current' : ''}`} key={item.school} data-reveal>
                <span className="education-marker"><GraduationCap size={17} aria-hidden="true" /></span>
                <div className="education-main">
                  <div className="education-title-row">
                    <h3>{item.degree}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p>{item.school}</p>
                  {item.result && <span className="education-result">{item.result}</span>}
                </div>
              </article>
            ))}
          </div>
          <div className="certifications-panel" data-reveal>
            <div className="certifications-title">
              <span className="skill-icon"><BriefcaseBusiness size={17} aria-hidden="true" /></span>
              <div><span className="eyebrow">COURSES & CREDENTIALS</span><h3>Learning in progress.</h3></div>
            </div>
            <p className="certifications-intro">Courses and credentials supporting my development practice.</p>
            <ul className="certification-list">
              {certifications.map((item) => (
                <li key={item.name}>
                  <span className="certification-check"><Check size={13} aria-hidden="true" /></span>
                  <span><strong>{item.name}</strong><small>{item.provider}</small></span>
                  {item.url ? (
                    <a className="certification-label" href={item.url} target="_blank" rel="noreferrer" aria-label={`View ${item.name} certificate`}>
                      VIEW
                    </a>
                  ) : (
                    <span className="certification-label">GOLD</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [copyMessage, setCopyMessage] = useState('')

  const copyEmail = async () => {
    if (!navigator.clipboard) {
      setCopyMessage('Clipboard unavailable — select the email address to copy.')
      return
    }
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyMessage('Email copied to clipboard.')
    } catch (error) {
      console.error('Unable to copy email address:', error)
      setCopyMessage('Could not copy — select the email address to copy.')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name').trim()
    const email = formData.get('email').trim()
    const message = formData.get('message').trim()
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section section-contact" id="contact">
      <div className="page-shell contact-shell">
        <div className="contact-left" data-reveal>
          <span className="eyebrow">HAVE A ROLE OR AN IDEA?</span>
          <h2>Let&apos;s build<br />something <span>useful.</span></h2>
          <p>I&apos;m open to entry-level Software Developer, Python Full Stack, and AI/ML opportunities. If you&apos;re building something useful, I&apos;d be glad to connect.</p>
          <a className="button button-primary contact-email-cta" href={`mailto:${profile.email}`}>
            Say hello <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-details" data-reveal>
          <div className="contact-detail">
            <span className="contact-icon"><Mail size={17} aria-hidden="true" /></span>
            <div><span>EMAIL</span><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
            <button className="copy-email" type="button" onClick={copyEmail} aria-label="Copy email address">
              <Copy size={15} aria-hidden="true" />
            </button>
          </div>
          <div className="contact-detail">
            <span className="contact-icon"><Phone size={17} aria-hidden="true" /></span>
            <div><span>PHONE</span><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </div>
          <div className="contact-detail">
            <span className="contact-icon"><MapPin size={17} aria-hidden="true" /></span>
            <div><span>LOCATION</span><p>{profile.location}</p></div>
          </div>
          <div className="contact-social-block">
            <span>AROUND THE WEB</span>
            <SocialLinks />
          </div>
          <p className="copy-feedback" aria-live="polite">{copyMessage}</p>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send a message</h3>
            <label>
              Name
              <input autoComplete="name" name="name" required />
            </label>
            <label>
              Email
              <input autoComplete="email" name="email" type="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" required />
            </label>
            <button className="button button-primary" type="submit">
              Email me <Send size={15} aria-hidden="true" />
            </button>
            <p>Your default email app will open with your message ready to send.</p>
          </form>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-inner">
        <a className="footer-brand" href="#top">Pranith<span>.</span></a>
        <p>Curious mind. Thoughtful interfaces. Always learning.</p>
        <div className="footer-right">
          <SocialLinks compact />
          <span>© {copyrightYear} Pranith Bitling</span>
          <a className="back-to-top" href="#top">Back to top <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}

function getInitialTheme() {
  try {
    const storedTheme = window.localStorage.getItem('portfolio-theme')
    if (storedTheme === 'light' || storedTheme === 'dark') return storedTheme
  } catch (error) {
    console.warn('Theme preference could not be loaded:', error)
  }
  return 'dark'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch (error) {
      console.warn('Theme preference could not be saved:', error)
    }
  }, [theme])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
    )

    revealElements.forEach((element) => {
      element.classList.add('reveal-ready')
      observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar theme={theme} onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <GitHubActivity />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App

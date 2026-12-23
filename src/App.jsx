import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUpRight, ArrowUp, BriefcaseBusiness, Check, Download, ExternalLink, FileText, GitBranch, GraduationCap, Mail, Menu, Moon, Sun, X } from 'lucide-react'
import { experience, navigation, profile, projectFilters, projects, skillGroups, training } from './data/portfolio'

function CvButton({ onUnavailable, className = '' }) {
  const content = <><Download size={16} aria-hidden="true" /><span>Download CV{!profile.cvUrl && <small className="availability">Not added yet</small>}</span></>
  return profile.cvUrl
    ? <a className={`button button-secondary ${className}`} href={profile.cvUrl} download>{content}</a>
    : <button className={`button button-secondary ${className}`} onClick={onUnavailable}>{content}</button>
}

function SocialLink({ type, compact = false }) {
  const isGithub = type === 'GitHub'
  const href = isGithub ? profile.githubUrl : profile.linkedinUrl
  const Icon = isGithub ? GitBranch : BriefcaseBusiness
  const content = <><Icon size={17} aria-hidden="true" /><span>{type}</span>{!href && <small>{compact ? '(not added)' : 'Link not added'}</small>}</>
  return href
    ? <a className="social-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={`${type} profile (opens in a new tab)`}>{content}</a>
    : <span className="social-link social-placeholder">{content}</span>
}

function Header({ onCv, theme, onTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const menuButton = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 })
    navigation.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const dismiss = (event) => {
      if (event.key === 'Escape' && !document.querySelector('dialog[open]')) {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    const outside = (event) => {
      if (!document.querySelector('dialog[open]') && !header.current?.contains(event.target)) setMenuOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 1100px)')
    const resize = () => { if (desktop.matches) setMenuOpen(false) }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', outside)
    desktop.addEventListener('change', resize)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', outside)
      desktop.removeEventListener('change', resize)
    }
  }, [menuOpen])

  return <header className="site-header" ref={header} onBlur={(event) => {
    if (event.relatedTarget && !event.relatedTarget.closest('dialog') && !event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false)
  }}>
    <div className="shell header-inner">
      <a href="#home" className="wordmark" onClick={() => setMenuOpen(false)} aria-label={`${profile.name}, home`}><span>Bintang Putra<span className="wordmark-dot" aria-hidden="true">.</span></span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button theme-toggle" onClick={onTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
          {theme === 'light' ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
        </button>
        <CvButton onUnavailable={onCv} className="header-cv" />
        <button ref={menuButton} className="menu-button" aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}<span>{menuOpen ? 'Close' : 'Menu'}</span>
        </button>
      </div>
    </div>
    <nav id="mobile-navigation" className="mobile-nav shell" aria-label="Mobile navigation" hidden={!menuOpen}>
      {navigation.map(({ id, label }) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{label}</a>)}
      <CvButton onUnavailable={onCv} />
    </nav>
  </header>
}

function SectionLabel({ number, children }) {
  return <p className="section-label"><span aria-hidden="true">{number}</span>{children}</p>
}

function Hero({ onCv }) {
  const nameWords = profile.name.split(' ')
  return <section id="home" className="hero shell" aria-labelledby="hero-title">
    <div className="hero-topline"><span>Personal portfolio</span><span>Backend development · Business applications</span></div>
    <div className="hero-grid">
      <div className="hero-copy">
        <h1 id="hero-title">{nameWords.slice(0, 2).join(' ')} <span>{nameWords.slice(2).join(' ')}.</span></h1>
        <p className="hero-role">Web Developer <span className="ampersand">/</span> Information Systems Graduate</p>
        <p className="hero-description">{profile.introduction}</p>
        <div className="flex flex-wrap items-center gap-3 hero-buttons">
          <a className="button button-primary" href="#projects">View Projects <ArrowDown size={17} aria-hidden="true" /></a>
          <CvButton onUnavailable={onCv} />
        </div>
        <div className="hero-socials"><SocialLink type="GitHub" /><SocialLink type="LinkedIn" /></div>
      </div>
      <aside className="hero-aside" aria-label="Current internship">
        <p className="aside-kicker"><BriefcaseBusiness size={17} aria-hidden="true" />Current role</p>
        <p className="hero-statement"><span>{experience[0].role.split(' ').slice(0, -1).join(' ')}</span><em>{experience[0].role.split(' ').at(-1)}.</em></p>
        <p className="aside-company">{experience[0].company}</p>
        <p className="aside-period">{experience[0].period}</p>
        <div className="profile-facts">
          <div><span className="fact-label">Working with</span><p>Laravel · PHP · JavaScript</p></div>
          <div><span className="fact-label">Building</span><p>Project dashboards & business applications</p></div>
        </div>
        <a href="#about" className="text-link">A little more about me <ArrowDown size={16} aria-hidden="true" /></a>
      </aside>
    </div>
    <div className="hero-bottomline"><span>PHP / Laravel / MySQL<span className="hero-stack-note">Backend development & practical problem solving</span></span><a href="#projects">Selected work <ArrowDown size={14} aria-hidden="true" /></a></div>
  </section>
}

function About() {
  return <section id="about" className="section shell about-grid" aria-labelledby="about-title">
    <div><SectionLabel number="01">About</SectionLabel><h2 id="about-title">A systems mindset.<br /><em>A developer’s curiosity.</em></h2></div>
    <div className="about-copy">
      <p>I’m {profile.fullName}, an Information Systems graduate from Universitas Pamulang. I build web applications with PHP, Laravel, and MySQL, focusing on backend development and business workflows. I hold a BNSP Programmer Certificate of Competence.</p>
      <p>Alongside web development, my IT support foundation includes PC and laptop troubleshooting, Windows and software installation, printers, and basic LAN/Wi-Fi networking. My operations experience has also taught me to keep accurate records, document problems, and coordinate with a team.</p>
      <div className="career-focus"><span className="fact-label">Roles I’m working toward</span><p>Web Developer · Frontend Developer<br />Junior Full Stack Developer · IT Support</p></div>
    </div>
    <div className="experience-block"><h3>Work experience</h3><div className="experience-list">{experience.map((item) => <article className="experience-record" key={item.company}><p className="fact-label">{item.period}</p><h4>{item.role}</h4><p className="experience-company">{item.company}</p><p className="experience-description">{item.description}</p></article>)}</div></div>
  </section>
}

function Skills() {
  return <section id="skills" className="skills-section" aria-labelledby="skills-title"><div className="shell section">
    <div className="section-heading"><div><SectionLabel number="02">Skills</SectionLabel><h2 id="skills-title">My working toolkit<span className="accent">.</span></h2></div><p>A foundation in web development,<br className="desktop-break" /> with room to keep learning.</p></div>
    <div className="skills-table">
      {skillGroups.map((group) => <div className="skill-row" key={group.name}>
        <div><h3>{group.name}</h3><p>{group.description}</p></div>
        <ul className="skill-list" aria-label={`${group.name} skills`}>{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </div>)}
    </div>
  </div></section>
}

function ProjectLinks({ project }) {
  return <div className="project-links">
    {project.githubUrl ? <a className="text-link" href={project.githubUrl} target="_blank" rel="noopener noreferrer"><GitBranch size={16} aria-hidden="true" />GitHub<span className="sr-only"> (opens in a new tab)</span></a> : <span><GitBranch size={15} aria-hidden="true" />Repository not added</span>}
    {project.liveDemoUrl ? <a className="text-link" href={project.liveDemoUrl} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" />Live Demo<span className="sr-only"> (opens in a new tab)</span></a> : <span><ExternalLink size={15} aria-hidden="true" />Demo not added</span>}
  </div>
}

function Projects({ onProject }) {
  const [filter, setFilter] = useState('All')
  const visibleProjects = projects.filter((project) => filter === 'All' || project.category === filter || project.categories?.includes(filter))
  return <section id="projects" className="section shell projects-section" aria-labelledby="projects-title">
    <div className="section-heading"><div><SectionLabel number="03">Projects</SectionLabel><h2 id="projects-title">Selected projects<span className="accent">.</span></h2></div><p>School systems, operational workflows,<br className="desktop-break" /> and decision support.</p></div>
    <div className="project-filters" role="group" aria-label="Filter projects by category">
      {projectFilters.map((category) => <button key={category} aria-pressed={filter === category} onClick={() => setFilter(category)}>{category}</button>)}
    </div>
    <p role="status" className="sr-only">{visibleProjects.length === 1 ? '1 project' : `${visibleProjects.length} projects`} shown for {filter}.</p>
    <div className="project-grid">
      {visibleProjects.map((project) => <article className={`project-card${project.featured ? ' project-card-featured' : ''}`} key={project.id}>
        <div className="project-content">
          <div className="project-heading">
            <span className="project-index" aria-hidden="true">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
            <div className="project-meta"><span>{project.details.type}</span><span>{project.category}</span></div>
            {project.isPlaceholder && <p className="placeholder-notice">Placeholder project. Replace with verified information.</p>}
            <h3>{project.name}</h3>
          </div>
          <div className="project-body">
            <p className="project-description">{project.description}</p>
            <div className="project-technologies">{project.technologies.length ? <ul className="skill-list">{project.technologies.map((tech) => <li key={tech}>{tech}</li>)}</ul> : <p>Technology stack <span>To be confirmed</span></p>}</div>
            <button className="button button-secondary project-details-button" onClick={() => onProject(project)}>View project details <ArrowUpRight size={17} aria-hidden="true" /></button>
            <ProjectLinks project={project} />
          </div>
        </div>
      </article>)}
    </div>
    {!visibleProjects.length && <div className="empty-projects"><FileText size={28} aria-hidden="true" /><h3>No {filter === 'All' ? '' : `${filter.toLowerCase()} `}projects added yet.</h3><p>Only confirmed work is included here. More projects can be added as they’re ready.</p>{filter !== 'All' && <button className="button button-secondary" onClick={() => setFilter('All')}>Show all projects</button>}</div>}
  </section>
}

function Education() {
  return <section id="education" className="education-section" aria-labelledby="education-title"><div className="shell section education-grid">
    <div><SectionLabel number="04">Education</SectionLabel><h2 id="education-title">Where it started<span className="accent">.</span></h2></div>
    <div className="education-records">
      <div className="education-record"><GraduationCap size={30} strokeWidth={1.5} aria-hidden="true" /><div><p className="fact-label">Bachelor’s degree · {profile.educationPeriod}</p><h3>{profile.university}</h3><p className="degree">{profile.degree}</p><p className="education-note">Graduated with a GPA of {profile.gpa}. Final project: a web-based academic information system for SMP Negeri 4 Kota Tangerang.</p></div><span className="graduate-label">Graduate</span></div>
      <div className="training-record"><p className="fact-label">Training · {training.period}</p><h3>{training.name}</h3><p className="degree">{training.provider}</p><p className="education-note">{training.description}</p></div>
    </div>
  </div></section>
}

function Contact() {
  const contacts = [
    { label: 'Email', value: profile.email, href: profile.email ? `mailto:${profile.email}` : null, Icon: Mail, placeholder: 'Email address not added' },
    { label: 'LinkedIn', value: 'View LinkedIn profile', href: profile.linkedinUrl, Icon: BriefcaseBusiness, placeholder: 'Profile link not added' },
    { label: 'GitHub', value: 'View GitHub profile', href: profile.githubUrl, Icon: GitBranch, placeholder: 'Profile link not added' },
  ]
  return <section id="contact" className="section shell contact-grid" aria-labelledby="contact-title">
    <div><SectionLabel number="05">Contact</SectionLabel><h2 id="contact-title">Let’s talk about<br /><em>what’s next.</em></h2><p className="contact-intro">Interested in my work or have an entry-level opportunity in web development or IT? I’d be glad to connect.</p></div>
    <div className="contact-list">
      {contacts.map(({ label, value, href, Icon, placeholder }) => {
        const content = <><Icon size={20} aria-hidden="true" /><div><span className="contact-label">{label}</span><span className="contact-value">{href ? value : placeholder}</span></div>{href && <ArrowUpRight size={19} aria-hidden="true" />}</>
        return href ? <a key={label} className="contact-row" href={href} {...(label !== 'Email' ? { target: '_blank', rel: 'noopener noreferrer', 'aria-label': `${label} profile (opens in a new tab)` } : {})}>{content}</a> : <div key={label} className="contact-row">{content}</div>
      })}
      {!profile.email && !profile.githubUrl && !profile.linkedinUrl && <p className="contact-placeholder-note">Contact details will appear here once added.</p>}
    </div>
  </section>
}

function Footer() {
  return <footer className="site-footer"><div className="shell">
    <div className="footer-top"><a className="wordmark" href="#home"><span>{profile.name}<span className="wordmark-dot" aria-hidden="true">.</span></span></a><nav aria-label="Footer navigation">{navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowUp size={18} aria-hidden="true" /></a></div>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} {profile.name}</p><div><SocialLink type="GitHub" compact /><SocialLink type="LinkedIn" compact /></div><span>Built with care. Always learning.</span></div>
  </div></footer>
}

function DetailsDialog({ content, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    if (!content) return
    const element = dialog.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (previousFocus?.isConnected) previousFocus.focus()
    }
  }, [content])

  return <dialog ref={dialog} className="details-dialog" aria-labelledby="dialog-title" onCancel={onClose} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose() }} onKeyDown={(event) => {
    if (event.key !== 'Tab') return
    const controls = [...event.currentTarget.querySelectorAll('a[href], button:not([disabled])')]
    const first = controls[0]
    const last = controls[controls.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }}>
    {content && <div className="dialog-body">
      <button className="icon-button dialog-close" onClick={onClose} aria-label="Close dialog" autoFocus><X size={21} aria-hidden="true" /></button>
      {content.type === 'cv' ? <>
        <FileText size={30} className="dialog-symbol" aria-hidden="true" /><p className="section-label">Curriculum vitae</p><h2 id="dialog-title">CV not added yet.</h2><p className="dialog-intro">{profile.name}’s CV hasn’t been provided for this portfolio. A download will be available here once the file is added.</p><button className="button button-primary" onClick={onClose}>Back to portfolio</button>
      </> : <>
        <p className="section-label">{content.project.details.type}</p><h2 id="dialog-title">{content.project.name}</h2><p className="dialog-intro">{content.project.details.overview}</p><h3 className="features-heading">Project features</h3><ul className="feature-list">{content.project.details.features.map((feature) => <li key={feature}><Check size={16} aria-hidden="true" />{feature}</li>)}</ul><div className="dialog-stack"><span>Technology stack</span><p>{content.project.technologies.length ? content.project.technologies.join(', ') : 'To be confirmed. No technologies have been attributed to this project yet.'}</p></div><ProjectLinks project={content.project} />
      </>}
    </div>}
  </dialog>
}

export default function App() {
  const [dialogContent, setDialogContent] = useState(null)
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch { /* Theme remains usable when storage is unavailable. */ }
    return 'dark'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#141715' : '#f5f4ec')
    try { localStorage.setItem('portfolio-theme', theme) } catch { /* A saved preference is optional. */ }
  }, [theme])

  const openCv = () => setDialogContent({ type: 'cv' })
  return <>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <Header onCv={openCv} theme={theme} onTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
    <main id="main-content">
      <Hero onCv={openCv} /><About /><Skills /><Projects onProject={(project) => setDialogContent({ type: 'project', project })} /><Education /><Contact />
    </main>
    <Footer /><DetailsDialog content={dialogContent} onClose={() => setDialogContent(null)} />
  </>
}

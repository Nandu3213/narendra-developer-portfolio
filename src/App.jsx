import { Activity, Braces, ChevronDown, Database, Github, Layers3, Mail, Terminal, Workflow } from 'lucide-react'
import { domAnimation, LazyMotion, m, MotionConfig } from 'framer-motion'
import { CertificationGrid, Education, ExperienceTimeline, ProblemSolving } from './components/Career'
import { Navigation } from './components/Navigation'
import { Projects } from './components/Projects'
import { Contact, Resume, ViewResume } from './components/ResumeContact'
import { SystemsVisual } from './components/Visuals'
import { engineeringLogs, profile, skillGroups } from './data/portfolio'

const skillIcons = { programming: Braces, ml: Layers3, backend: Database, deployment: Terminal, automation: Workflow }
const heroTechnologies = ['Python', 'Machine Learning', 'Generative AI', 'FastAPI']

function SectionHeading({ id, title, description }) {
  return (
    <div className="section-heading">
      <h2 className="section-title" id={id}>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Section({ id, className = '', children }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-heading`} className={`section-spacing ${className}`}>
      <m.div
        initial={{ y: 5 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.38, ease: 'easeOut' }}
      >
        {children}
      </m.div>
    </section>
  )
}

function Hero() {
  return (
    <section id="top" className="hero grid items-center" aria-labelledby="hero-heading" tabIndex={-1}>
      <div className="hero-copy">
        <p className="hero-availability">
          <span aria-hidden="true" />
          Open to Software Development &amp; AI/ML Opportunities
        </p>
        <h1 id="hero-heading">{profile.name}</h1>
        <p className="hero-headline">Building Intelligent Systems.<br />Solving Real Problems.</p>
        <p className="hero-intro">I’m a final-year Computer Science and Engineering student. I’ve built a FastAPI service that estimates equipment failure risk and a study assistant that links its answers to course material.</p>
        <ul className="tags hero-technologies" aria-label="Technologies I work with">
          {heroTechnologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="hero-actions flex flex-wrap">
          <a className="button button-primary" href="#work">Explore My Work</a>
          <ViewResume className="button button-outline" />
          <a className="button button-quiet" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Github size={17} aria-hidden="true" /> GitHub</a>
          <a className="button button-quiet" href="#contact"><Mail size={17} aria-hidden="true" /> Contact Me</a>
        </div>
      </div>
      <SystemsVisual />
    </section>
  )
}

function About() {
  return (
    <Section id="about" className="about-section">
      <div className="about-layout">
        <div>
          <SectionHeading id="about-heading" title="About me" />
          <p>I’m a final-year B.Tech CSE student who likes building the whole workflow, from preparing data and testing a model to designing an API and making the result usable.</p>
          <p>Predictive Maintenance taught me to look beyond accuracy and ask how often the model catches failures. With CampusMind AI, I worked on a different question: how can students trace an answer back to their course material? Those projects have shaped the kind of software and AI/ML engineering work I want to do.</p>
        </div>
        <div className="focus-panel">
          <div className="tile-icon"><Activity size={21} aria-hidden="true" /></div>
          <h3>Engineering focus</h3>
          <ul><li>Python and API development</li><li>Applied machine learning</li><li>Generative AI and retrieval</li></ul>
        </div>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills-heading" title="Technical skills" />
      <div className="skills-grid">
        {skillGroups.map(group => {
          const Icon = skillIcons[group.id]
          return (
            <article key={group.id} className={`skill-card skill-card--${group.id}`}>
              <div className="tile-icon"><Icon size={21} aria-hidden="true" /></div>
              <h3>{group.title}</h3>
              <ul className="tags">{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </article>
          )
        })}
        <ProblemSolving />
      </div>
    </Section>
  )
}

function EngineeringLogs() {
  return (
    <Section id="logs">
      <SectionHeading id="logs-heading" title="Engineering Logs" description="A technical journal about what I built, what broke, and how I fixed it." />
      <div className="logs-list">
        {engineeringLogs.map(log => (
          <article key={log.id} aria-labelledby={`${log.id}-heading`} className="log-card">
            <div className="log-intro">
              <div className="tile-icon"><Terminal size={21} aria-hidden="true" /></div>
              <div>
                <p className="eyebrow">Engineering Log #{log.number}</p>
                <h3 id={`${log.id}-heading`}>{log.title}</h3>
                <p>{log.summary}</p>
                <ul className="tags">{log.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
              </div>
            </div>
            <details className="log-details">
              <summary><span>Read entry</span><ChevronDown size={18} aria-hidden="true" /></summary>
              <div className="detail-body">
                {log.sections.map(section => (
                  <div className="log-part" key={section.title}>
                    <h4>{section.title}</h4>
                    <p>{section.text}</p>
                    {section.code && <pre tabIndex={0} aria-label="Python example"><code>{section.code}</code></pre>}
                  </div>
                ))}
              </div>
            </details>
          </article>
        ))}
      </div>
    </Section>
  )
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navigation />
        <main className="page-shell" id="main-content" tabIndex={-1}>
          <Hero />
          <Section id="work" className="work-section">
            <SectionHeading id="work-heading" title="Featured projects" description="Two systems built around real problems in maintenance and learning." />
            <Projects />
          </Section>
          <About />
          <Section id="experience">
            <SectionHeading id="experience-heading" title="Experience" />
            <ExperienceTimeline />
          </Section>
          <Skills />
          <Section id="certifications">
            <SectionHeading id="certifications-heading" title="Certifications" />
            <CertificationGrid />
          </Section>
          <EngineeringLogs />
          <div className="credentials-grid section-spacing">
            <Education />
            <Resume />
          </div>
          <Contact />
        </main>
        <footer className="site-footer">
          <div className="page-shell footer-row"><span>© Narendra Medarametla</span><a href="#top">Back to top</a></div>
        </footer>
      </LazyMotion>
    </MotionConfig>
  )
}

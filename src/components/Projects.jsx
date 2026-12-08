import { ChevronDown, CirclePlay, Github } from 'lucide-react'
import { Architecture, ProjectArtwork } from './Visuals'
import { ProjectScreenshots } from './ProjectScreenshots'
import { projects } from '../data/portfolio'

function Benchmark({ highlights }) {
  return (
    <div className="benchmark">
      <p className="benchmark-title">Random Forest · Held-out AI4I 2020 benchmark</p>
      <dl className="benchmark-grid">
        {highlights.map(metric => <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>)}
      </dl>
      <p className="benchmark-caption">Measured on synthetic benchmark data. Performance in a factory has yet to be evaluated.</p>
    </div>
  )
}

function ProjectCard({ project }) {
  const { id, title, kind, category, description, stack, highlights, challenge, approach, features, architecture, demo, github, screenshots } = project
  return (
    <article className="project-card" aria-labelledby={`${id}-title`}>
      <ProjectArtwork kind={kind} />
      <div className="project-content">
        <div className="project-summary">
          <p className="eyebrow">{category}</p>
          <h3 id={`${id}-title`}>{title}</h3>
          <p className="project-description">{description}</p>
          <ul className="tags" aria-label={`${title} technologies`}>{stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
        </div>
        <div className="project-actions">
          <a className="button button-small button-tinted" href={demo} target="_blank" rel="noopener noreferrer" aria-label={`${title} live demo (opens in a new tab)`}><CirclePlay size={16} aria-hidden="true" /> Live demo</a>
          <a className="button button-small button-outline" href={github} target="_blank" rel="noopener noreferrer" aria-label={`${title} on GitHub (opens in a new tab)`}><Github size={16} aria-hidden="true" /> GitHub</a>
          <ProjectScreenshots id={id} title={title} screenshots={screenshots} demo={demo} />
        </div>
        <div className="project-details">
          <details className="case-study">
            <summary aria-label={`Case study: ${title}`}><span>Case study</span><ChevronDown size={18} aria-hidden="true" /></summary>
            <div className="detail-body">
              <h4>The problem</h4>
              <p>{challenge}</p>
              <h4>Implementation</h4>
              <p>{approach}</p>
              <h4>What the app does</h4>
              <ul className="feature-list">{features.map(feature => <li key={feature}>{feature}</li>)}</ul>
            </div>
          </details>
          <Architecture id={id} steps={architecture} title={kind === 'rag' ? 'RAG architecture' : 'Prediction architecture'} />
          {highlights && <Benchmark highlights={highlights} />}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  return <div className="projects-grid">{projects.map(project => <ProjectCard key={project.id} project={project} />)}</div>
}

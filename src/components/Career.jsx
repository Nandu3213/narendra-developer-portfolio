import { Code2, GraduationCap } from 'lucide-react'
import { certifications, experience, profile } from '../data/portfolio'

export function ExperienceTimeline() {
  return (
    <ol className="experience-timeline">
      {experience.map(({ role, organization, period, location, contributions }) => (
        <li className="experience-entry" key={role}>
          <div className="experience-when">
            <p className="experience-period">{period}</p>
            <p className="experience-location">{location}</p>
          </div>
          <div className="experience-body">
            <h3>{role}</h3>
            <p className="experience-organization">{organization}</p>
            <ul className="feature-list">
              {contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function CertificationGrid() {
  return (
    <ul className="certification-grid" role="list">
      {certifications.map(({ title, detail }) => (
        <li className="certification-card" key={title}>
          <h3>{title}</h3>
          {detail && <p>{detail}</p>}
        </li>
      ))}
    </ul>
  )
}

export function Education() {
  return (
    <section id="education" className="availability-panel" tabIndex={-1} aria-labelledby="education-heading">
      <div className="tile-icon"><GraduationCap size={22} aria-hidden="true" /></div>
      <h2 id="education-heading">Education</h2>
      <ul className="education-list" role="list">
        {profile.education.map(({ degree, institution, period, score }) => (
          <li key={degree}>
            <h3>{degree}</h3>
            <p>{institution}</p>
            <div className="education-facts"><span>{period}</span><strong>{score}</strong></div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ProblemSolving() {
  return (
    <section className="skill-card" id="problem-solving" tabIndex={-1} aria-labelledby="problem-solving-heading">
      <div className="tile-icon"><Code2 size={21} aria-hidden="true" /></div>
      <h3 id="problem-solving-heading">Problem Solving</h3>
      <p className="problem-solving-stat"><strong>20+</strong> LeetCode problems solved</p>
    </section>
  )
}

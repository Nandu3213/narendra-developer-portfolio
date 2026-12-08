import { useState } from 'react'
import { Copy, Download, FileText, Github, Linkedin, Mail, X } from 'lucide-react'
import { bundledResumePath, profile } from '../data/portfolio'
import resumeText from '../data/resume-text.txt?raw'

const previewId = 'resume-preview'
const resumeFileName = 'Narendra-Medarametla-Resume.pdf'

export function ViewResume({ className }) {
  function openPreview(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const dialog = document.getElementById(previewId)
    if (!dialog?.showModal) return
    event.preventDefault()
    dialog.showModal()
  }

  return (
    <a className={className} href={profile.resumePath} aria-haspopup="dialog" aria-controls={previewId} onClick={openPreview}>
      <FileText size={17} aria-hidden="true" /> View Resume
    </a>
  )
}

function DownloadResume({ className }) {
  return (
    <a className={className} href={profile.resumePath} download={resumeFileName}>
      <Download size={17} aria-hidden="true" /> Download Resume
    </a>
  )
}

export function Resume() {
  const [open, setOpen] = useState(false)

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  const usingBundledResume = profile.resumePath === bundledResumePath

  return (
    <section className="availability-panel resume-panel" id="resume" tabIndex={-1} aria-labelledby="resume-heading">
      <div className="tile-icon"><FileText size={21} aria-hidden="true" /></div>
      <h2 id="resume-heading">Resume</h2>
      <p>Preview or download the PDF.</p>
      <div className="section-actions">
        <ViewResume className="button button-tinted" />
        <DownloadResume className="button button-outline" />
      </div>
      <dialog
        className="project-screenshot-dialog resume-preview-dialog"
        id={previewId}
        aria-labelledby="resume-preview-heading"
        onClick={closeOnBackdrop}
        onToggle={event => setOpen(event.currentTarget.open)}
      >
        <div className="screenshot-dialog-content">
          <header className="screenshot-dialog-header">
            <h3 id="resume-preview-heading">Narendra Medarametla’s resume</h3>
            <button type="button" className="screenshot-dialog-close" aria-label="Close resume preview" onClick={event => event.currentTarget.closest('dialog').close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          <div className="resume-preview-actions">
            <a className="button button-small button-tinted" href={profile.resumePath} target="_blank" rel="noopener noreferrer">Open PDF in new tab</a>
            <DownloadResume className="button button-small button-outline" />
          </div>
          {usingBundledResume ? (
            <>
              <details className="resume-disclosure">
                <summary>Read the resume as text</summary>
                <div className="resume-transcript">{resumeText}</div>
              </details>
              <img className="resume-preview-page" src="/assets/resume-preview.webp" alt="Visual preview of the one-page resume. A text version is available above." width="1167" height="1650" loading="lazy" decoding="async" />
            </>
          ) : (
            open && <iframe className="resume-frame" src={profile.resumePath} title="Narendra Medarametla resume PDF" />
          )}
        </div>
      </dialog>
    </section>
  )
}

export function Contact() {
  const [status, setStatus] = useState('')
  const [fallback, setFallback] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setFallback(false)
      setStatus('Email copied to clipboard.')
    } catch {
      setFallback(true)
      setStatus('Email selected. Press Ctrl+C or Command+C to copy.')
    }
  }

  function selectFallback(field) {
    if (!field) return
    field.focus()
    field.select()
  }

  return (
    <section className="section-spacing contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-heading">
      <div className="contact-layout">
        <div>
          <h2 className="section-title" id="contact-heading">Let’s connect.</h2>
          <p>I’m looking for opportunities in software development and AI/ML engineering.</p>
        </div>
        <div className="contact-methods">
          <div className="contact-row">
            <Github size={19} aria-hidden="true" /><span>GitHub</span>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile @Nandu3213 (opens in a new tab)">@Nandu3213</a>
          </div>
          <div className="contact-row">
            <Linkedin size={19} aria-hidden="true" /><span>LinkedIn</span>
            {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)">View profile</a> : <span className="pending">Profile pending</span>}
          </div>
          <div className="contact-row">
            <Mail size={19} aria-hidden="true" /><span>Email</span>
            {profile.email ? (
              <div className="email-actions">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <button className="copy-email" type="button" aria-label="Copy email address" onClick={copyEmail}><Copy size={17} aria-hidden="true" /></button>
              </div>
            ) : <span className="pending">Address pending</span>}
          </div>
          {fallback && <input className="copy-fallback" ref={selectFallback} aria-label="Email address to copy" readOnly value={profile.email} />}
          <p className="clipboard-status" role="status">{status}</p>
        </div>
      </div>
    </section>
  )
}

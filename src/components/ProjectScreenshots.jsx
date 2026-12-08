import { useRef } from 'react'
import { Images, X } from 'lucide-react'

export function ProjectScreenshots({ id, title, screenshots = [], demo }) {
  const dialogRef = useRef(null)
  const dialogId = `${id}-screenshots`
  const hasScreenshots = screenshots.length > 0

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) event.currentTarget.close()
  }

  return (
    <>
      <button
        type="button"
        className="button button-small button-outline project-screenshots-trigger"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-label={`View Screenshots: ${title}`}
        onClick={() => dialogRef.current.showModal()}
      >
        <Images size={16} aria-hidden="true" /> View Screenshots
      </button>
      <dialog
        className={`project-screenshot-dialog ${hasScreenshots ? '' : 'project-screenshot-dialog--empty'}`}
        id={dialogId}
        ref={dialogRef}
        aria-labelledby={`${dialogId}-heading`}
        onClick={closeOnBackdrop}
      >
        <div className="screenshot-dialog-content">
          <header className="screenshot-dialog-header">
            <h4 id={`${dialogId}-heading`}>{title} screenshots</h4>
            <button type="button" className="screenshot-dialog-close" aria-label="Close screenshots" onClick={() => dialogRef.current.close()}>
              <X size={20} aria-hidden="true" />
            </button>
          </header>
          {hasScreenshots ? (
            <div className="screenshot-gallery">
              {screenshots.map(({ src, alt, caption, width, height }) => (
                <figure key={src}>
                  <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
                  <figcaption>
                    <span>{caption}</span>
                    <a href={src} target="_blank" rel="noopener noreferrer">Open full-size image</a>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="screenshot-empty">
              <p>A screenshot of this app hasn’t been added yet.</p>
              <a className="button button-small button-tinted" href={demo} target="_blank" rel="noopener noreferrer">Open live demo</a>
            </div>
          )}
        </div>
      </dialog>
    </>
  )
}

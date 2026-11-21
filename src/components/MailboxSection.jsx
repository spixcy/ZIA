import React from 'react'

export function MailboxSection({ onBack }) {
  return (
    <div className="section-overlay-backdrop" role="dialog" aria-modal="true" aria-label="Mailbox Section">
      <div className="section-modal-container mailbox-modal-container">
        <div className="section-modal-header">
          <button
            type="button"
            className="back-to-meadow-btn"
            onClick={onBack}
            aria-label="Back to Meadow"
          >
            <span className="back-arrow">←</span>
            <span>Back to Meadow 🌿</span>
          </button>
          <div className="section-title-wrap">
            <h1 className="section-script-title">mailbox</h1>
            <p className="section-subtitle">A little space for something special ♡</p>
          </div>
        </div>

        <main className="mailbox-empty-space" aria-label="Empty mailbox content area">
          <span className="mailbox-empty-heart" aria-hidden="true">♡</span>
        </main>
      </div>
    </div>
  )
}

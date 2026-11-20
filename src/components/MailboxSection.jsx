import React, { useState } from 'react'

export function MailboxSection({ onBack }) {
  const [isOpen, setIsOpen] = useState(true)

  return (
    <div className="section-overlay-backdrop" role="dialog" aria-modal="true" aria-label="Mailbox Letters Section">
      <div className="section-modal-container mailbox-modal-container">
        {/* Header navigation */}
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
            <p className="section-subtitle">A letter written from the heart, only for your birthday ♡</p>
          </div>
        </div>

        {/* Vintage letter stationary card */}
        <div className="letter-envelope-wrap">
          <div className="vintage-stationery-sheet">
            <div className="stamp-and-postmark">
              <span className="stationery-stamp">💌 13 Dec</span>
              <span className="postmark-circle">MEADOW • 2024</span>
            </div>

            <div className="letter-body-content">
              <h2 className="letter-salutation">Dear Zia, ♡</h2>
              <p className="letter-paragraph">
                Happy Birthday to the most wonderful person in my world! ✨
              </p>
              <p className="letter-paragraph">
                Every single day with you feels like a warm, sunny afternoon in the meadow.
                Your laughter brings so much happiness, your kindness lights up everything around you,
                and I am endlessly grateful for every moment we share together.
              </p>
              <p className="letter-paragraph">
                I hope this upcoming year brings you all the dreams you have been wishing for,
                delicious sweet treats, cozy songs, and a hundred more beautiful memories with me.
              </p>
              <p className="letter-closing">
                Always yours, with all my love,<br />
                <span className="letter-signature">Forever & Always ♡</span>
              </p>
            </div>

            <div className="stationery-bottom-doodle">
              <span>🌸</span>
              <span className="doodle-dots">• • •</span>
              <span>🐾</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

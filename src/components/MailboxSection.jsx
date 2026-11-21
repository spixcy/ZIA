import React, { useState } from 'react'

const MAILBOX_PASSWORD = '10112024'

export function MailboxSection({ onBack }) {
  const [password, setPassword] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    if (password.trim() === MAILBOX_PASSWORD) {
      setError('')
      setIsUnlocked(true)
      return
    }

    setPassword('')
    setError("Oops! That's not quite the secret ♡ Try again!")
  }

  return (
    <div className="mailbox-experience" role="dialog" aria-modal="true" aria-label="Mailbox">
      <div className="mailbox-experience-bg" aria-hidden="true" />
      <button type="button" className="mailbox-home-btn" onClick={onBack}>
        ← Back to Meadow 🌿
      </button>

      {!isUnlocked ? (
        <section className="mailbox-gate-panel">
          <span className="mailbox-gate-envelope" aria-hidden="true">💌</span>
          <h1>Someone left you a little surprise ♡</h1>
          <p>Only someone special knows the secret...</p>
          <form className="mailbox-gate-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="mailbox-password">Secret password</label>
            <sakuga-input
              id="mailbox-password"
              type="text"
              value={password}
              onInput={(event) => {
                setPassword(event.currentTarget.value)
                if (error) setError('')
              }}
              placeholder="Enter the secret password..."
              label="Secret password"
              class="sakuga-password-field mailbox-sakuga-field"
              autocomplete="off"
            />
            <button type="submit">Unlock my letter ♡</button>
          </form>
          {error && <p className="mailbox-gate-error" role="alert">{error}</p>}
        </section>
      ) : (
        <section className="mailbox-gate-panel mailbox-empty-panel" aria-label="Mailbox content area">
          <span className="mailbox-empty-heart" aria-hidden="true">♡</span>
        </section>
      )}
    </div>
  )
}

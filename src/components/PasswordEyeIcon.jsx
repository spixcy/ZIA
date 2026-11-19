import React from 'react'

export function PasswordEyeIcon({ isOpen, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`eye-toggle-btn ${className}`}
      title={isOpen ? "Hide password" : "Show password"}
      aria-label={isOpen ? "Hide password" : "Show password"}
    >
      {!isOpen ? (
        // Closed/hidden state: Exactly matches the reference image (almond with pupil ring)
        <svg
          viewBox="0 0 75 48"
          className="eye-svg"
          fill="none"
          stroke="#5c3d2e"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Almond outer contour */}
          <path d="M 6 24 C 20 9, 55 9, 69 24 C 55 39, 20 39, 6 24 Z" />
          {/* Pupil ring with reference proportions */}
          <circle cx="37.5" cy="24" r="10.5" stroke="#5c3d2e" strokeWidth="4.5" />
        </svg>
      ) : (
        // Open/revealed state: almond with soft coral diagonal slash
        <svg
          viewBox="0 0 75 48"
          className="eye-svg"
          fill="none"
          stroke="#5c3d2e"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Almond outer contour */}
          <path d="M 6 24 C 20 9, 55 9, 69 24 C 55 39, 20 39, 6 24 Z" />
          {/* Pupil ring */}
          <circle cx="37.5" cy="24" r="10.5" stroke="#5c3d2e" strokeWidth="4.5" />
          {/* Soft coral pink slash */}
          <line x1="12" y1="40" x2="63" y2="8" stroke="#ff859d" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      )}
    </button>
  )
}

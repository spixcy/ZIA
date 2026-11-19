import React, { useState, useRef, useEffect } from 'react'
import confetti from 'canvas-confetti'
import { SITE_CONFIG } from '../config'
import { PasswordEyeIcon } from './PasswordEyeIcon'
import { FloatingIcons } from './FloatingIcons'
import { BottomClouds } from './BottomClouds'
import { playTypePop, playCatMew, playSuccessChime, playErrorBoop } from '../utils/sound'

export function PasswordScreen({
  initialValue = '',
  initialShowPassword = false,
  initialIsUnlocked = false,
  onUnlockSuccess
}) {
  const [password, setPassword] = useState(initialValue)
  const [showPassword, setShowPassword] = useState(initialShowPassword)
  const [isFocused, setIsFocused] = useState(false)
  const [shake, setShake] = useState(false)
  const [errorText, setErrorText] = useState('')
  const [isUnlocked, setIsUnlocked] = useState(initialIsUnlocked)
  const [catBubble, setCatBubble] = useState(null)
  const [catBounce, setCatBounce] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [soundEnabled, setSoundEnabled] = useState(true)

  const inputRef = useRef(null)
  const bubbleTimeoutRef = useRef(null)

  // Sync props when query params change
  useEffect(() => {
    if (initialValue) setPassword(initialValue)
    if (initialShowPassword !== undefined) setShowPassword(initialShowPassword)
    if (initialIsUnlocked !== undefined) setIsUnlocked(initialIsUnlocked)
  }, [initialValue, initialShowPassword, initialIsUnlocked])

  // Focus input automatically on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Handle password submission
  const handleSubmit = (e) => {
    if (e) e.preventDefault()

    const cleanedInput = password.trim().toLowerCase().replace(/[\s-]/g, '')
    const isCorrect = SITE_CONFIG.passwords.some(
      (p) => p.toLowerCase().replace(/[\s-]/g, '') === cleanedInput
    )

    if (isCorrect) {
      if (soundEnabled) playSuccessChime()
      triggerSuccess()
    } else {
      if (soundEnabled) playErrorBoop()
      triggerError()
    }
  }

  // Trigger unlock celebration
  const triggerSuccess = () => {
    setIsUnlocked(true)
    setErrorText('')

    // Pastel confetti explosion
    const count = 220
    const defaults = {
      origin: { y: 0.6 },
      colors: ['#ff85a1', '#fbb1bd', '#ffcad4', '#b5e2fa', '#edafb8', '#ffd166', '#fff1e6'],
    }

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      })
    }

    fire(0.25, {
      spread: 30,
      startVelocity: 55,
      shapes: ['circle', 'square'],
    })
    fire(0.2, {
      spread: 60,
      shapes: ['circle'],
    })
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 1.15,
    })
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.3,
    })
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    })

    if (onUnlockSuccess) {
      setTimeout(() => {
        onUnlockSuccess()
      }, 2000)
    }
  }

  // Trigger error feedback
  const triggerError = () => {
    setShake(true)
    const randomMsg =
      SITE_CONFIG.errorMessages[
        Math.floor(Math.random() * SITE_CONFIG.errorMessages.length)
      ]
    setErrorText(randomMsg)

    setTimeout(() => {
      setShake(false)
    }, 650)

    inputRef.current?.focus()
  }

  // Cute interactive cat mascot clicks
  const handleCatClick = () => {
    if (soundEnabled) playCatMew()
    setCatBounce(true)
    setTimeout(() => setCatBounce(false), 500)

    const catQuotes = [
      `Meow! Zia's special birthday place ♡`,
      `Psst... Her birthday is 13122006! 🎂`,
      `*purrrr* You're the cutest! 🐾`,
      `Only Zia can unlock this secret ♡`,
    ]
    const chosen = catQuotes[Math.floor(Math.random() * catQuotes.length)]
    setCatBubble(chosen)

    if (bubbleTimeoutRef.current) clearTimeout(bubbleTimeoutRef.current)
    bubbleTimeoutRef.current = setTimeout(() => {
      setCatBubble(null)
    }, 3200)
  }

  // Quick fill helper for testing
  const handleUseDefaultPassword = () => {
    if (soundEnabled) playTypePop()
    setPassword(SITE_CONFIG.defaultDisplayPassword)
    inputRef.current?.focus()
  }

  // Handle typing change
  const handleInputChange = (e) => {
    if (soundEnabled && e.target.value.length > password.length) {
      playTypePop()
    }
    setPassword(e.target.value)
    if (errorText) setErrorText('')
  }

  return (
    <div className="page-wrapper">
      {/* Continuously looping floating icons — hearts, sparkles, notes, flowers */}
      <FloatingIcons />

      {/* Main Responsive Canvas Stage */}
      <div className={`screen-canvas ${shake ? 'canvas-shake' : ''}`}>
        <div className="artwork-stage">
          {/* Complete, pristine, uncropped visual asset with seamless extended clouds */}
          <img
            src="/assets/password-bg-extended.png"
            alt="Kawaii Password Screen"
            className="artwork-image"
            draggable="false"
          />

          {/* Interactive Clickable Cat Mascot Area */}
          <div
            className={`cat-interactive-overlay ${catBounce ? 'cat-bounce-anim' : ''}`}
            onClick={handleCatClick}
            title="Click the cat for a meow! 🐾"
          >
            {catBubble && (
              <div className="cat-speech-bubble" role="status">
                <span>{catBubble}</span>
                <div className="speech-arrow" />
              </div>
            )}
          </div>

          {/* Functional HTML Input Slot */}
          <form
            onSubmit={handleSubmit}
            className={`input-slot-container ${isFocused ? 'slot-focused' : ''}`}
            onClick={() => inputRef.current?.focus()}
          >
            {/* Visual Dot/Text Display Layer */}
            <div className="dots-display-layer">
              {password.length === 0 ? (
                // 8 soft placeholder dots matching the reference layout
                <div className="placeholder-dots-row">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span key={idx} className="kawaii-dot-placeholder" />
                  ))}
                  {isFocused && <span className="kawaii-blinking-cursor" />}
                </div>
              ) : showPassword ? (
                // Revealed plain-text mode
                <div className="revealed-text-row">
                  <span className="revealed-password-text">{password}</span>
                  {isFocused && <span className="kawaii-blinking-cursor" />}
                </div>
              ) : (
                // Dark brown kawaii dots matching the reference
                <div className="password-dots-row">
                  {Array.from(password).map((_, idx) => (
                    <span key={idx} className="kawaii-dot" />
                  ))}
                  {isFocused && <span className="kawaii-blinking-cursor" />}
                </div>
              )}
            </div>

            {/* Hidden native HTML input for full typing/accessibility */}
            <input
              ref={inputRef}
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={handleInputChange}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              className="native-html-input"
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck="false"
              maxLength={12}
              aria-label="Enter Birthday Password"
            />

            {/* Functional Kawaii Eye Icon Toggle Button */}
            <PasswordEyeIcon
              isOpen={showPassword}
              onClick={(e) => {
                e.stopPropagation()
                setShowPassword(!showPassword)
              }}
            />
          </form>

          {/* Controls & Action Buttons Positioned Directly Below Card & Above Clouds */}
          <div className="controls-footer-embedded">
            {errorText && (
              <div className="kawaii-alert-banner" role="alert">
                <span className="alert-heart">♡</span>
                <span>{errorText}</span>
                <span className="alert-heart">♡</span>
              </div>
            )}

            <div className="action-buttons-row">
              <button
                type="button"
                onClick={handleSubmit}
                className="kawaii-btn unlock-btn"
              >
                <span>Unlock Secret ♡</span>
              </button>

              <button
                type="button"
                onClick={() => setShowHint(!showHint)}
                className="kawaii-btn hint-btn"
                title="Show password hint"
              >
                <span>Need Hint? 💡</span>
              </button>

              <button
                type="button"
                onClick={handleUseDefaultPassword}
                className="kawaii-btn test-btn"
                title="Fill in the password"
              >
                <span>Quick Test ({SITE_CONFIG.defaultDisplayPassword}) 👆</span>
              </button>

              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="kawaii-btn sound-btn"
                title={soundEnabled ? "Mute cute sounds" : "Unmute cute sounds"}
              >
                <span>{soundEnabled ? 'Sound: On 🔔' : 'Sound: Off 🔇'}</span>
              </button>
            </div>

            {showHint && (
              <div className="hint-card" role="status">
                <p>🎂 Think about a special date...</p>
                <p className="hint-sub">Format: <code>DDMMYYYY</code></p>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Fluffy Bottom Clouds Framing */}
      <BottomClouds />

      {/* Celebration Unlock Modal */}
      {isUnlocked && (
        <div className="unlock-celebration-overlay">
          <div className="celebration-card">
            <div className="celebration-badge">🎂 ✨ 💖</div>
            <h2 className="celebration-title">Password Accepted! ♡</h2>
            <p className="celebration-message">
              {SITE_CONFIG.successMessage}
            </p>
            <p className="celebration-note">
              Password screen is ready and working smoothly! Next up: we can build the Birthday Wishes, Memories Timeline, and Photo Gallery pages whenever you're ready.
            </p>
            <div className="celebration-actions">
              <button
                type="button"
                onClick={() => {
                  setIsUnlocked(false)
                  setPassword('')
                }}
                className="kawaii-btn reset-btn"
              >
                <span>Lock Again / Test Again ♡</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

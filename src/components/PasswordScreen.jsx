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

  const sakugaInputRef = useRef(null)
  const bubbleTimeoutRef = useRef(null)
  const unlockVideoRef = useRef(null)

  // Sync props when query params change
  useEffect(() => {
    if (initialValue) setPassword(initialValue)
    if (initialShowPassword !== undefined) setShowPassword(initialShowPassword)
    if (initialIsUnlocked !== undefined) setIsUnlocked(initialIsUnlocked)
  }, [initialValue, initialShowPassword, initialIsUnlocked])

  // Sync state to sakuga input element
  useEffect(() => {
    if (sakugaInputRef.current && sakugaInputRef.current.value !== password) {
      sakugaInputRef.current.value = password
    }
  }, [password])

  // Focus input automatically on mount and attach events
  useEffect(() => {
    const el = sakugaInputRef.current
    if (!el) return

    // Auto-focus on mount
    setTimeout(() => {
      el.focus?.()
    }, 150)

    const onInput = (e) => {
      const val = el.value ?? e.target?.value ?? ''
      setPassword(val)
      if (soundEnabled) playTypePop()
      if (errorText) setErrorText('')
    }

    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault()
        handleSubmit()
      }
    }

    const onFocusIn = () => setIsFocused(true)
    const onFocusOut = () => setIsFocused(false)

    el.addEventListener('input', onInput)
    el.addEventListener('keydown', onKeyDown)
    el.addEventListener('focusin', onFocusIn)
    el.addEventListener('focusout', onFocusOut)

    return () => {
      el.removeEventListener('input', onInput)
      el.removeEventListener('keydown', onKeyDown)
      el.removeEventListener('focusin', onFocusIn)
      el.removeEventListener('focusout', onFocusOut)
    }
  }, [soundEnabled, errorText, password])

  useEffect(() => {
    if (!isUnlocked || !unlockVideoRef.current) return
    unlockVideoRef.current.play().catch((error) => {
      console.warn('Unlock video playback was blocked:', error)
    })
  }, [isUnlocked])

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

    sakugaInputRef.current?.focus()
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
    if (sakugaInputRef.current) {
      sakugaInputRef.current.value = SITE_CONFIG.defaultDisplayPassword
    }
    sakugaInputRef.current?.focus()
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

          {/* Sakuga Anime VFX Input Field */}
          <div
            className={`sakuga-input-container ${isFocused ? 'slot-focused' : ''}`}
            onClick={() => sakugaInputRef.current?.focus?.()}
          >
            <sakuga-input
              ref={sakugaInputRef}
              type={showPassword ? 'text' : 'password'}
              placeholder="Type something"
              label="Enter Birthday Password"
              class="sakuga-password-field"
              value={password}
            ></sakuga-input>

            {/* Functional Kawaii Eye Icon Toggle Button */}
            <PasswordEyeIcon
              isOpen={showPassword}
              onClick={(e) => {
                e.stopPropagation()
                const nextState = !showPassword
                setShowPassword(nextState)
                if (sakugaInputRef.current) {
                  sakugaInputRef.current.setAttribute('type', nextState ? 'text' : 'password')
                  if (sakugaInputRef.current.inp) {
                    sakugaInputRef.current.inp.type = nextState ? 'text' : 'password'
                  }
                  sakugaInputRef.current.focus?.()
                }
              }}
              className="sakuga-eye-toggle"
            />
          </div>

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
                <p className="hint-sub">Format: <code>DDMMYYYY</code> (Her birthday: {SITE_CONFIG.defaultDisplayPassword})</p>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Fluffy Bottom Clouds Framing */}
      <BottomClouds />

      {/* Full-screen celebration video after a correct password */}
      {isUnlocked && (
        <div className="unlock-celebration-overlay">
          <video
            ref={unlockVideoRef}
            className="unlock-celebration-video"
            src="/videos/unlock-celebration.mp4"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Birthday celebration video"
          />
        </div>
      )}
    </div>
  )
}

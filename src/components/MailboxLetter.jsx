import React, { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  LETTER_HEADING,
  LETTER_BODY,
  LETTER_SIGN_OFF,
  PHOTO_SECTION_TITLE,
  PHOTO_CAPTION,
  PHOTO_DATE,
  BANNER_TEXT
} from '../data/letterContent'
import { playSuccessChime, playCatMew, playStickerClick } from '../utils/sound'

/**
 * MailboxLetter
 * =============
 * Interactive Birthday Celebration Page — Vintage Blue Scrapbook Theme
 *
 * Features:
 *  1. One-shot confetti celebration burst on page load.
 *  2. Continuous floating blue balloons drifting upward with gentle sway.
 *  3. Continuous flying blue butterflies with flapping wings and curved paths.
 *  4. Hanging HAPPY BIRTHDAY bunting banner with scrapbook fabric pennants.
 *  5. Central tilted cream stationery letter (read-only, non-editable).
 *  6. Interactive stickers: Bouquet, Roll Cake, Blue Stars, Forget-me-nots,
 *     and the two cute cats (Blue Hood & Strawberry) with meow sound on click!
 *  7. Full vertical scrolling leading to a large Polaroid photograph section.
 *  8. Click-to-upload or drop photo into the scrapbook frame (persists in session).
 *  9. Fixed "Back to Meadow" button for seamless navigation.
 */
export function MailboxLetter({ onBack }) {
  const [photoUrl, setPhotoUrl] = useState(() => {
    try {
      return sessionStorage.getItem('zia_birthday_photo') || null
    } catch {
      return null
    }
  })
  const fileInputRef = useRef(null)
  const [catMeowing, setCatMeowing] = useState(null)

  // 1. Grand birthday confetti burst on entry (runs once)
  useEffect(() => {
    try {
      playSuccessChime()
    } catch (e) {
      console.warn('Audio play blocked:', e)
    }

    const count = 180
    const defaults = { origin: { y: 0.65 } }

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      })
    }

    // Layered celebratory burst
    fire(0.25, {
      spread: 26,
      startVelocity: 55,
      colors: ['#4a7bb0', '#7baaf7', '#ffffff', '#ffd1dc']
    })
    fire(0.2, {
      spread: 60,
      colors: ['#2a4d80', '#9ec5fe', '#fff4cc', '#b0c4de']
    })
    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.85,
      colors: ['#5b84c4', '#d0e2ff', '#ffe5ec', '#ffffff']
    })
    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2,
      shapes: ['star'],
      colors: ['#ffd166', '#a0c4ff', '#ffffff']
    })
    fire(0.1, {
      spread: 120,
      startVelocity: 45,
      colors: ['#3a6ea5', '#c0d6df', '#f4a2a8']
    })
  }, [])

  // Allow clicking banner for an extra festive sparkle
  const triggerMiniBurst = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight
    confetti({
      particleCount: 40,
      spread: 60,
      origin: { x, y },
      colors: ['#5b84c4', '#a0c4ff', '#fff4cc', '#ffd1dc', '#ffffff']
    })
    try {
      playStickerClick()
    } catch {}
  }

  // Handle cat click interactions
  const handleCatClick = (catId) => {
    setCatMeowing(catId)
    try {
      playCatMew()
    } catch {}
    setTimeout(() => setCatMeowing(null), 1200)
  }

  // Handle photo upload
  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const dataUrl = reader.result
      setPhotoUrl(dataUrl)
      try {
        sessionStorage.setItem('zia_birthday_photo', dataUrl)
      } catch {}
      try {
        playStickerClick()
      } catch {}
    }
    reader.readAsDataURL(file)
  }

  const handleRemovePhoto = (e) => {
    e.stopPropagation()
    setPhotoUrl(null)
    try {
      sessionStorage.removeItem('zia_birthday_photo')
    } catch {}
  }

  return (
    <div className="ml-celebration-viewport" role="dialog" aria-modal="true" aria-label="Birthday Celebration">

      {/* ── Fixed vintage blue scrapbook background ── */}
      <div
        className="ml-fixed-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url('/assets/blue_scrapbook_bg.jpg')" }}
      />
      <div className="ml-fixed-bg-tint" aria-hidden="true" />

      {/* ── Fixed floating balloons layer (continuous ambient drift) ── */}
      <div className="ml-balloons-layer" aria-hidden="true">
        <div className="ml-balloon ml-balloon-1">
          <img src="/assets/blue_balloon.png" alt="" draggable="false" />
        </div>
        <div className="ml-balloon ml-balloon-2">
          <img src="/assets/blue_balloon.png" alt="" draggable="false" />
        </div>
        <div className="ml-balloon ml-balloon-3">
          <img src="/assets/blue_balloon.png" alt="" draggable="false" />
        </div>
        <div className="ml-balloon ml-balloon-4">
          <img src="/assets/blue_balloon.png" alt="" draggable="false" />
        </div>
      </div>

      {/* ── Fixed flying butterflies layer (continuous flapping & curved paths) ── */}
      <div className="ml-butterflies-layer" aria-hidden="true">
        <div className="ml-butterfly-track ml-butterfly-track-1">
          <div className="ml-butterfly-wing">
            <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
          </div>
        </div>
        <div className="ml-butterfly-track ml-butterfly-track-2">
          <div className="ml-butterfly-wing">
            <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
          </div>
        </div>
        <div className="ml-butterfly-track ml-butterfly-track-3">
          <div className="ml-butterfly-wing">
            <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
          </div>
        </div>
      </div>

      {/* ── Always-accessible fixed Back to Meadow button ── */}
      <button
        type="button"
        className="ml-fixed-home-btn"
        onClick={onBack}
        aria-label="Back to Meadow"
      >
        ← Back to Meadow 🌿
      </button>

      {/* ── Vertically Scrollable Scrapbook Content Stream ── */}
      <main className="ml-scroll-container">
        <div className="ml-content-column">

          {/* ══════════════════════════════════════════════════════
              SECTION 1: HAPPY BIRTHDAY SCRAPBOOK BANNER
              ══════════════════════════════════════════════════════ */}
          <header className="ml-banner-section" onClick={triggerMiniBurst} title="Click for extra sparkles! ✨">
            {/* Triangular Bunting Garland */}
            <div className="ml-bunting-garland">
              <img
                src="/assets/bunting_banner.png"
                alt="Blue birthday bunting"
                className="ml-bunting-img"
                draggable="false"
              />
            </div>

            {/* Fabric Scrapbook Letters */}
            <div className="ml-banner-letters-row" aria-label={BANNER_TEXT}>
              <div className="ml-banner-word">
                {'HAPPY'.split('').map((ch, i) => (
                  <span
                    key={`h-${i}`}
                    className="ml-banner-letter"
                    style={{ '--rot': `${((i % 2 === 0 ? 1 : -1) * (1.5 + (i * 0.7))).toFixed(1)}deg` }}
                  >
                    <span className="ml-letter-pin" aria-hidden="true">📍</span>
                    <span className="ml-letter-char">{ch}</span>
                  </span>
                ))}
              </div>
              <div className="ml-banner-word">
                {'BIRTHDAY'.split('').map((ch, i) => (
                  <span
                    key={`b-${i}`}
                    className="ml-banner-letter"
                    style={{ '--rot': `${((i % 2 === 0 ? -1 : 1) * (1.2 + ((i % 4) * 0.8))).toFixed(1)}deg` }}
                  >
                    <span className="ml-letter-pin" aria-hidden="true">📍</span>
                    <span className="ml-letter-char">{ch}</span>
                  </span>
                ))}
              </div>
            </div>

            {/* Ambient banner sparkles */}
            <div className="ml-banner-sparkles" aria-hidden="true">
              <span className="ml-sparkle s-1">✨</span>
              <span className="ml-sparkle s-2">✦</span>
              <span className="ml-sparkle s-3">♡</span>
              <span className="ml-sparkle s-4">✧</span>
            </div>
          </header>


          {/* ══════════════════════════════════════════════════════
              SECTION 2: CENTRAL HANDWRITTEN BIRTHDAY LETTER
              ══════════════════════════════════════════════════════ */}
          <section className="ml-letter-section" aria-label="Birthday letter">

            {/* Left side prop: Blue tulip bouquet */}
            <div
              className="ml-side-sticker ml-side-bouquet"
              onClick={() => {
                try { playStickerClick() } catch {}
              }}
              title="A sweet birthday bouquet for you 💐"
            >
              <img
                src="/assets/blue_bouquet.png"
                alt="Blue tulip bouquet"
                draggable="false"
              />
            </div>

            {/* Right side prop: Blue roll cake with hat */}
            <div
              className="ml-side-sticker ml-side-cake"
              onClick={() => {
                try { playStickerClick() } catch {}
              }}
              title="Blueberry birthday cake! 🎂"
            >
              <img
                src="/assets/blue_roll_cake.png"
                alt="Blueberry birthday cake"
                draggable="false"
              />
              <span className="ml-cake-tag" aria-hidden="true">make a wish! 🕯️</span>
            </div>

            {/* Top-left cat: Cat in blue hoodie peeking over the letter */}
            <div
              className={`ml-cat-peeker ml-cat-blue-hood ${catMeowing === 'blue' ? 'is-meowing' : ''}`}
              onClick={() => handleCatClick('blue')}
              title="Click me! 🐾"
            >
              <img
                src="/assets/cat_blue_hood.png"
                alt="Cute cat in blue hoodie"
                draggable="false"
              />
              {catMeowing === 'blue' && (
                <span className="ml-cat-speech" role="status">meow~ happy birthday! ♡</span>
              )}
            </div>

            {/* The Main Physical Stationery Paper Sheet */}
            <article className="ml-physical-letter">
              {/* 4 Blue Gingham Washi Tape Corners */}
              <span className="ml-washi-tape washi-tl" aria-hidden="true" />
              <span className="ml-washi-tape washi-tr" aria-hidden="true" />
              <span className="ml-washi-tape washi-bl" aria-hidden="true" />
              <span className="ml-washi-tape washi-br" aria-hidden="true" />

              {/* Hand-drawn Paper Doodles */}
              <span className="ml-paper-symbol p-star1" aria-hidden="true">★</span>
              <span className="ml-paper-symbol p-star2" aria-hidden="true">✦</span>
              <span className="ml-paper-symbol p-heart1" aria-hidden="true">♡</span>
              <span className="ml-paper-symbol p-heart2" aria-hidden="true">♡</span>
              <span className="ml-paper-symbol p-sparkle" aria-hidden="true">✧</span>

              {/* Heading */}
              <h1 className="ml-letter-heading">{LETTER_HEADING}</h1>

              {/* Vintage Ruling Divider */}
              <div className="ml-letter-divider" aria-hidden="true" />

              {/* Letter Paragraphs (Read-only, non-editable) */}
              <div className="ml-letter-paragraphs">
                {LETTER_BODY.map((paragraph, index) => (
                  <p key={index} className="ml-letter-text">
                    {paragraph}
                  </p>
                ))}
              </div>

              {/* Sign-off */}
              {LETTER_SIGN_OFF && (
                <div className="ml-letter-signoff">
                  <p>{LETTER_SIGN_OFF}</p>
                </div>
              )}

              {/* Little bottom heart stamp */}
              <div className="ml-letter-stamp" aria-hidden="true">
                <span>♡</span>
              </div>
            </article>
          </section>


          {/* ══════════════════════════════════════════════════════
              SECTION 3: SCRAPBOOK DECORATIVE TRANSITION
              ══════════════════════════════════════════════════════ */}
          <div className="ml-scrapbook-transition" aria-hidden="true">
            <div className="ml-ribbon-divider">
              <span className="ml-ribbon-lace" />
              <span className="ml-ribbon-tag">
                every moment with you is my favourite page ♡
              </span>
              <span className="ml-ribbon-lace" />
            </div>
            <div className="ml-scroll-hint">
              <span>scroll down for our memories ↓</span>
            </div>
          </div>


          {/* ══════════════════════════════════════════════════════
              SECTION 4: LARGE PHOTOGRAPH SCRAPBOOK SECTION
              ══════════════════════════════════════════════════════ */}
          <section className="ml-photo-section" aria-label="Our memories together">

            {/* Forget-me-nots flowers on top-left of photo */}
            <div
              className="ml-photo-sticker ml-photo-flowers"
              onClick={() => {
                try { playStickerClick() } catch {}
              }}
              title="Forget-me-nots 💙"
            >
              <img
                src="/assets/blue_flowers.png"
                alt="Blue flowers"
                draggable="false"
              />
            </div>

            {/* Blue stars sticker cluster on bottom-right */}
            <div
              className="ml-photo-sticker ml-photo-stars"
              onClick={() => {
                try { playStickerClick() } catch {}
              }}
              title="Shining stars ✨"
            >
              <img
                src="/assets/blue_stars.png"
                alt="Blue watercolor stars"
                draggable="false"
              />
            </div>

            {/* Cat in strawberry hood sitting on photo corner */}
            <div
              className={`ml-cat-peeker ml-cat-strawberry ${catMeowing === 'straw' ? 'is-meowing' : ''}`}
              onClick={() => handleCatClick('straw')}
              title="Click me! 🍓"
            >
              <img
                src="/assets/cat_strawberry.png"
                alt="Cute cat in strawberry hood"
                draggable="false"
              />
              {catMeowing === 'straw' && (
                <span className="ml-cat-speech" role="status">purr~ best memory! ♡</span>
              )}
            </div>

            {/* Large Polaroid Photograph Mount */}
            <div className="ml-polaroid-frame">
              {/* 4 Corner Washi Tape Strips */}
              <span className="ml-washi-tape washi-tl" aria-hidden="true" />
              <span className="ml-washi-tape washi-tr" aria-hidden="true" />
              <span className="ml-washi-tape washi-bl" aria-hidden="true" />
              <span className="ml-washi-tape washi-br" aria-hidden="true" />

              {/* Hidden file input for uploading the actual photo */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handlePhotoUpload}
              />

              {/* The Photo Display Area */}
              <div
                className="ml-polaroid-photo-area"
                onClick={() => fileInputRef.current?.click()}
                title={photoUrl ? 'Click to change photo' : 'Click to choose our favourite photo ♡'}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click()
                }}
              >
                {photoUrl ? (
                  <div className="ml-uploaded-photo-wrap">
                    <img
                      src={photoUrl}
                      alt="Us together"
                      className="ml-uploaded-photo"
                    />
                    <button
                      type="button"
                      className="ml-photo-change-btn"
                      onClick={handleRemovePhoto}
                      title="Reset photo"
                    >
                      ✕ Reset photo
                    </button>
                  </div>
                ) : (
                  <div className="ml-photo-placeholder">
                    <div className="ml-photo-camera-icon" aria-hidden="true">
                      <img src="/assets/camera_trans.png" alt="" draggable="false" />
                    </div>
                    <h3 className="ml-placeholder-title">{PHOTO_SECTION_TITLE}</h3>
                    <p className="ml-placeholder-prompt">
                      Click here to add our photograph together ♡
                    </p>
                    <span className="ml-placeholder-hint">
                      (tap to select any picture from your device)
                    </span>
                  </div>
                )}
              </div>

              {/* Handwritten Photo Caption & Date */}
              <footer className="ml-polaroid-caption-area">
                <p className="ml-polaroid-caption">{PHOTO_CAPTION}</p>
                <div className="ml-polaroid-meta">
                  <span className="ml-polaroid-date">✦ {PHOTO_DATE} ✦</span>
                </div>
              </footer>
            </div>
          </section>


          {/* ══════════════════════════════════════════════════════
              SECTION 5: FUTURE MEMORIES SPACE & SCRAPBOOK FOOTER
              ══════════════════════════════════════════════════════ */}
          <footer className="ml-scrapbook-footer">
            <div className="ml-footer-card">
              <span className="ml-footer-heart" aria-hidden="true">💙</span>
              <p className="ml-footer-note">
                Here's to a lifetime of laughter, adventures, and endless love with you.
              </p>
              <p className="ml-footer-sub">Happy Birthday, my favourite person ♡</p>
              <button
                type="button"
                className="ml-footer-back-btn"
                onClick={onBack}
              >
                ← Return to Meadow 🌿
              </button>
            </div>
          </footer>

        </div>
      </main>

    </div>
  )
}

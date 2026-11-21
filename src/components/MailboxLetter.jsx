import React, { useEffect, useRef } from 'react'
import { LETTER_HEADING, LETTER_BODY } from '../data/letterContent'

/*
 * MailboxLetter
 * =============
 * Renders the blue-scrapbook letter page shown after the mailbox password
 * is correctly entered.  The scrapbook background is fixed (never scrolls);
 * the cream letter sheet scrolls independently.
 *
 * Props
 *   onBack  – callback to return to the meadow home
 */
export function MailboxLetter({ onBack }) {
  const letterBodyRef = useRef(null)

  /* Prevent the main page from scrolling while this overlay is open */
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  return (
    <div className="ml-root" aria-label="Birthday letter" role="dialog" aria-modal="true">

      {/* ── Fixed scrapbook background ── */}
      <div
        className="ml-bg"
        aria-hidden="true"
        style={{ backgroundImage: "url('/assets/blue_scrapbook_bg.jpg')" }}
      />

      {/* ── Overlay tint ── */}
      <div className="ml-bg-tint" aria-hidden="true" />

      {/* ── Decorative props scattered around the letter ── */}
      <div className="ml-decorations" aria-hidden="true">

        {/* butterfly – top left */}
        <img
          src="/assets/butterfly_sticker.png"
          className="ml-deco ml-deco--butterfly"
          alt=""
          draggable="false"
        />

        {/* blue star cluster – top right */}
        <img
          src="/assets/blue_star_cluster.jpe"
          className="ml-deco ml-deco--stars-tr"
          alt=""
          draggable="false"
        />

        {/* blue watercolour wash – bottom left */}
        <img
          src="/assets/blue_watercolor.jpe"
          className="ml-deco ml-deco--watercolor-bl"
          alt=""
          draggable="false"
        />

        {/* blue flower sticker – bottom right */}
        <img
          src="/assets/blue_flower_sticker.jpe"
          className="ml-deco ml-deco--flower-br"
          alt=""
          draggable="false"
        />

        {/* blue cake sticker – left mid */}
        <img
          src="/assets/blue_cake_sticker.jpe"
          className="ml-deco ml-deco--cake-ml"
          alt=""
          draggable="false"
        />

        {/* blue bow – right mid */}
        <img
          src="/assets/blue_bow_sticker.jpe"
          className="ml-deco ml-deco--bow-mr"
          alt=""
          draggable="false"
        />

        {/* Scattered unicode doodles */}
        <span className="ml-scatter ml-scatter--1">✦</span>
        <span className="ml-scatter ml-scatter--2">♡</span>
        <span className="ml-scatter ml-scatter--3">✧</span>
        <span className="ml-scatter ml-scatter--4">★</span>
        <span className="ml-scatter ml-scatter--5">♡</span>
        <span className="ml-scatter ml-scatter--6">✦</span>
      </div>

      {/* ── Back / home button ── */}
      <button
        type="button"
        className="ml-home-btn"
        onClick={onBack}
        aria-label="Back to Meadow"
      >
        ← Back to Meadow 🌿
      </button>

      {/* ── The letter ── */}
      <div className="ml-letter-wrap">
        <article className="ml-letter" aria-label="Birthday letter">

          {/* washi-tape corners */}
          <span className="ml-tape ml-tape--tl" aria-hidden="true" />
          <span className="ml-tape ml-tape--tr" aria-hidden="true" />
          <span className="ml-tape ml-tape--bl" aria-hidden="true" />
          <span className="ml-tape ml-tape--br" aria-hidden="true" />

          {/* small star & heart decorations on paper */}
          <span className="ml-paper-deco ml-paper-deco--star-1" aria-hidden="true">★</span>
          <span className="ml-paper-deco ml-paper-deco--star-2" aria-hidden="true">✦</span>
          <span className="ml-paper-deco ml-paper-deco--heart"  aria-hidden="true">♡</span>
          <span className="ml-paper-deco ml-paper-deco--flower" aria-hidden="true">✿</span>

          {/* scrollable content area */}
          <div className="ml-letter-scroll" ref={letterBodyRef}>

            <h1 className="ml-letter-heading">{LETTER_HEADING}</h1>

            <div className="ml-letter-ruling" aria-hidden="true" />

            <div className="ml-letter-body">
              {LETTER_BODY.map((para, i) => (
                <p key={i} className="ml-letter-para">{para}</p>
              ))}
            </div>

          </div>
        </article>
      </div>

    </div>
  )
}

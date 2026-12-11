import React, { useState } from 'react'
import { TiltCard } from './TiltCard'
import { MemoriesSection } from './MemoriesSection'
import { SoundtracksSection } from './SoundtracksSection'
import { MailboxSection } from './MailboxSection'
import { VinylMiniPlayer } from './VinylMiniPlayer'

export function MeadowHome({ onLockScreen }) {
  const [activeSection, setActiveSection] = useState(null)

  return (
    <div className="meadow-viewport-container">
      {activeSection !== 'soundtracks' && <VinylMiniPlayer />}
      {/* Meadow Full-Screen Background Image Layer */}
      <div className="meadow-background-canvas" aria-hidden="true" />

      {/* Ambient meadow sunlight glints */}
      <div className="meadow-ambient-glints" aria-hidden="true">
        <span className="meadow-glint glint-1">✦</span>
        <span className="meadow-glint glint-2">✧</span>
        <span className="meadow-glint glint-3">✦</span>
      </div>

      {/* Dreamy Meadow Sunbeams, Floating Balloons, Butterflies & Petals */}
      <div className="meadow-magic-layer" aria-hidden="true">
        {/* Soft diagonal sunbeams */}
        <div className="meadow-sunbeam beam-1" />
        <div className="meadow-sunbeam beam-2" />

        {/* Rising pastel balloons on the right meadow sky */}
        <div className="md-balloon md-bal-1">
          <svg viewBox="0 0 60 110" className="sb-balloon-svg">
            <path d="M30 62 Q25 82 32 95 Q36 102 29 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="30" cy="31" rx="22" ry="27" fill="#f7a8b8" stroke="#8a5a44" strokeWidth="2" />
            <path d="M27 58 L33 58 L30 63 Z" fill="#f7a8b8" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
            <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
          </svg>
        </div>
        <div className="md-balloon md-bal-2">
          <svg viewBox="0 0 60 110" className="sb-balloon-svg">
            <path d="M30 62 Q35 80 28 94 Q24 101 31 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="30" cy="31" rx="22" ry="27" fill="#a8dec9" stroke="#8a5a44" strokeWidth="2" />
            <path d="M27 58 L33 58 L30 63 Z" fill="#a8dec9" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
            <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
          </svg>
        </div>
        <div className="md-balloon md-bal-3">
          <svg viewBox="0 0 60 110" className="sb-balloon-svg">
            <path d="M30 62 Q24 80 31 94 Q36 101 29 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="30" cy="31" rx="22" ry="27" fill="#ffe19c" stroke="#8a5a44" strokeWidth="2" />
            <path d="M27 58 L33 58 L30 63 Z" fill="#ffe19c" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
            <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.6)" />
          </svg>
        </div>
        <div className="md-balloon md-bal-4">
          <svg viewBox="0 0 60 110" className="sb-balloon-svg">
            <path d="M30 62 Q34 82 28 96 Q25 102 31 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
            <ellipse cx="30" cy="31" rx="22" ry="27" fill="#b4d9fa" stroke="#8a5a44" strokeWidth="2" />
            <path d="M27 58 L33 58 L30 63 Z" fill="#b4d9fa" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
            <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
          </svg>
        </div>

        {/* Fluttering butterflies over the meadow */}
        <div className="md-butterfly md-bf-1">
          <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
        </div>
        <div className="md-butterfly md-bf-2">
          <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
        </div>
        <div className="md-butterfly md-bf-3">
          <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
        </div>

        {/* Drifting daisy petals & golden pollen motes */}
        <span className="md-petal md-pt-1" />
        <span className="md-petal md-pt-2" />
        <span className="md-petal md-pt-3" />
        <span className="md-petal md-pt-4" />
        <span className="md-petal md-pt-5" />
        <span className="md-mote md-mt-1" />
        <span className="md-mote md-mt-2" />
        <span className="md-mote md-mt-3" />
        <span className="md-mote md-mt-4" />
        <span className="md-mote md-mt-5" />
        <span className="md-mote md-mt-6" />
      </div>

      {/* Main Left-Aligned Navigation Cards Column */}
      <nav className="meadow-cards-column" aria-label="Meadow Navigation">
        {/* CARD 1: MEMORIES */}
        <TiltCard
          className="meadow-card card-memories"
          onClick={() => setActiveSection('memories')}
          ariaLabel="Open Memories Section"
        >
          <div className="card-inner-layout">
            {/* Left Camera Illustration */}
            <div className="card-illustration-wrap">
              <img
                src="/assets/camera_trans.png"
                alt=""
                className="card-icon-art camera-art"
                draggable="false"
              />
            </div>

            {/* Right Content */}
            <div className="card-content-wrap">
              <h2 className="card-handwritten-title">memories</h2>
              
              {/* Three overlapping mini Polaroids underneath */}
              <div className="card-polaroids-group" aria-hidden="true">
                <div className="mini-polaroid pol-left">
                  <div className="mini-photo photo-tint-1" />
                </div>
                <div className="mini-polaroid pol-center">
                  <div className="mini-photo photo-tint-2" />
                </div>
                <div className="mini-polaroid pol-right">
                  <div className="mini-photo photo-tint-3" />
                </div>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* CARD 2: SOUNDTRACKS */}
        <TiltCard
          className="meadow-card card-soundtracks"
          onClick={() => setActiveSection('soundtracks')}
          ariaLabel="Open Soundtracks Section"
        >
          <div className="card-inner-layout">
            {/* Left Music Notes Illustration */}
            <div className="card-illustration-wrap">
              <img
                src="/assets/music_trans.png"
                alt=""
                className="card-icon-art music-art"
                draggable="false"
              />
            </div>

            {/* Right Content */}
            <div className="card-content-wrap">
              <h2 className="card-handwritten-title">soundtracks</h2>

              {/* Music progress indicator & subtle play icon */}
              <div className="card-soundtrack-preview" aria-hidden="true">
                <div className="mini-progress-pill-track">
                  <div className="mini-progress-fill" style={{ width: '45%' }} />
                  <span className="mini-progress-thumb" style={{ left: '45%' }} />
                </div>
                <div className="mini-play-triangle">
                  <span>▶</span>
                </div>
              </div>
            </div>
          </div>
        </TiltCard>

        {/* CARD 3: MAILBOX */}
        <TiltCard
          className="meadow-card card-mailbox"
          onClick={() => setActiveSection('mailbox')}
          ariaLabel="Open Mailbox Section"
        >
          <div className="card-inner-layout">
            {/* Left Navy Envelope Illustration */}
            <div className="card-illustration-wrap">
              <img
                src="/assets/envelope_trans.png"
                alt=""
                className="card-icon-art envelope-art"
                draggable="false"
              />
            </div>

            {/* Right Content */}
            <div className="card-content-wrap">
              <h2 className="card-handwritten-title">mailbox</h2>

              {/* Subtle decorative horizontal stationery lines */}
              <div className="card-stationery-lines" aria-hidden="true">
                <span className="stationery-line line-1" />
                <span className="stationery-line line-2" />
                <span className="stationery-line line-3" />
              </div>
            </div>
          </div>
        </TiltCard>
      </nav>

      {/* Floating Back to Password / Relock control (discreet, bottom-left) */}
      {onLockScreen && (
        <button
          type="button"
          onClick={onLockScreen}
          className="discreet-lock-btn"
          title="Return to Password Screen"
        >
          <span>🔒 Lock</span>
        </button>
      )}

      {/* Active Section Modals */}
      {activeSection === 'memories' && (
        <MemoriesSection onBack={() => setActiveSection(null)} />
      )}
      {activeSection === 'soundtracks' && (
        <SoundtracksSection onBack={() => setActiveSection(null)} />
      )}
      {activeSection === 'mailbox' && (
        <MailboxSection onBack={() => setActiveSection(null)} />
      )}
    </div>
  )
}

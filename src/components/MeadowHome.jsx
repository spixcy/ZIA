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

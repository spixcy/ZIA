import React, { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { TiltCard } from './TiltCard'
import { MemoriesSection } from './MemoriesSection'
import { SoundtracksSection } from './SoundtracksSection'
import { MailboxSection } from './MailboxSection'
import { VinylMiniPlayer } from './VinylMiniPlayer'
import { playStickerClick, playSuccessChime } from '../utils/sound'

const BALLOON_WISHES = [
  'make a wish! ✨',
  "you're so loved! ♡",
  'happy birthday, Archita! 🎈',
  'sweetest day ever! 🌸'
]

const MEADOW_THEMES = ['day', 'sunset', 'night']

const PUPPY_QUOTES = {
  brown: [
    'sunshine nap time! 🐾',
    'happy birthday, Archita! 🎂',
    'the grass is so warm & cozy ♡'
  ],
  blue: [
    'want a slice of watermelon? 🍉',
    'best birthday picnic ever! ✨',
    '*happy tail wags* 🐶'
  ]
}

function PuppyTalkIcon() {
  return (
    <span className="meadow-puppy-talk-icon" aria-hidden="true">
      <svg viewBox="0 0 36 32" className="meadow-puppy-talk-svg">
        <path
          d="M7 3 H29 A4 4 0 0 1 33 7 V20 A4 4 0 0 1 29 24 H13 L5 30 V24 H7 A4 4 0 0 1 3 20 V7 A4 4 0 0 1 7 3 Z"
          fill="#ffffff"
          stroke="#1f1f1f"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="11.5" cy="13.5" r="2.2" fill="#1f1f1f" />
        <circle cx="18" cy="13.5" r="2.2" fill="#1f1f1f" />
        <circle cx="24.5" cy="13.5" r="2.2" fill="#1f1f1f" />
      </svg>
    </span>
  )
}

export function MeadowHome({ onLockScreen }) {
  const [activeSection, setActiveSection] = useState(null)
  const [puppyBubble, setPuppyBubble] = useState(null)
  const [meadowTheme, setMeadowTheme] = useState('day')
  const [poppedBalloons, setPoppedBalloons] = useState({})
  const [balloonWish, setBalloonWish] = useState(null)
  const [meadowSparkles, setMeadowSparkles] = useState([])
  const bubbleTimerRef = useRef(null)
  const wishTimerRef = useRef(null)

  const handleMeadowTap = (e) => {
    // Only spawn on direct meadow background clicks (not on cards/buttons)
    if (e.target !== e.currentTarget) return
    const icons = ['✿', '✦', '♡', '❁', '✧']
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`
    const icon = icons[Math.floor(Math.random() * icons.length)]
    setMeadowSparkles((prev) => [...prev.slice(-10), { id, x: e.clientX, y: e.clientY, icon }])
    setTimeout(() => {
      setMeadowSparkles((prev) => prev.filter((s) => s.id !== id))
    }, 1100)
  }

  useEffect(() => {
    return () => {
      if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current)
      if (wishTimerRef.current) clearTimeout(wishTimerRef.current)
    }
  }, [])

  const cycleMeadowTheme = () => {
    try { playStickerClick() } catch {}
    setMeadowTheme((prev) => MEADOW_THEMES[(MEADOW_THEMES.indexOf(prev) + 1) % MEADOW_THEMES.length])
  }

  const handleBalloonPop = (id, e) => {
    if (poppedBalloons[id]) return
    try { playSuccessChime() } catch {}
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (rect.left + rect.width / 2) / window.innerWidth
    const y = (rect.top + rect.height / 2) / window.innerHeight
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { x, y },
      colors: ['#f7a8b8', '#a8dec9', '#ffe19c', '#b4d9fa', '#ffffff']
    })
    const text = BALLOON_WISHES[Math.floor(Math.random() * BALLOON_WISHES.length)]
    setBalloonWish({ text, x: rect.left + rect.width / 2, y: rect.top })
    setPoppedBalloons((prev) => ({ ...prev, [id]: true }))
    if (wishTimerRef.current) clearTimeout(wishTimerRef.current)
    wishTimerRef.current = setTimeout(() => setBalloonWish(null), 1800)
    setTimeout(() => {
      setPoppedBalloons((prev) => {
        const next = { ...prev }
        delete next[id]
        return next
      })
    }, 2400)
  }

  const handlePuppyClick = (id) => {
    try { playStickerClick() } catch {}
    const quotes = PUPPY_QUOTES[id] || PUPPY_QUOTES.brown
    const text = quotes[Math.floor(Math.random() * quotes.length)]
    setPuppyBubble({ id, text })
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current)
    bubbleTimerRef.current = setTimeout(() => setPuppyBubble(null), 2600)
  }

  return (
    <div
      className={`meadow-viewport-container theme-${meadowTheme}`}
      onClick={handleMeadowTap}
    >
      {meadowSparkles.map((sp) => (
        <span
          key={sp.id}
          className="meadow-tap-sparkle"
          style={{ left: `${sp.x}px`, top: `${sp.y}px` }}
          aria-hidden="true"
        >
          {sp.icon}
        </span>
      ))}
      {activeSection !== 'soundtracks' && <VinylMiniPlayer />}
      {/* Meadow Full-Screen Background Image Layer */}
      <div className="meadow-background-canvas" aria-hidden="true" />
      <div className="meadow-atmosphere-tint" aria-hidden="true" />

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

        {/* Rising clickable pastel balloons on the right meadow sky */}
        {[
          { id: 'b1', cls: 'md-bal-1', fill: '#f7a8b8', path: 'M30 62 Q25 82 32 95 Q36 102 29 109' },
          { id: 'b2', cls: 'md-bal-2', fill: '#a8dec9', path: 'M30 62 Q35 80 28 94 Q24 101 31 109' },
          { id: 'b3', cls: 'md-bal-3', fill: '#ffe19c', path: 'M30 62 Q24 80 31 94 Q36 101 29 109' },
          { id: 'b4', cls: 'md-bal-4', fill: '#b4d9fa', path: 'M30 62 Q34 82 28 96 Q25 102 31 109' }
        ].map((b) => (
          <button
            key={b.id}
            type="button"
            className={`md-balloon ${b.cls} ${poppedBalloons[b.id] ? 'is-popped' : ''}`}
            onClick={(e) => handleBalloonPop(b.id, e)}
            aria-label="Pop birthday balloon"
            title="Click to pop! 🎈"
          >
            <svg viewBox="0 0 60 110" className="sb-balloon-svg">
              <path d={b.path} fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
              <ellipse cx="30" cy="31" rx="22" ry="27" fill={b.fill} stroke="#8a5a44" strokeWidth="2" />
              <path d="M27 58 L33 58 L30 63 Z" fill={b.fill} stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
              <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.58)" />
            </svg>
          </button>
        ))}

        {/* Night mode fireflies */}
        {meadowTheme === 'night' && (
          <div className="meadow-fireflies" aria-hidden="true">
            <span className="md-firefly ff-1" />
            <span className="md-firefly ff-2" />
            <span className="md-firefly ff-3" />
            <span className="md-firefly ff-4" />
            <span className="md-firefly ff-5" />
            <span className="md-firefly ff-6" />
          </div>
        )}

        {/* Drifting tea leaves, green leaves & autumn leaves */}
        <div className="md-leaf md-lf-1">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M8 32 C10 16, 20 8, 34 6 C32 20, 24 30, 8 32 Z" fill="#6fb35b" stroke="#3c6e31" strokeWidth="1.6" />
            <path d="M8 32 Q20 20 33 7" fill="none" stroke="#3c6e31" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </div>
        <div className="md-leaf md-lf-2">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M7 31 C11 14, 22 7, 35 8 C31 22, 22 30, 7 31 Z" fill="#88c96c" stroke="#457838" strokeWidth="1.5" />
            <path d="M7 31 Q21 19 34 9" fill="none" stroke="#457838" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="md-leaf md-lf-3">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M20 4 L23 13 L32 10 L26 19 L34 24 L24 26 L25 34 L20 29 L15 34 L16 26 L6 24 L14 19 L8 10 L17 13 Z" fill="#e88d4f" stroke="#8a4419" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="md-leaf md-lf-4">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M9 32 C10 17, 21 9, 33 7 C31 21, 23 30, 9 32 Z" fill="#e0a94c" stroke="#825717" strokeWidth="1.5" />
            <path d="M9 32 Q20 20 32 8" fill="none" stroke="#825717" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="md-leaf md-lf-5">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M8 31 C11 15, 22 8, 34 7 C31 21, 23 29, 8 31 Z" fill="#5aa14b" stroke="#33612a" strokeWidth="1.5" />
            <path d="M8 31 Q20 19 33 8" fill="none" stroke="#33612a" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>
        <div className="md-leaf md-lf-6">
          <svg viewBox="0 0 40 40" className="md-leaf-svg">
            <path d="M20 5 L23 14 L31 11 L26 19 L33 24 L23 26 L24 33 L20 28 L16 33 L17 26 L7 24 L14 19 L9 11 L17 14 Z" fill="#d96b43" stroke="#7d3219" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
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

      {/* Interactive Puppies Easter Egg Hotspots */}
      <button
        type="button"
        className="meadow-puppy-hotspot puppy-brown"
        onClick={() => handlePuppyClick('brown')}
        aria-label="Say hi to brown puppy"
        title="Click me! 🐾"
      >
        {puppyBubble?.id !== 'brown' && <PuppyTalkIcon />}
        {puppyBubble?.id === 'brown' && (
          <span className="meadow-puppy-bubble" role="status">{puppyBubble.text}</span>
        )}
      </button>
      <button
        type="button"
        className="meadow-puppy-hotspot puppy-blue"
        onClick={() => handlePuppyClick('blue')}
        aria-label="Say hi to watermelon puppy"
        title="Click me! 🍉"
      >
        {puppyBubble?.id !== 'blue' && <PuppyTalkIcon />}
        {puppyBubble?.id === 'blue' && (
          <span className="meadow-puppy-bubble" role="status">{puppyBubble.text}</span>
        )}
      </button>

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

      {balloonWish && (
        <div
          className="meadow-balloon-wish"
          style={{ left: `${balloonWish.x}px`, top: `${balloonWish.y}px` }}
          role="status"
        >
          {balloonWish.text}
        </div>
      )}

      {/* Floating Bottom-Left Controls: Lock + Day/Sunset/Night */}
      <div className="meadow-bottom-controls">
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
        <button
          type="button"
          onClick={cycleMeadowTheme}
          className="discreet-lock-btn meadow-theme-btn"
          title="Switch meadow atmosphere"
        >
          <span>
            {meadowTheme === 'day' ? '☀️ Day' : meadowTheme === 'sunset' ? '🌅 Sunset' : '🌙 Night'}
          </span>
        </button>
      </div>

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

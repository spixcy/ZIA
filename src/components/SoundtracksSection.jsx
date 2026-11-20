import React, { useState, useEffect } from 'react'

export function SoundtracksSection({ onBack }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0)
  const [progress, setProgress] = useState(35)

  const playlist = [
    { title: 'blue', artist: 'yung kai', duration: '3:18', note: 'Zia’s favourite melody 🌊' },
    { title: 'Birthday Melody', artist: 'Acoustic Guitar', duration: '2:45', note: 'Sweet birthday chords 🎂' },
    { title: 'Golden Meadow', artist: 'Lo-Fi Chill', duration: '3:04', note: 'Walking in the sunshine 🌿' },
    { title: 'Starlit Walk', artist: 'Piano & Strings', duration: '3:30', note: 'Under the quiet stars ✨' },
  ]

  const currentTrack = playlist[currentTrackIndex]

  // Gentle progress ticker when playing
  useEffect(() => {
    if (!isPlaying) return
    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1))
    }, 1000)
    return () => clearInterval(interval)
  }, [isPlaying])

  return (
    <div className="section-overlay-backdrop" role="dialog" aria-modal="true" aria-label="Soundtracks Section">
      <div className="section-modal-container soundtracks-modal-container">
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
            <h1 className="section-script-title">soundtracks</h1>
            <p className="section-subtitle">The songs that remind me of you ♡</p>
          </div>
        </div>

        {/* Player & Vinyl Display */}
        <div className="soundtrack-content-row">
          {/* Vinyl Record player mockup */}
          <div className="vinyl-player-card">
            <div className={`spinning-vinyl-disc ${isPlaying ? 'is-spinning' : ''}`}>
              <div className="vinyl-groove-lines" />
              <div className="vinyl-center-label">
                <span className="vinyl-star">★</span>
                <span className="vinyl-title">{currentTrack.title}</span>
                <span className="vinyl-star">★</span>
              </div>
            </div>
            <div className="turntable-tonearm" />
          </div>

          {/* Current track controls */}
          <div className="now-playing-panel">
            <span className="now-playing-badge">Now Playing 🎵</span>
            <h2 className="track-hero-title">{currentTrack.title}</h2>
            <p className="track-hero-artist">{currentTrack.artist}</p>
            <p className="track-hero-note">{currentTrack.note}</p>

            {/* Scrubber */}
            <div className="scrubber-bar-wrap">
              <span className="time-code">1:12</span>
              <div
                className="scrubber-track"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect()
                  const pct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100))
                  setProgress(pct)
                }}
              >
                <div className="scrubber-fill" style={{ width: `${progress}%` }} />
                <span className="scrubber-handle" style={{ left: `${progress}%` }} />
              </div>
              <span className="time-code">{currentTrack.duration}</span>
            </div>

            {/* Play/Pause / Prev / Next buttons */}
            <div className="playback-buttons-row">
              <button
                type="button"
                className="player-round-btn skip-btn"
                onClick={() => {
                  setCurrentTrackIndex((prev) => (prev > 0 ? prev - 1 : playlist.length - 1))
                  setProgress(0)
                }}
                aria-label="Previous track"
              >
                ⏮
              </button>

              <button
                type="button"
                className="player-round-btn play-pause-main-btn"
                onClick={() => setIsPlaying(!isPlaying)}
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                <span>{isPlaying ? '⏸' : '▶'}</span>
              </button>

              <button
                type="button"
                className="player-round-btn skip-btn"
                onClick={() => {
                  setCurrentTrackIndex((prev) => (prev < playlist.length - 1 ? prev + 1 : 0))
                  setProgress(0)
                }}
                aria-label="Next track"
              >
                ⏭
              </button>
            </div>
          </div>
        </div>

        {/* Track list */}
        <div className="playlist-list-wrap">
          <h3 className="playlist-heading">Playlist Collection</h3>
          <div className="playlist-items-list">
            {playlist.map((track, idx) => (
              <div
                key={track.title}
                className={`playlist-item ${idx === currentTrackIndex ? 'active-track' : ''}`}
                onClick={() => {
                  setCurrentTrackIndex(idx)
                  setIsPlaying(true)
                  setProgress(0)
                }}
                role="button"
                tabIndex={0}
              >
                <span className="track-number">{idx + 1}</span>
                <div className="track-meta">
                  <span className="track-name">{track.title}</span>
                  <span className="track-artist-sub">{track.artist}</span>
                </div>
                <span className="track-length">{track.duration}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

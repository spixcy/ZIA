import React, { useState, useEffect } from 'react'
import { useMusicPlayer } from '../context/MusicPlayerContext'
import { MUSIC_SCRAPBOOK_NOTE } from '../data/musicLibrary'
import { playStickerClick } from '../utils/sound'

const formatTime = (secs) => {
  if (!Number.isFinite(secs) || secs < 0) return '0:00'
  const m = Math.floor(secs / 60)
  const s = Math.floor(secs % 60)
  return `${m}:${String(s).padStart(2, '0')}`
}

export function SoundtracksSection({ onBack }) {
  const music = useMusicPlayer()
  const track = music.track
  const pct = music.duration ? (music.time / music.duration) * 100 : 0

  // Interactive features: Favourites, Shuffle, Repeat, Personal Note
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem('zia_music_favourites')
      return saved ? JSON.parse(saved) : ['blue']
    } catch {
      return ['blue']
    }
  })
  const [isShuffle, setIsShuffle] = useState(false)
  const [repeatMode, setRepeatMode] = useState('off') // 'off' | 'all' | 'one'
  const [showNote, setShowNote] = useState(false)

  // Save favourites
  const toggleFavourite = (songId, e) => {
    e?.stopPropagation()
    try { playStickerClick() } catch {}
    setFavourites((prev) => {
      const next = prev.includes(songId)
        ? prev.filter((id) => id !== songId)
        : [...prev, songId]
      try {
        localStorage.setItem('zia_music_favourites', JSON.stringify(next))
      } catch {}
      return next
    })
  }

  // Handle smart next with Shuffle / Repeat
  const handleNext = () => {
    try { playStickerClick() } catch {}
    if (repeatMode === 'one') {
      music.seek(0)
      music.play()
      return
    }
    if (isShuffle && music.tracks.length > 1) {
      let randIndex = music.index
      while (randIndex === music.index) {
        randIndex = Math.floor(Math.random() * music.tracks.length)
      }
      music.select(randIndex, true)
    } else {
      music.next(true)
    }
  }

  const handlePrevious = () => {
    try { playStickerClick() } catch {}
    music.previous()
  }

  const toggleRepeat = () => {
    try { playStickerClick() } catch {}
    setRepeatMode((prev) => (prev === 'off' ? 'all' : prev === 'all' ? 'one' : 'off'))
  }

  const toggleShuffle = () => {
    try { playStickerClick() } catch {}
    setIsShuffle((prev) => !prev)
  }

  // Repeat-one ended listener
  useEffect(() => {
    const audio = music.audioRef?.current
    if (!audio) return
    if (repeatMode === 'one') {
      audio.loop = true
    } else {
      audio.loop = false
    }
    return () => {
      if (audio) audio.loop = false
    }
  }, [repeatMode, music.audioRef])

  return (
    <div
      className="soundtracks-journal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Soundtracks Scrapbook"
    >
      {/* ── Floating Ambient Butterfly (occasional gentle flight) ── */}
      <div className="soundtracks-ambient-butterfly" aria-hidden="true">
        <div className="soundtracks-butterfly-wing">
          <img src="/assets/blue_butterfly.png" alt="" draggable="false" />
        </div>
      </div>

      {/* ── Main Vintage Scrapbook Journal Container ── */}
      <div className="soundtracks-journal-book">
        {/* Blue Washi Tape Corners */}
        <span className="st-tape tape-tl" aria-hidden="true" />
        <span className="st-tape tape-tr" aria-hidden="true" />
        <span className="st-tape tape-bl" aria-hidden="true" />
        <span className="st-tape tape-br" aria-hidden="true" />

        {/* Decorative Blue Bunting near the top */}
        <div className="st-decor-bunting" aria-hidden="true">
          <img src="/assets/bunting_banner.png" alt="" draggable="false" />
        </div>

        {/* "A Little Note" Interactive Ribbon Tag */}
        <button
          type="button"
          className="st-little-note-tag"
          onClick={() => {
            try { playStickerClick() } catch {}
            setShowNote(true)
          }}
          title="Open a special note ♡"
        >
          <span>{MUSIC_SCRAPBOOK_NOTE.tag}</span>
        </button>

        {/* ── Journal Header ── */}
        <div className="st-journal-header">
          <button
            type="button"
            className="st-back-button"
            onClick={onBack}
            aria-label="Back to Meadow"
          >
            ← <span>Back to Meadow 🌿</span>
          </button>

          <div className="st-header-title-box">
            <h1 className="st-script-heading">soundtracks ♡</h1>
            <p className="st-script-sub">A little collection of songs that remind me of you.</p>
          </div>

          <div className="st-header-doodles" aria-hidden="true">
            <span className="st-doodle d-1">✦</span>
            <span className="st-doodle d-2">♪</span>
            <span className="st-doodle d-3">♡</span>
          </div>
        </div>

        {track ? (
          <>
            {/* ── Now Playing & Turntable Feature Row ── */}
            <div className="st-player-showcase-row">
              {/* Turntable Paper Platter */}
              <div className="st-turntable-frame">
                {/* Torn paper / Gingham mat behind vinyl */}
                <div className="st-turntable-mat" aria-hidden="true" />

                {/* Spinning Navy Blue Vinyl Record */}
                <div
                  className={`st-vinyl-record ${music.playing ? 'is-spinning' : ''}`}
                  onClick={() => {
                    try { playStickerClick() } catch {}
                    music.toggle()
                  }}
                  title={music.playing ? 'Click to Pause' : 'Click to Play'}
                >
                  <img
                    src="/assets/navy_vinyl_disc.png"
                    alt="Vinyl record"
                    className="st-vinyl-grooves-base"
                    draggable="false"
                  />

                  {/* Album Cover in center of vinyl */}
                  <div className="st-vinyl-center-cover">
                    {track.cover ? (
                      <img
                        src={track.cover}
                        alt={`${track.title} artwork`}
                        className="st-vinyl-artwork"
                        draggable="false"
                      />
                    ) : (
                      <div className="st-vinyl-fallback-label">
                        <span>♫</span>
                      </div>
                    )}
                    {/* Brass Center Spindle */}
                    <div className="st-vinyl-spindle" />
                  </div>
                </div>

                {/* Physical Turntable Tonearm */}
                <div
                  className={`st-turntable-arm ${music.playing ? 'arm-on-record' : ''}`}
                  aria-hidden="true"
                >
                  <span className="arm-pivot" />
                  <span className="arm-lever" />
                  <span className="arm-head" />
                </div>

                {/* Floating music notes while playing */}
                {music.playing && (
                  <div className="st-floating-notes" aria-hidden="true">
                    <span className="note-item n-1">♪</span>
                    <span className="note-item n-2">♫</span>
                    <span className="note-item n-3">♬</span>
                    <span className="note-item n-4">♩</span>
                  </div>
                )}
              </div>

              {/* Now Playing Scrapbook Card */}
              <div className="st-now-playing-card">
                {/* Status Badge + Audio Wave Equalizer */}
                <div className="st-status-row">
                  <span className="st-status-pill">
                    {music.playing ? 'Now Playing 🎵' : 'Ready to play ♡'}
                  </span>

                  {/* Tiny animated sound-wave illustration */}
                  <div className={`st-soundwave-bars ${music.playing ? 'is-active' : ''}`} aria-hidden="true">
                    <span className="eq-bar bar-1" />
                    <span className="eq-bar bar-2" />
                    <span className="eq-bar bar-3" />
                    <span className="eq-bar bar-4" />
                    <span className="eq-bar bar-5" />
                  </div>

                  {/* Favourite heart sticker for current track */}
                  <button
                    type="button"
                    className={`st-fav-btn ${favourites.includes(track.id) ? 'is-favourite' : ''}`}
                    onClick={(e) => toggleFavourite(track.id, e)}
                    title={favourites.includes(track.id) ? 'Favorited ♡' : 'Add to favourites'}
                    aria-label="Toggle favorite"
                  >
                    <span>{favourites.includes(track.id) ? '💙' : '♡'}</span>
                  </button>
                </div>

                {/* Song Title & Artist */}
                <h2 className="st-song-title">{track.title}</h2>
                <p className="st-song-artist">{track.artist}</p>

                {/* Handwritten Personal Caption */}
                <div className="st-song-personal-note">
                  <span className="note-pin" aria-hidden="true">📌</span>
                  <p className="note-text">
                    "{track.caption || track.description || 'this one feels like you ♡'}"
                  </p>
                </div>

                {/* Scrubber Progress Bar */}
                <div className="st-scrubber-box">
                  <span className="st-time-label">{formatTime(music.time)}</span>
                  <div className="st-range-wrapper">
                    <input
                      type="range"
                      min="0"
                      max={music.duration || 1}
                      value={Math.min(music.time, music.duration || 0)}
                      onChange={(e) => music.seek(+e.target.value)}
                      className="st-seek-slider"
                      style={{ '--seek-pct': `${pct}%` }}
                      aria-label="Seek track"
                    />
                  </div>
                  <span className="st-time-label">{formatTime(music.duration)}</span>
                </div>

                {/* Scrapbook Music Controls */}
                <div className="st-controls-row">
                  {/* Shuffle Button */}
                  <button
                    type="button"
                    className={`st-ctrl-btn st-mode-btn ${isShuffle ? 'is-active' : ''}`}
                    onClick={toggleShuffle}
                    title={isShuffle ? 'Shuffle: On' : 'Shuffle: Off'}
                    aria-label="Toggle shuffle"
                  >
                    🔀
                  </button>

                  {/* Previous Button */}
                  <button
                    type="button"
                    className="st-ctrl-btn st-round-btn st-prev-btn"
                    onClick={handlePrevious}
                    aria-label="Previous track"
                    title="Previous"
                  >
                    ⏮
                  </button>

                  {/* Main Play / Pause Button */}
                  <button
                    type="button"
                    className={`st-ctrl-btn st-main-play-btn ${music.playing ? 'is-playing' : ''}`}
                    onClick={() => {
                      try { playStickerClick() } catch {}
                      music.toggle()
                    }}
                    aria-label={music.playing ? 'Pause' : 'Play'}
                    title={music.playing ? 'Pause' : 'Play'}
                  >
                    <span>{music.playing ? '⏸' : '▶'}</span>
                  </button>

                  {/* Next Button */}
                  <button
                    type="button"
                    className="st-ctrl-btn st-round-btn st-next-btn"
                    onClick={handleNext}
                    aria-label="Next track"
                    title="Next"
                  >
                    ⏭
                  </button>

                  {/* Repeat Button */}
                  <button
                    type="button"
                    className={`st-ctrl-btn st-mode-btn ${repeatMode !== 'off' ? 'is-active' : ''}`}
                    onClick={toggleRepeat}
                    title={`Repeat: ${repeatMode}`}
                    aria-label="Toggle repeat"
                  >
                    {repeatMode === 'one' ? '🔂' : '🔁'}
                  </button>
                </div>

                {music.error && <p className="st-audio-error" role="status">{music.error}</p>}
              </div>
            </div>

            {/* ── Redesigned Scrapbook Playlist Section ── */}
            <div className="st-playlist-section">
              <div className="st-playlist-header-row">
                <h3 className="st-playlist-title">
                  <span>playlist collection</span>
                  <small>({music.tracks.length} songs)</small>
                </h3>
                <span className="st-playlist-hint">tap a card to play ♫</span>
              </div>

              {/* Individual Scrapbook Paper Song Cards */}
              <div className="st-playlist-grid">
                {music.tracks.map((song, i) => {
                  const isCurrent = i === music.index
                  const isFav = favourites.includes(song.id)

                  return (
                    <article
                      key={song.id}
                      className={`st-song-card ${isCurrent ? 'is-active-card' : ''}`}
                      onClick={() => {
                        try { playStickerClick() } catch {}
                        music.select(i, true)
                      }}
                      tabIndex={0}
                      role="button"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          music.select(i, true)
                        }
                      }}
                    >
                      {/* Paper card corner tape */}
                      <span className="st-card-tape" aria-hidden="true" />

                      {/* Song Number Tag */}
                      <span className="st-card-number">#{String(i + 1).padStart(2, '0')}</span>

                      {/* Album Art Mini Stamp */}
                      <div className="st-card-thumb-wrap">
                        {song.cover ? (
                          <img
                            src={song.cover}
                            alt=""
                            className="st-card-thumb-img"
                            draggable="false"
                          />
                        ) : (
                          <span className="st-card-thumb-placeholder">♫</span>
                        )}
                        {isCurrent && music.playing && (
                          <span className="st-card-playing-disc" aria-hidden="true">
                            💿
                          </span>
                        )}
                      </div>

                      {/* Song Info */}
                      <div className="st-card-info">
                        <div className="st-card-title-row">
                          <h4 className="st-card-song-title">{song.title}</h4>
                          {isCurrent && (
                            <span className="st-playing-chip">
                              {music.playing ? 'playing ♫' : 'paused'}
                            </span>
                          )}
                        </div>
                        <p className="st-card-artist">{song.artist}</p>
                        {song.caption && (
                          <p className="st-card-custom-note">"{song.caption}"</p>
                        )}
                      </div>

                      {/* Card Actions: Duration & Favourite Heart */}
                      <div className="st-card-actions">
                        <button
                          type="button"
                          className={`st-card-fav-btn ${isFav ? 'is-favourite' : ''}`}
                          onClick={(e) => toggleFavourite(song.id, e)}
                          title={isFav ? 'Favorited ♡' : 'Add to favourites'}
                          aria-label={`Favorite ${song.title}`}
                        >
                          {isFav ? '💙' : '♡'}
                        </button>
                        <span className="st-card-duration">
                          {isCurrent && music.duration ? formatTime(music.duration) : '♫'}
                        </span>
                      </div>
                    </article>
                  )
                })}
              </div>
            </div>
          </>
        ) : (
          <div className="st-empty-shelf">
            <div className="st-empty-vinyl">
              <img src="/assets/navy_vinyl_disc.png" alt="" />
            </div>
            <h2>Your soundtrack shelf is waiting ♡</h2>
            <p>Add songs in <code>src/data/musicLibrary.js</code> to fill your playlist.</p>
          </div>
        )}

        {/* ── "A Little Note" Handwritten Pop-up Modal Card ── */}
        {showNote && (
          <div
            className="st-note-modal-overlay"
            onClick={() => setShowNote(false)}
            role="dialog"
            aria-modal="true"
            aria-label="A little note for you"
          >
            <div
              className="st-note-paper-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="st-note-close-btn"
                onClick={() => setShowNote(false)}
                aria-label="Close note"
              >
                ✕
              </button>
              <span className="st-note-washi" aria-hidden="true" />
              <span className="st-note-date">{MUSIC_SCRAPBOOK_NOTE.date}</span>
              <h3 className="st-note-title">{MUSIC_SCRAPBOOK_NOTE.title}</h3>
              <div className="st-note-divider" aria-hidden="true" />
              <div className="st-note-body">
                {MUSIC_SCRAPBOOK_NOTE.message.split('\n\n').map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <p className="st-note-signoff">{MUSIC_SCRAPBOOK_NOTE.signOff}</p>
              <div className="st-note-stamp" aria-hidden="true">💙</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

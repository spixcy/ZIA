import React from 'react'
import { useMusicPlayer } from '../context/MusicPlayerContext'

const format = (n) => `${Math.floor((n || 0) / 60)}:${String(Math.floor((n || 0) % 60)).padStart(2, '0')}`

export function SoundtracksSection({ onBack }) {
  const music = useMusicPlayer()
  const pct = music.duration ? music.time / music.duration * 100 : 0
  const track = music.track
  return <div className="section-overlay-backdrop" role="dialog" aria-modal="true" aria-label="Soundtracks Section">
    <div className="section-modal-container soundtracks-modal-container">
      <div className="section-modal-header"><button type="button" className="back-to-meadow-btn" onClick={onBack}>← <span>Back to Meadow 🌿</span></button>
        <div className="section-title-wrap"><h1 className="section-script-title">soundtracks</h1><p className="section-subtitle">The songs that remind me of you ♡</p></div>
      </div>
      {track ? <>
        <div className="soundtrack-content-row">
          <div className="vinyl-player-card"><div className={`spinning-vinyl-disc ${music.playing ? 'is-spinning' : ''}`}>
            <div className="vinyl-groove-lines" />{track.cover ? <img className="vinyl-center-art" src={track.cover} alt={`${track.title} cover`} /> : <div className="vinyl-center-label"><span>♫</span></div>}
          </div><div className="turntable-tonearm" /></div>
          <div className="now-playing-panel"><span className="now-playing-badge">{music.playing ? 'Now Playing 🎵' : 'Ready to play ♡'}</span><h2 className="track-hero-title">{track.title}</h2><p className="track-hero-artist">{track.artist}</p><p className="track-hero-note">{track.description}</p>
            <div className="scrubber-bar-wrap"><span className="time-code">{format(music.time)}</span><input className="music-seek" type="range" min="0" max={music.duration || 1} value={Math.min(music.time, music.duration || 0)} onChange={(e) => music.seek(+e.target.value)} aria-label="Seek song" style={{ '--seek-progress': `${pct}%` }} /><span className="time-code">{format(music.duration)}</span></div>
            <div className="playback-buttons-row"><button type="button" className="player-round-btn skip-btn" onClick={music.previous} aria-label="Previous track">⏮</button><button type="button" className="player-round-btn play-pause-main-btn" onClick={music.toggle} aria-label={music.playing ? 'Pause' : 'Play'}>{music.playing ? '⏸' : '▶'}</button><button type="button" className="player-round-btn skip-btn" onClick={() => music.next(true)} aria-label="Next track">⏭</button></div>
            {music.error && <p role="status" className="music-error">{music.error}</p>}
          </div>
        </div>
        <div className="playlist-list-wrap"><h3 className="playlist-heading">Playlist Collection</h3><div className="playlist-items-list">{music.tracks.map((song, i) => <button type="button" key={song.id} className={`playlist-item ${i === music.index ? 'active-track' : ''}`} onClick={() => music.select(i, true)}><span className="track-number">{i + 1}</span><div className="track-meta"><span className="track-name">{song.title}</span><span className="track-artist-sub">{song.artist}</span></div><span className="track-length">{i === music.index && music.duration ? format(music.duration) : '♫'}</span></button>)}</div></div>
      </> : <div className="empty-music-library"><div className="vinyl-player-card"><div className="spinning-vinyl-disc"><div className="vinyl-groove-lines" /><div className="vinyl-center-label">♫</div></div></div><h2>Your soundtrack shelf is waiting ♡</h2><p>Add songs in <code>src/data/musicLibrary.js</code> to fill your playlist.</p></div>}
    </div>
  </div>
}

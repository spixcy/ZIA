import React from 'react'
import { useMusicPlayer } from '../context/MusicPlayerContext'

export function VinylMiniPlayer() {
  const music = useMusicPlayer()
  if (!music?.track) return null
  const pct = music.duration ? music.time / music.duration * 100 : 0
  return <aside className="vinyl-mini-player" aria-label="Music player">
    <button type="button" className={`vinyl-mini-disc ${music.playing ? 'playing' : ''}`} onClick={music.toggle} aria-label={music.playing ? 'Pause music' : 'Play music'}>
      <span className="mini-disc-grooves" />{music.track.cover ? <img src={music.track.cover} alt="" /> : <span className="mini-cover-fallback">♫</span>}
    </button>
    <div className="vinyl-mini-meta"><strong>{music.track.title}</strong><small>{music.track.artist}</small>
      {music.error && <button className="mini-play-prompt" onClick={music.play}>Tap to play our little song ♡</button>}
      <div className="vinyl-mini-progress"><span style={{ width: `${pct}%` }} /></div>
      <div className="vinyl-mini-controls"><button onClick={music.previous} aria-label="Previous track">◀|</button><button onClick={music.toggle} aria-label={music.playing ? 'Pause' : 'Play'}>{music.playing ? 'Ⅱ' : '▶'}</button><button onClick={() => music.next(true)} aria-label="Next track">|▶</button></div>
    </div>
  </aside>
}

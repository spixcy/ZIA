import React, { useEffect, useState } from 'react'

export function GlobalMusicPlayer({ audioRef, playBlocked, onPlayBlocked }) {
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    return () => {
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
    }
  }, [audioRef])

  const togglePlayback = () => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      audio.play().then(onPlayBlocked).catch(() => onPlayBlocked(true))
    } else {
      audio.pause()
    }
  }

  return (
    <aside className={`global-music-player ${isPlaying ? 'is-playing' : ''}`} aria-label="Music player">
      <video className="music-player-video" src="/music/pinterest-video.mp4" autoPlay muted loop playsInline aria-hidden="true" />
      <div className="music-player-glass">
        <div className="music-record" aria-hidden="true">
          <div className="record-grooves" />
          <img src="/music/yung-kai-blue-cover.jpe" alt="" className="music-album-cover" />
        </div>
        <div className="music-player-info">
          <span className="music-player-title">blue</span>
          <span className="music-player-artist">Yung Kai</span>
          <button className="music-toggle" type="button" onClick={togglePlayback} aria-label={isPlaying ? 'Pause music' : 'Play music'}>
            {isPlaying ? 'Ⅱ' : '▶'}
          </button>
        </div>
      </div>
      {playBlocked && (
        <button className="music-play-prompt" type="button" onClick={togglePlayback}>
          Tap to play our little song ♡
        </button>
      )}
    </aside>
  )
}

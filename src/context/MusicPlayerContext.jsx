import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { MUSIC_LIBRARY } from '../data/musicLibrary'

const MusicContext = createContext(null)
export const useMusicPlayer = () => useContext(MusicContext)

export function MusicPlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState('')
  const track = MUSIC_LIBRARY[index] || null

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.35
    const updateTime = () => setTime(audio.currentTime || 0)
    const updateDuration = () => setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    const onPlay = () => { setPlaying(true); setError('') }
    const onPause = () => setPlaying(false)
    const onError = () => { setPlaying(false); setError('This song could not be loaded.') }
    const onEnded = () => next(true)
    audio.addEventListener('timeupdate', updateTime)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('durationchange', updateDuration)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('timeupdate', updateTime)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('durationchange', updateDuration)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('ended', onEnded)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.pause()
    setPlaying(false)
    setTime(0)
    setDuration(0)
    setError('')
    if (track && audio.src !== new URL(track.src, window.location.href).href) {
      audio.src = track.src
      audio.load()
    }
  }, [index])

  const play = async () => {
    if (!track || !audioRef.current) return false
    try { await audioRef.current.play(); return true }
    catch { setPlaying(false); return false }
  }
  // Start during the password-submit gesture while muted; the music becomes
  // audible only when the cat transition finishes and the meadow is revealed.
  const prepareForTransition = async () => {
    const audio = audioRef.current
    if (!track || !audio) return false
    audio.volume = 0.35
    audio.muted = true
    try {
      await audio.play()
      setError('')
      return true
    } catch {
      audio.muted = false
      setPlaying(false)
      return false
    }
  }
  const revealAfterTransition = async () => {
    const audio = audioRef.current
    if (!track || !audio) return false
    audio.muted = false
    audio.volume = 0.35
    if (!audio.paused) return true
    return play()
  }
  const pause = () => audioRef.current?.pause()
  const toggle = () => playing ? pause() : play()
  const select = (i, autoplay = true) => {
    if (!MUSIC_LIBRARY.length) return
    setIndex((i + MUSIC_LIBRARY.length) % MUSIC_LIBRARY.length)
    if (autoplay) setTimeout(() => audioRef.current?.play().catch(() => {}), 0)
  }
  function next(autoplay = true) { select((index + 1) % Math.max(MUSIC_LIBRARY.length, 1), autoplay) }
  function previous() { select((index - 1 + Math.max(MUSIC_LIBRARY.length, 1)) % Math.max(MUSIC_LIBRARY.length, 1), true) }
  const seek = (value) => { if (audioRef.current && duration) audioRef.current.currentTime = Math.max(0, Math.min(duration, value)) }
  const value = useMemo(() => ({ tracks: MUSIC_LIBRARY, track, index, playing, time, duration, error, audioRef, play, pause, toggle, next, previous, select, seek, prepareForTransition, revealAfterTransition }), [track, index, playing, time, duration, error])

  return <MusicContext.Provider value={value}><audio ref={audioRef} src={track?.src} loop={false} preload="auto" />{children}</MusicContext.Provider>
}

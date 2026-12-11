import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { MUSIC_LIBRARY } from '../data/musicLibrary'

const MusicContext = createContext(null)
export const useMusicPlayer = () => useContext(MusicContext)

const DEFAULT_TRACK_INDEX = Math.max(
  0,
  MUSIC_LIBRARY.findIndex((t) => t.id === 'fuzzybrain')
)

export function MusicPlayerProvider({ children }) {
  const audioRef = useRef(null)
  const pendingAutoplayRef = useRef(false)
  const [index, setIndex] = useState(DEFAULT_TRACK_INDEX)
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
    const onEnded = () => {
      if (!MUSIC_LIBRARY.length) return
      pendingAutoplayRef.current = true
      setIndex((prev) => (prev + 1) % MUSIC_LIBRARY.length)
    }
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
    const shouldAutoplay = pendingAutoplayRef.current
    pendingAutoplayRef.current = false
    audio.pause()
    setPlaying(false)
    setTime(0)
    setDuration(0)
    setError('')
    if (track) {
      const targetHref = new URL(track.src, window.location.href).href
      if (audio.src !== targetHref) {
        audio.src = track.src
        audio.load()
      }
      if (shouldAutoplay) {
        audio.play().catch(() => { setPlaying(false) })
      }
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
    const targetIndex = ((i % MUSIC_LIBRARY.length) + MUSIC_LIBRARY.length) % MUSIC_LIBRARY.length
    if (targetIndex === index) {
      if (autoplay) play()
      return
    }
    pendingAutoplayRef.current = autoplay
    setIndex(targetIndex)
  }
  function next(autoplay = true) {
    if (!MUSIC_LIBRARY.length) return
    pendingAutoplayRef.current = autoplay
    setIndex((prev) => (prev + 1) % MUSIC_LIBRARY.length)
  }
  function previous() {
    if (!MUSIC_LIBRARY.length) return
    pendingAutoplayRef.current = true
    setIndex((prev) => (prev - 1 + MUSIC_LIBRARY.length) % MUSIC_LIBRARY.length)
  }
  const seek = (value) => { if (audioRef.current && duration) audioRef.current.currentTime = Math.max(0, Math.min(duration, value)) }
  const value = useMemo(() => ({ tracks: MUSIC_LIBRARY, track, index, playing, time, duration, error, audioRef, play, pause, toggle, next, previous, select, seek, prepareForTransition, revealAfterTransition }), [track, index, playing, time, duration, error])

  return <MusicContext.Provider value={value}><audio ref={audioRef} src={track?.src} loop={false} preload="auto" />{children}</MusicContext.Provider>
}
